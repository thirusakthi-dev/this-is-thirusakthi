"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  Canvas,
  useFrame,
  useThree,
  extend,
  type ThreeElement,
} from "@react-three/fiber";
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { getZodiacGeometry } from "@/data/zodiac";

// Thick, resolution-aware lines (LineBasicMaterial is capped at 1px).
extend({ LineSegments2, LineSegmentsGeometry, LineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    lineSegments2: ThreeElement<typeof LineSegments2>;
    lineSegmentsGeometry: ThreeElement<typeof LineSegmentsGeometry>;
    lineMaterial: ThreeElement<typeof LineMaterial>;
  }
}

const ACCENT_FALLBACK = "#38bdf8";

/**
 * Accent for the constellation. Reads `--primary-dark` (NOT `--primary`) so it
 * is theme-independent — the constellation renders identically in light + dark;
 * only the page background behind it differs.
 */
function getAccent(): string {
  if (typeof window === "undefined") return ACCENT_FALLBACK;
  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue("--primary-dark")
      .trim() || ACCENT_FALLBACK
  );
}

const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

// --- Cycle / motion timing (calm cadence) --------------------------------
const HOLD_S = 3; // hold on each sign
const MORPH_S = 1.3; // morph to the next sign (smooth + graceful)
const LINE_DIP = 0.7; // how far line opacity dips at morph midpoint
const SIGNAL_COUNT = 12;
const PARTICLE_COUNT = 150; // denser ambient starfield for depth
const ROT_Y = 0.06; // continuous yaw (rad/s) — gentle
const HOVER_R = 0.55; // local proximity to a star that counts as "over it"
const REPEL_R = 0.85; // cursor repel falloff radius (local units)
const REPEL_STRENGTH = 0.2; // max push distance at the cursor
const REPEL_EASE = 0.12; // lerp toward target displacement (elastic water feel)
const DRAG_SENS = 0.005; // rad per pixel for click-drag orbit
const DRAG_EASE = 0.04; // ease the drag offset back toward auto-rotation

/** Deterministic 0..1 hash for per-star size/tint variation. */
const hash01 = (n: number) => {
  const x = Math.sin(n * 127.1 + 0.5) * 43758.5453;
  return x - Math.floor(x);
};

/** Parse a #rrggbb accent into a 0..1 rgb tuple. */
function hexToRgb01(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  if (h.length >= 6) {
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255,
    ];
  }
  return [0.22, 0.74, 0.97];
}

// Cool star palette (cyan / blue / violet). The brand accent is prepended at
// runtime so stars stay on-brand with a few cool-hue variations.
const COOL: Array<[number, number, number]> = [
  [0.4, 0.91, 0.98], // cyan
  [0.38, 0.65, 0.98], // blue
  [0.51, 0.55, 0.97], // periwinkle
  [0.65, 0.55, 0.98], // violet
  [0.73, 0.9, 0.99], // ice
];

// Round soft-glowing star points: the radial sprite (uMap) gives the round
// shape + soft falloff; per-point size (aSize) and cool tint (aColor) vary each
// star; uOpacity dials the overall glow back so they read as tasteful dots.
const STAR_VERT = /* glsl */ `
  uniform float uScale;
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (uScale / -mv.z); // size attenuation
    gl_Position = projectionMatrix * mv;
  }
`;
const STAR_FRAG = /* glsl */ `
  precision mediump float;
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    float a = texture2D(uMap, gl_PointCoord).a; // round soft glow
    if (a < 0.01) discard;
    vec3 col = mix(vColor, vec3(1.0), a * a * 0.35); // subtle whitened core
    gl_FragColor = vec4(col, a * uOpacity);
  }
`;

/**
 * Radial-gradient CanvasTexture → round soft dots for every point set (stars
 * sample it in-shader; signals/particles use it as the pointsMaterial `map`).
 * Kept white so it can be tinted per use; the core is softened and the falloff
 * pulled in so points read as subtle dots rather than blown-out blobs.
 */
function makeDotSprite(): THREE.CanvasTexture {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.7)"); // brighter, wider core
  g.addColorStop(0.7, "rgba(255,255,255,0.22)"); // wider soft halo
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

interface Signal {
  edge: number;
  t: number;
  speed: number;
}

/**
 * The constellation itself: fixed-size star/edge/signal buffers that morph
 * between signs (positions interpolated, edge set swapped at the low-opacity
 * midpoint), plus ambient particles. Drives the auto-cycle in its own frame
 * loop and reports the active sign + hover-pause state to the DOM via
 * callbacks. The whole group always rotates; only sign-advancement pauses.
 */
function Constellation({
  accent,
  reduce,
  mobile,
  tapPaused,
  initial,
  onSign,
  onMorphStart,
  onReady,
  onPaused,
  onContextLost,
  onContextRestored,
}: {
  accent: string;
  reduce: boolean;
  /** Touch / small screen: fewer particles, no cursor repel/parallax/hover. */
  mobile: boolean;
  /** Tap-driven pause (touch): freeze sign-advancement; rotation keeps going. */
  tapPaused: boolean;
  /** Starting sign index (random under reduced motion; 0 for the live cycle). */
  initial: number;
  /** Fired when a morph COMPLETES, with the settled sign index. */
  onSign: (index: number) => void;
  /** Fired when a morph STARTS, with the incoming sign index + duration (ms). */
  onMorphStart?: (nextIndex: number, durationMs: number) => void;
  /** Fired once, on the first rendered frame (scene is live). */
  onReady?: () => void;
  onPaused: (paused: boolean) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}) {
  const geo = useMemo(getZodiacGeometry, []);
  const { signs, MAX_STARS, MAX_EDGES } = geo;
  const pCount = mobile ? 80 : PARTICLE_COUNT; // fewer particles on mobile

  const root = useRef<THREE.Group>(null); // outer (static) — holds the starfield
  const group = useRef<THREE.Group>(null); // inner (rotates) — the constellation
  const starAttr = useRef<THREE.BufferAttribute>(null);
  const signalAttr = useRef<THREE.BufferAttribute>(null);
  const lineGeoRef = useRef<LineSegmentsGeometry>(null);
  const lineMat = useRef<LineMaterial>(null);
  const glowGeoRef = useRef<LineSegmentsGeometry>(null); // wide faint glow underlay
  const glowMat = useRef<LineMaterial>(null);
  const starMat = useRef<THREE.ShaderMaterial>(null);
  const readyFired = useRef(false); // onReady fires once, on the first frame

  // Round soft-dot sprite (radial-gradient CanvasTexture) shared by stars,
  // signals + particles so no point ever renders as a square.
  const sprite = useMemo(makeDotSprite, []);
  const starUniforms = useMemo(
    () => ({
      uScale: { value: 300 },
      uMap: { value: sprite },
      uOpacity: { value: 1 }, // vivid
    }),
    [sprite],
  );

  // Per-star size + cool-tint variation (some larger "hero" stars, some faint),
  // anchored to the brand accent. Stable per point index.
  const { starSizes, starColors } = useMemo(() => {
    const palette = [hexToRgb01(accent), ...COOL];
    const sizes = new Float32Array(MAX_STARS);
    const colors = new Float32Array(MAX_STARS * 3);
    for (let i = 0; i < MAX_STARS; i++) {
      // Elegant hierarchy: a few prominent "hero" stars, the rest gracefully
      // smaller with gentle variation — reads as a balanced constellation.
      const h = hash01(i * 3.13 + 1.7);
      const isHero = hash01(i * 2.91 + 5.0) > 0.8;
      sizes[i] = isHero ? 1.12 + h * 0.28 : 0.66 + h * h * 0.26;
      const p = palette[Math.floor(hash01(i * 7.7 + 2.1) * palette.length) % palette.length];
      const j = 0.92 + hash01(i * 5.1) * 0.22; // brightness jitter (lifted floor)
      colors[i * 3] = Math.min(1, p[0] * j);
      colors[i * 3 + 1] = Math.min(1, p[1] * j);
      colors[i * 3 + 2] = Math.min(1, p[2] * j);
    }
    return { starSizes: sizes, starColors: colors };
  }, [accent, MAX_STARS]);

  // Fixed-size buffers, pre-filled with the starting sign so a single render
  // (reduced motion / first frame) already shows a complete constellation.
  const { starBuf, edgeBuf, signalBuf, signals, home, disp } = useMemo(() => {
    const seed = signs[initial];
    const starBuf = new Float32Array(MAX_STARS * 3);
    starBuf.set(seed.positions);
    const edgeBuf = new Float32Array(MAX_EDGES * 2 * 3);
    for (let e = 0; e < MAX_EDGES; e++) {
      const a = seed.edges[e * 2];
      const b = seed.edges[e * 2 + 1];
      edgeBuf.set([starBuf[a * 3], starBuf[a * 3 + 1], starBuf[a * 3 + 2]], e * 6);
      edgeBuf.set(
        [starBuf[b * 3], starBuf[b * 3 + 1], starBuf[b * 3 + 2]],
        e * 6 + 3,
      );
    }
    const signals: Signal[] = Array.from({ length: SIGNAL_COUNT }, () => ({
      edge: (Math.random() * seed.edgeCount) | 0,
      t: Math.random(),
      speed: 0.4 + Math.random() * 0.5,
    }));
    const signalBuf = new Float32Array(SIGNAL_COUNT * 3);
    // `home` = morphed sign positions (no repel); `disp` = eased x/y repel
    // offset per star. Rendered stars/edges use home + disp; hover tests home.
    const home = new Float32Array(MAX_STARS * 3);
    home.set(seed.positions);
    const disp = new Float32Array(MAX_STARS * 2);
    return { starBuf, edgeBuf, signalBuf, signals, home, disp };
  }, [signs, MAX_STARS, MAX_EDGES, initial]);

  // Ambient particles: slow-drifting volume for depth (fewer on mobile).
  const particles = useMemo(() => {
    const base = new Float32Array(pCount * 3);
    const phase = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 1.6 + Math.random() * 2.6; // wider, deeper field
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      base[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      base[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      base[i * 3 + 2] = r * Math.cos(phi);
      phase[i * 3] = Math.random() * Math.PI * 2;
      phase[i * 3 + 1] = Math.random() * Math.PI * 2;
      phase[i * 3 + 2] = Math.random() * Math.PI * 2;
    }
    return { base, phase, buf: base.slice() };
  }, [pCount]);
  const particleAttr = useRef<THREE.BufferAttribute>(null);

  // Deep starfield backdrop — a denser scatter of small dots biased to negative
  // z (further from the camera, BEHIND the constellation) so it reads as stars
  // in space. Not part of the rotating group; gentle drift + camera parallax
  // (near constellation vs. far field) give it real depth.
  const sfCount = mobile ? 120 : 240;
  const starfield = useMemo(() => {
    const base = new Float32Array(sfCount * 3);
    const phase = new Float32Array(sfCount * 3);
    for (let i = 0; i < sfCount; i++) {
      base[i * 3] = (Math.random() - 0.5) * 7.5; // wide x
      base[i * 3 + 1] = (Math.random() - 0.5) * 7.5; // wide y
      base[i * 3 + 2] = -1 - Math.random() * 5.5; // behind the constellation
      phase[i * 3] = Math.random() * Math.PI * 2;
      phase[i * 3 + 1] = Math.random() * Math.PI * 2;
      phase[i * 3 + 2] = Math.random() * Math.PI * 2;
    }
    return { base, phase, buf: base.slice() };
  }, [sfCount]);
  const starfieldAttr = useRef<THREE.BufferAttribute>(null);

  // Cycle state machine (mutable, lives across frames).
  const cyc = useRef({
    from: initial,
    to: initial,
    t: 1,
    phase: "hold" as "hold" | "morph",
    hold: 0,
  });
  const hovered = useRef(false);

  const { camera, gl } = useThree();

  // Eased pointer (NDC, canvas-relative) for repel + rotation tilt + parallax.
  const pointer = useRef({ x: 0, y: 0, active: false });
  const yaw = useRef(0);
  const yawOff = useRef(0);
  const pitch = useRef(0);
  // Click-drag orbit: an extra yaw/pitch offset the user controls by dragging;
  // eases back to the auto-rotation on release. `active` suppresses repel/hover
  // so a grab doesn't fling stars or fire the modal.
  const drag = useRef({ active: false, moved: false, lastX: 0, lastY: 0 });
  const dragYaw = useRef(0);
  const dragPitch = useRef(0);
  useEffect(() => {
    if (reduce) return;
    // Window-level pointermove (not a canvas listener) so decorative layers
    // stacked above the canvas can never block it. NDC is computed relative to
    // the CANVAS rect so repel/hover align with the stars. Touch is ignored
    // (it uses the tap control); mouse/pen drive the interaction on any device.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = gl.domElement.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointer.current.x = Math.max(-1.5, Math.min(1.5, nx));
      pointer.current.y = Math.max(-1.5, Math.min(1.5, ny));
      pointer.current.active = true;
      // Accumulate drag rotation while a button is held.
      if (drag.current.active) {
        const dx = e.clientX - drag.current.lastX;
        const dy = e.clientY - drag.current.lastY;
        drag.current.lastX = e.clientX;
        drag.current.lastY = e.clientY;
        if (Math.abs(dx) + Math.abs(dy) > 2) drag.current.moved = true;
        dragYaw.current += dx * DRAG_SENS;
        dragPitch.current = Math.max(
          -1.1,
          Math.min(1.1, dragPitch.current + dy * DRAG_SENS),
        );
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      drag.current.active = true;
      drag.current.moved = false;
      drag.current.lastX = e.clientX;
      drag.current.lastY = e.clientY;
    };
    const onUp = () => {
      drag.current.active = false;
    };
    const canvas = gl.domElement;
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [reduce, gl]);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const local = useMemo(() => new THREE.Vector3(), []);

  // Context-loss handling. preventDefault keeps the context recoverable; we
  // flag the loss so unmount disposal is skipped (the GPU resources belong to a
  // dead context — disposing them throws "deleteVertexArray: object does not
  // belong to this context"). On restore the parent rebuilds fresh.
  const lostRef = useRef(false);
  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lostRef.current = true;
      onContextLost();
    };
    const onRestored = () => onContextRestored();
    canvas.addEventListener("webglcontextlost", onLost as EventListener);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost as EventListener);
      canvas.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [gl, onContextLost, onContextRestored]);

  // Manual, context-safe disposal. R3F auto-dispose is opted out via
  // `dispose={null}` on our geometries/materials so the rebuild-on-restore just
  // drops references to old GPU resources. A healthy unmount still disposes
  // (no leak); a lost/replaced context is skipped (no errors).
  useEffect(() => {
    const node = root.current; // traverse the whole scene (starfield + group)
    return () => {
      if (!node) return;
      if (lostRef.current || gl.getContext().isContextLost()) return;
      node.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose();
        const m = obj.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((mm) => mm.dispose());
        else m?.dispose();
      });
      sprite.dispose();
    };
  }, [gl, sprite]);

  useFrame((state, dt) => {
    // First live frame → tell the parent the scene is ready (it eases the 3D
    // in and swaps the loading indicator for the sign status).
    if (!readyFired.current) {
      readyFired.current = true;
      onReady?.();
    }

    const d = Math.min(dt, 0.05);
    const time = state.clock.elapsedTime;
    const c = cyc.current;

    // --- Auto-cycle (skipped under reduced motion) -----------------------
    if (!reduce) {
      if (c.phase === "hold") {
        if (!hovered.current && !tapPaused) c.hold += d; // hover or tap pause
        if (c.hold >= HOLD_S) {
          c.from = c.to;
          c.to = (c.to + 1) % signs.length;
          c.t = 0;
          c.phase = "morph";
          c.hold = 0;
          // Morph START → flash the incoming sign + its duration.
          onMorphStart?.(c.to, MORPH_S * 1000);
        }
      } else {
        c.t += d / MORPH_S;
        if (c.t >= 1) {
          c.t = 1;
          c.phase = "hold";
          c.from = c.to;
          c.hold = 0;
          // Morph COMPLETE → settle on the new sign (updates the label).
          onSign(c.to);
        }
      }
    }

    const from = signs[c.from];
    const to = signs[c.to];
    const e = smoother(c.t);

    // --- Stars: morph to home positions ----------------------------------
    for (let i = 0; i < MAX_STARS * 3; i++) {
      home[i] = lerp(from.positions[i], to.positions[i], e);
    }

    // Cursor on the local z=0 plane — shared by the repel + the hover test.
    // Active once a mouse/pen has moved; suppressed while click-dragging so a
    // grab doesn't repel stars or fire the modal.
    let hasCursor = false;
    if (
      !reduce &&
      pointer.current.active &&
      !drag.current.active &&
      group.current
    ) {
      ndc.set(pointer.current.x, pointer.current.y);
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(plane, hit)) {
        local.copy(hit);
        group.current.updateWorldMatrix(true, false);
        group.current.worldToLocal(local);
        hasCursor = true;
      }
    }

    // --- Repel: push stars away from the cursor, eased like water --------
    for (let i = 0; i < MAX_STARS; i++) {
      let tx = 0;
      let ty = 0;
      if (hasCursor) {
        const dx = home[i * 3] - local.x;
        const dy = home[i * 3 + 1] - local.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL_R && dist > 1e-4) {
          const f = 1 - dist / REPEL_R;
          const push = f * f * REPEL_STRENGTH; // strongest closest, 0 at edge
          tx = (dx / dist) * push;
          ty = (dy / dist) * push;
        }
      }
      disp[i * 2] = lerp(disp[i * 2], tx, REPEL_EASE);
      disp[i * 2 + 1] = lerp(disp[i * 2 + 1], ty, REPEL_EASE);
      starBuf[i * 3] = home[i * 3] + disp[i * 2];
      starBuf[i * 3 + 1] = home[i * 3 + 1] + disp[i * 2 + 1];
      starBuf[i * 3 + 2] = home[i * 3 + 2];
    }
    if (starAttr.current) starAttr.current.needsUpdate = true;

    // --- Edges: swap edge set at the (low-opacity) midpoint ---------------
    const edgeSet = c.t >= 0.5 ? to : from;
    for (let k = 0; k < MAX_EDGES; k++) {
      const a = edgeSet.edges[k * 2];
      const b = edgeSet.edges[k * 2 + 1];
      const o = k * 6;
      edgeBuf[o] = starBuf[a * 3];
      edgeBuf[o + 1] = starBuf[a * 3 + 1];
      edgeBuf[o + 2] = starBuf[a * 3 + 2];
      edgeBuf[o + 3] = starBuf[b * 3];
      edgeBuf[o + 4] = starBuf[b * 3 + 1];
      edgeBuf[o + 5] = starBuf[b * 3 + 2];
    }
    // Push the displaced edge positions into both line geometries (crisp core
    // + wide faint glow underlay). Update the interleaved buffer in place (no
    // per-frame reallocation); first frame / post-rebuild seeds via setPositions.
    const writeLine = (g: LineSegmentsGeometry | null) => {
      if (!g) return;
      const ib = (g.attributes.instanceStart as THREE.InterleavedBufferAttribute | undefined)?.data;
      if (ib && ib.array.length === edgeBuf.length) {
        (ib.array as Float32Array).set(edgeBuf);
        ib.needsUpdate = true;
      } else {
        g.setPositions(edgeBuf);
      }
      // Draw only the real edges — padded [0,0] segments would otherwise show
      // as stray dots at thick line widths.
      g.instanceCount = edgeSet.edgeCount;
    };
    writeLine(lineGeoRef.current);
    writeLine(glowGeoRef.current);
    const w = gl.domElement.width;
    const h = gl.domElement.height;
    const dip = 1 - LINE_DIP * Math.sin(Math.PI * c.t);
    if (lineMat.current) {
      lineMat.current.opacity = 0.5 * dip;
      lineMat.current.resolution.set(w, h); // pixel-accurate width
    }
    if (glowMat.current) {
      glowMat.current.opacity = 0.18 * dip;
      glowMat.current.resolution.set(w, h);
    }
    // Keep point-size attenuation correct across DPR / resize.
    if (starMat.current) {
      starMat.current.uniforms.uScale.value = gl.domElement.height * 0.5;
    }

    // --- Signals: travel along active edges ------------------------------
    const activeEdges = (c.t >= 0.5 ? to.edgeCount : from.edgeCount) || 1;
    for (let s = 0; s < SIGNAL_COUNT; s++) {
      const sig = signals[s];
      if (!reduce) {
        sig.t += d * sig.speed;
        if (sig.t >= 1) {
          sig.t -= 1;
          sig.edge = (Math.random() * activeEdges) | 0;
        }
      }
      const k = sig.edge % activeEdges;
      const a = edgeSet.edges[k * 2];
      const b = edgeSet.edges[k * 2 + 1];
      const st = reduce ? 0.5 : sig.t;
      signalBuf[s * 3] = lerp(starBuf[a * 3], starBuf[b * 3], st);
      signalBuf[s * 3 + 1] = lerp(starBuf[a * 3 + 1], starBuf[b * 3 + 1], st);
      signalBuf[s * 3 + 2] = lerp(starBuf[a * 3 + 2], starBuf[b * 3 + 2], st);
    }
    if (signalAttr.current) signalAttr.current.needsUpdate = true;

    // --- Particles: gentle drift -----------------------------------------
    if (!reduce) {
      const { base, phase, buf } = particles;
      for (let i = 0; i < pCount; i++) {
        buf[i * 3] = base[i * 3] + Math.sin(time * 0.09 + phase[i * 3]) * 0.1;
        buf[i * 3 + 1] =
          base[i * 3 + 1] + Math.sin(time * 0.075 + phase[i * 3 + 1]) * 0.1;
        buf[i * 3 + 2] =
          base[i * 3 + 2] + Math.sin(time * 0.065 + phase[i * 3 + 2]) * 0.1;
      }
      if (particleAttr.current) particleAttr.current.needsUpdate = true;

      // Deep starfield: very slow drift (it's a distant backdrop).
      const sf = starfield;
      for (let i = 0; i < sfCount; i++) {
        sf.buf[i * 3] = sf.base[i * 3] + Math.sin(time * 0.05 + sf.phase[i * 3]) * 0.08;
        sf.buf[i * 3 + 1] =
          sf.base[i * 3 + 1] + Math.sin(time * 0.04 + sf.phase[i * 3 + 1]) * 0.08;
        sf.buf[i * 3 + 2] =
          sf.base[i * 3 + 2] + Math.sin(time * 0.03 + sf.phase[i * 3 + 2]) * 0.08;
      }
      if (starfieldAttr.current) starfieldAttr.current.needsUpdate = true;
    }

    // --- Rotation (ALWAYS) + drag orbit + pointer influence + parallax ---
    if (group.current) {
      if (!reduce) {
        yaw.current += d * ROT_Y;
        // Cursor tilt (clearly noticeable). Tilt only reorients the group — it
        // doesn't push stars toward the edges, so it's safe to make prominent.
        yawOff.current = lerp(yawOff.current, pointer.current.x * 0.22, 0.05);
        pitch.current = lerp(
          pitch.current,
          Math.sin(time * 0.16) * 0.05 + pointer.current.y * 0.16,
          0.05,
        );
        // Ease the user's drag-orbit offset back to the auto-rotation on
        // release, so it never gets stuck at a weird angle.
        if (!drag.current.active) {
          dragYaw.current = lerp(dragYaw.current, 0, DRAG_EASE);
          dragPitch.current = lerp(dragPitch.current, 0, DRAG_EASE);
        }
      }
      group.current.rotation.y = yaw.current + yawOff.current + dragYaw.current;
      group.current.rotation.x = pitch.current + dragPitch.current;
    }
    if (!reduce) {
      // Camera parallax — kept modest so it adds depth (constellation vs. far
      // starfield) without pushing the constellation past the canvas edge.
      camera.position.x = lerp(camera.position.x, pointer.current.x * 0.11, 0.04);
      camera.position.y = lerp(camera.position.y, pointer.current.y * 0.09, 0.04);
      camera.lookAt(0, 0, 0);
    }

    // --- Hover hit-test (precise, per real star): pause + reveal modal ---
    // Tests home positions (not repelled) so detection is stable.
    if (!reduce) {
      let isOver = false;
      if (hasCursor) {
        const count = c.t >= 0.5 ? to.starCount : from.starCount;
        for (let i = 0; i < count; i++) {
          const dx = local.x - home[i * 3];
          const dy = local.y - home[i * 3 + 1];
          if (dx * dx + dy * dy < HOVER_R * HOVER_R) {
            isOver = true;
            break;
          }
        }
      }
      if (isOver !== hovered.current) {
        hovered.current = isOver;
        onPaused(isOver);
      }
    }
  });

  const signalColor = "#f2feff";
  // Lines: the bright cyan accent with an additive glow underlay → luminous.
  const lineColor = accent;
  const lineBlend = THREE.AdditiveBlending;

  return (
    <group ref={root}>
      {/* Deep starfield backdrop — outside the rotating group so it stays put
          (a distant field), behind the constellation in z. */}
      <points>
        <bufferGeometry dispose={null}>
          <bufferAttribute
            ref={starfieldAttr}
            attach="attributes-position"
            args={[starfield.buf, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          dispose={null}
          map={sprite}
          size={0.07}
          color={accent}
          transparent
          opacity={0.5}
          sizeAttenuation
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group ref={group}>
      {/* Edges — thick, resolution-aware lines (LineSegments2). Two passes: a
          wide faint glow underlay + a crisp bright core, for a luminous look.
          Positions seeded on the first frame, updated in place each frame.
          frustumCulled off (bounds aren't recomputed); dispose={null}: disposed
          manually + context-safely (above). */}
      <lineSegments2 frustumCulled={false}>
        <lineSegmentsGeometry ref={glowGeoRef} dispose={null} />
        <lineMaterial
          ref={glowMat}
          dispose={null}
          color={lineColor}
          linewidth={6}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={lineBlend}
          toneMapped={false}
        />
      </lineSegments2>
      <lineSegments2 frustumCulled={false}>
        <lineSegmentsGeometry ref={lineGeoRef} dispose={null} />
        <lineMaterial
          ref={lineMat}
          dispose={null}
          color={lineColor}
          linewidth={4}
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={lineBlend}
          toneMapped={false}
        />
      </lineSegments2>

      {/* Stars — round soft glow via shader; per-point size + cool tint. */}
      <points>
        <bufferGeometry dispose={null}>
          <bufferAttribute
            ref={starAttr}
            attach="attributes-position"
            args={[starBuf, 3]}
          />
          <bufferAttribute attach="attributes-aSize" args={[starSizes, 1]} />
          <bufferAttribute attach="attributes-aColor" args={[starColors, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={starMat}
          dispose={null}
          uniforms={starUniforms}
          vertexShader={STAR_VERT}
          fragmentShader={STAR_FRAG}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Signal pulses */}
      <points>
        <bufferGeometry dispose={null}>
          <bufferAttribute
            ref={signalAttr}
            attach="attributes-position"
            args={[signalBuf, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          dispose={null}
          map={sprite}
          size={0.13}
          color={signalColor}
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ambient particles */}
      <points>
        <bufferGeometry dispose={null}>
          <bufferAttribute
            ref={particleAttr}
            attach="attributes-position"
            args={[particles.buf, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          dispose={null}
          map={sprite}
          size={0.05}
          color={accent}
          transparent
          opacity={0.32}
          sizeAttenuation
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      </group>
    </group>
  );
}

/**
 * Hero neural-zodiac constellation (procedural — no external models). Auto-
 * cycles all 12 signs with smooth morphs and travelling signal pulses, always
 * rotates in 3D, and reacts to the cursor. Pauses via `active` (frameloop);
 * under `reduce` the frameloop is "never" (single static frame); `frozen`
 * (context lost) also pauses the loop while the fallback shows. `rebuildKey`
 * remounts the scene after a context restore so fresh buffers are created;
 * the old (dead-context) resources are dropped, not disposed (see the
 * context-safe disposal in <Constellation>). Dark-only appearance.
 */
export function ZodiacCore({
  active = true,
  reduce = false,
  mobile = false,
  tapPaused = false,
  frozen = false,
  rebuildKey = 0,
  initial = 0,
  onSign,
  onMorphStart,
  onReady,
  onPaused,
  onContextLost,
  onContextRestored,
}: {
  active?: boolean;
  reduce?: boolean;
  /** Touch / small screen: lower DPR + fewer particles, no cursor interaction. */
  mobile?: boolean;
  /** Tap-driven pause (touch) — freezes sign-advancement; rotation continues. */
  tapPaused?: boolean;
  frozen?: boolean;
  rebuildKey?: number;
  /** Starting sign index — random under reduced motion, 0 for the live cycle. */
  initial?: number;
  onSign: (index: number) => void;
  /** Fired when a morph starts, with the incoming sign index + duration (ms). */
  onMorphStart?: (nextIndex: number, durationMs: number) => void;
  /** Fired once, on the first rendered frame (scene is live). */
  onReady?: () => void;
  onPaused: (paused: boolean) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}) {
  const accent = useMemo(getAccent, []);

  return (
    <Canvas
      dpr={mobile ? [1, 1] : [1, 1.5]}
      // Camera distance balances size vs. headroom: close enough to read as a
      // prominent hero element, far enough that stars never clip at the canvas
      // edges as it rotates / drags / repels (parallax + repel travel trimmed).
      camera={{ position: [0, 0, 5.8], fov: 45 }}
      frameloop={reduce || frozen ? "never" : active ? "always" : "never"}
      // alpha + premultipliedAlpha:false → no milky rectangle from additive
      // blending; the canvas composites cleanly over the transparent page bg.
      gl={{
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ position: "absolute", inset: 0, background: "transparent" }}
    >
      <Constellation
        key={`${rebuildKey}-${initial}`}
        accent={accent}
        mobile={mobile}
        tapPaused={tapPaused}
        reduce={reduce}
        initial={initial}
        onSign={onSign}
        onMorphStart={onMorphStart}
        onReady={onReady}
        onPaused={onPaused}
        onContextLost={onContextLost}
        onContextRestored={onContextRestored}
      />
    </Canvas>
  );
}

export default ZodiacCore;

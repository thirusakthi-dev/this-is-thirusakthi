"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Parse the themed accent (--primary, a hex) into an [r,g,b] tuple. */
function readAccent(): [number, number, number] {
  if (typeof window === "undefined") return [56, 189, 248];
  const hex = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim()
    .replace("#", "");
  if (hex.length >= 6) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  return [56, 189, 248];
}

const LINK_DIST = 150; // px — connect nodes closer than this
const POINTER_DIST = 210; // px — pointer influence radius

/**
 * Cursor-reactive neural-network mesh behind all content. Nodes drift slowly,
 * link to nearby nodes, and gently lean toward the (lerp-eased) cursor, which
 * also draws brighter links. Strictly understated — low-alpha, accent-tinted,
 * pointer-events:none, behind everything.
 *
 * Performance: desktop-only (pointer:fine, no touch, >=768px), DPR capped at
 * 1.5, single rAF loop, paused when the tab is hidden. Renders nothing (the
 * static <Background/> shows through) on touch/small screens and under
 * prefers-reduced-motion.
 */
export function NeuralField() {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(pointer: fine)").matches &&
      navigator.maxTouchPoints === 0 &&
      window.innerWidth >= 768
    ) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled || reduce) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const [r, g, b] = readAccent();

    let w = 0;
    let h = 0;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    let raf = 0;
    let running = true;

    const lerp = (a: number, bb: number, n: number) => a + (bb - a) * n;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointer.active) {
        pointer.x = pointer.tx = w / 2;
        pointer.y = pointer.ty = h / 2;
      }
      // Node count scales with viewport area, capped for performance. Sparse +
      // barely-there so it's a subtle supporting texture, never competing with
      // the constellation.
      const count = Math.min(72, Math.max(32, Math.floor((w * h) / 24000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    // Global pointer tracking: read from window 'pointermove' so the mesh
    // reacts everywhere — including when the cursor is over the constellation
    // canvas stacked above this layer.
    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const frame = () => {
      pointer.x = lerp(pointer.x, pointer.tx, 0.08);
      pointer.y = lerp(pointer.y, pointer.ty, 0.08);
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < POINTER_DIST * POINTER_DIST) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / POINTER_DIST) * 0.15;
            n.x += (dx / d) * f;
            n.y += (dy / d) * f;
          }
        }
      }

      // Links between nearby nodes.
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const c = nodes[j];
          const dx = a.x - c.x;
          const dy = a.y - c.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.09;
            ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(c.x, c.y);
            ctx.stroke();
          }
        }
      }

      // Brighter links from the cursor to nearby nodes.
      if (pointer.active) {
        for (const n of nodes) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < POINTER_DIST * POINTER_DIST) {
            const alpha = (1 - Math.sqrt(d2) / POINTER_DIST) * 0.22;
            ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Nodes on top.
      ctx.fillStyle = `rgba(${r},${g},${b},0.28)`;
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, reduce]);

  if (!enabled || reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}

export default NeuralField;

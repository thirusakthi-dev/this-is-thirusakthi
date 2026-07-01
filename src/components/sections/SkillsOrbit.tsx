"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { content } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { EASE } from "@/config/motion";

const CATEGORIES = ["All", ...content.skillCategoryOrder] as const;

/** Near-black brand logos fall back to the theme text color. */
function isNearBlack(hex: string): boolean {
  const c = hex.replace("#", "");
  if (c.length < 6) return false;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.22;
}

type Point = { x: number; y: number };

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Split `total` nodes across rings with the given per-ring capacities. */
function splitRings(total: number, caps: number[]): number[] {
  const rings: number[] = [];
  let rem = total;
  for (const cap of caps) {
    if (rem <= 0) break;
    rings.push(Math.min(cap, rem));
    rem -= cap;
  }
  if (rem > 0 && rings.length) rings[rings.length - 1] += rem;
  return rings;
}

export function SkillsOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<string>("All");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const skills = content.skills;
  const ready = size.w > 0 && size.h > 0;

  // Reveal-on-scroll: assemble the orbit once, when it enters view. `revealed`
  // gates the fade/scale-in; `revealDone` flips a bit later so filter changes
  // resume their snappy spring (instead of the staggered reveal timing).
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const revealed = inView;
  const [revealDone, setRevealDone] = useState(false);
  useEffect(() => {
    if (!revealed || revealDone) return;
    const id = window.setTimeout(() => setRevealDone(true), reduce ? 0 : 1400);
    return () => window.clearTimeout(id);
  }, [revealed, revealDone, reduce]);

  // Filter pills: staggered fade/slide-in (transforms auto-dropped under
  // reduced motion by the app-level MotionConfig; delays zeroed here too).
  const filterContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.05,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };
  const filterItem = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
  };

  // Responsive geometry derived from the measured container.
  const geo = useMemo(() => {
    const minDim = Math.min(size.w, size.h);
    const compact = size.w > 0 && size.w < 560;
    const iconSize = Math.round(clamp(minDim * 0.07, 20, 44));
    // Smaller, proportionate center nucleus (was 0.18 / 60–130).
    const orbSize = Math.round(clamp(minDim * 0.12, 42, 84));
    // Bare icons (no chip) → reserve only half an icon + a little glow margin,
    // letting the rings push out wider toward the container edge.
    const maxR = Math.max(64, minDim / 2 - iconSize / 2 - 6);
    // Wider, more spread-out rings: inner rings pushed further out from center.
    const ringFracs = compact ? [0.62, 1] : [0.42, 0.72, 1];
    const caps = compact ? [6, 11] : [4, 6, 7];
    const radii = ringFracs.map((f) => f * maxR);
    return { compact, iconSize, orbSize, radii, caps };
  }, [size]);

  const cx = size.w / 2;
  const cy = size.h / 2;

  const outerIdx = geo.radii.length - 1;

  // Stable "All" layout — positions + each node's ring index (for orbit
  // direction). Also gives a recede direction for hidden nodes.
  const allLayout = useMemo(() => {
    const pos = new Map<string, Point>();
    const ring = new Map<string, number>();
    const counts = splitRings(skills.length, geo.caps);
    let k = 0;
    counts.forEach((n, r) => {
      const radius = geo.radii[r] ?? geo.radii[geo.radii.length - 1];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2 + r * 0.5;
        const s = skills[k++];
        if (s) {
          pos.set(s.name, { x: Math.cos(a) * radius, y: Math.sin(a) * radius });
          ring.set(s.name, r);
        }
      }
    });
    return { pos, ring };
  }, [skills, geo]);

  // Current layout: "All" spreads across rings; a category clusters on the
  // outer ring (most circumference = most spacing).
  const layout = useMemo(() => {
    if (active === "All") return allLayout.pos;
    const sel = skills.filter((s) => s.category === active);
    const radius = geo.radii[outerIdx];
    const m = new Map<string, Point>();
    sel.forEach((s, i) => {
      const a = (i / sel.length) * Math.PI * 2 - Math.PI / 2;
      m.set(s.name, { x: Math.cos(a) * radius, y: Math.sin(a) * radius });
    });
    return m;
  }, [active, skills, geo, allLayout, outerIdx]);

  // Cluster connection lines — consecutive (by angle) among the selected
  // category's icons only. None on "All".
  const lines = useMemo(() => {
    if (active === "All") return [];
    const pts = [...layout.entries()]
      .map(([name, p]) => ({ name, p, a: Math.atan2(p.y, p.x) }))
      .sort((u, v) => u.a - v.a);
    if (pts.length < 2) return [];
    const segs: { key: string; a: Point; b: Point }[] = [];
    for (let i = 0; i < pts.length; i++) {
      const from = pts[i];
      const to = pts[(i + 1) % pts.length];
      if (pts.length === 2 && i === 1) break; // avoid duplicate for a pair
      segs.push({ key: `${from.name}-${to.name}`, a: from.p, b: to.p });
    }
    return segs;
  }, [active, layout]);

  return (
    <div className="flex min-h-0 w-full flex-col items-center gap-3 md:flex-1">
      {/* Category terminal pills — staggered reveal on scroll-into-view. */}
      <motion.div
        role="tablist"
        aria-label="Skill categories"
        className="flex shrink-0 flex-wrap justify-center gap-2"
        variants={filterContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        {CATEGORIES.map((cat) => {
          const isOn = active === cat;
          return (
            <motion.button
              key={cat}
              variants={filterItem}
              role="tab"
              aria-selected={isOn}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-md border px-3 py-1 font-mono text-xs transition-colors",
                focusRing,
                isOn
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface/50 text-text-muted hover:text-text",
              )}
            >
              {cat}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Orbit area — snug (square, sized to the orbit) on mobile so it sits
          right under the filters; fills the section height on md+ (desktop). */}
      <div
        ref={ref}
        // max-lg:overflow-x-clip contains the rotating icons' non-wrapping
        // tooltips (opacity-0 but still contribute layout width) so they can't
        // extend the page width where the orbit ≈ viewport (mobile/tablet, which
        // are touch → no hover tooltips anyway). Desktop keeps tooltips visible.
        className="relative min-h-0 w-full aspect-square overflow-x-clip md:aspect-auto md:flex-1 lg:overflow-x-visible"
      >
        {ready && (
          <>
            {/* Glowing neural-core orb at the center (static — not part of the
                orbit). A luminous radial-gradient sphere that pulses, with an
                accent ring expanding outward. Decorative — aria-hidden. */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ width: geo.orbSize, height: geo.orbSize }}
            >
              {/* Reveal on an inner wrapper (scale/opacity) so the outer div
                  keeps its CSS centering and the inner .orb-core keeps pulsing. */}
              <motion.span
                className="relative block h-full w-full"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{
                  opacity: revealed ? 1 : 0,
                  scale: revealed ? 1 : 0.4,
                }}
                transition={{ duration: 0.55, delay: reduce ? 0 : 0.15, ease: EASE }}
              >
                <span className="orb-ring absolute inset-0 rounded-full" />
                <span className="orb-core absolute inset-0 rounded-full" />
              </motion.span>
            </div>

            {/* Concentric rings — each in its own layer that counter-rotates
                vs. the one inside it (ring 1 CW, ring 2 CCW, ring 3 CW…). Dashed
                so the spin direction reads. Behind the nodes (z-10). */}
            {geo.radii.map((radius, i) => (
              <motion.div
                key={`ring-${i}`}
                className={cn(
                  "pointer-events-none absolute inset-0 z-10",
                  i % 2 === 0 ? "orbit-rotate" : "orbit-rotate-ccw",
                )}
                // Opacity-only reveal (inner→outer) — never writes a transform,
                // so the CSS counter-rotation keeps running underneath.
                initial={{ opacity: 0 }}
                animate={{ opacity: revealed ? 1 : 0 }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : 0.2 + i * 0.12,
                  ease: EASE,
                }}
              >
                <svg className="absolute inset-0 h-full w-full">
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke="var(--primary)"
                    strokeOpacity={0.42}
                    strokeWidth={1.75}
                    strokeDasharray="3 10"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            ))}

            {/* Cluster lines — rotate with the outer ring they connect on, so
                they stay attached to the clustered icons as those orbit. */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 z-20",
                outerIdx % 2 === 0 ? "orbit-rotate" : "orbit-rotate-ccw",
              )}
            >
              <svg className="absolute inset-0 h-full w-full">
                <AnimatePresence>
                  {lines.map((seg) => (
                    <motion.line
                      key={seg.key}
                      x1={cx + seg.a.x}
                      y1={cy + seg.a.y}
                      x2={cx + seg.b.x}
                      y2={cy + seg.b.y}
                      stroke="var(--primary)"
                      strokeWidth={1}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.4 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    />
                  ))}
                </AnimatePresence>
              </svg>
            </div>

            {/* Orbiting icons — each in its OWN full-size layer that rotates in
                its ring's direction (so the icon travels around that ring as it
                spins), at the same 120s speed as the rings. Inner counter-
                rotation keeps the logo upright. When a category is active the
                visible nodes cluster on the outer ring and adopt its direction.
                pointer-events:none on the layer; the visible icon re-enables its
                own events. */}
            {skills.map((skill, idx) => {
              const isVis = active === "All" || skill.category === active;
              const here = layout.get(skill.name);
              const recede = allLayout.pos.get(skill.name) ?? { x: 0, y: 0 };
              const tx = isVis ? here?.x ?? 0 : recede.x * 1.7;
              const ty = isVis ? here?.y ?? 0 : recede.y * 1.7;
              const tipBelow = ty < -size.h * 0.18; // flip tooltip near the top
              const brand = isNearBlack(skill.color) ? "var(--text)" : skill.color;
              // Ring this node currently sits on → its orbit direction. Visible
              // in a category = outer ring; otherwise (incl. hidden) = home ring.
              const ring =
                isVis && active !== "All"
                  ? outerIdx
                  : allLayout.ring.get(skill.name) ?? 0;
              const cw = ring % 2 === 0;

              return (
                <div
                  key={skill.name}
                  className={cn(
                    "pointer-events-none absolute inset-0 z-20",
                    cw ? "orbit-rotate" : "orbit-rotate-ccw",
                  )}
                >
                  <motion.div
                    className="absolute left-1/2 top-1/2"
                    // Assemble on reveal (hidden → fade/scale-in, staggered);
                    // once revealed, filter changes use the snappy spring.
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{
                      x: tx,
                      y: ty,
                      opacity: revealed && isVis ? 1 : 0,
                      scale: revealed ? (isVis ? 1 : 0.5) : 0.3,
                    }}
                    transition={
                      revealDone
                        ? { type: "spring", stiffness: 150, damping: 20 }
                        : {
                            duration: 0.5,
                            delay: reduce ? 0 : 0.35 + idx * 0.03,
                            ease: EASE,
                          }
                    }
                    style={{ pointerEvents: isVis ? "auto" : "none" }}
                  >
                    {/* Counter-rotation (opposite to this layer) keeps the icon
                        upright as it orbits. */}
                    <div className={cw ? "orbit-counter" : "orbit-counter-ccw"}>
                      <div
                        className="skill-tile group relative -translate-x-1/2 -translate-y-1/2"
                        style={{ ["--brand" as string]: brand }}
                      >
                        <span className="block motion-safe:animate-[skill-float_5s_ease-in-out_infinite]">
                          <svg
                            viewBox="0 0 24 24"
                            aria-label={skill.name}
                            role="img"
                            tabIndex={isVis ? 0 : -1}
                            className="skill-glow outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            style={{ width: geo.iconSize, height: geo.iconSize }}
                          >
                            <path d={skill.iconPath} />
                          </svg>
                        </span>

                        {/* Tooltip — flips below near the top edge to stay in bounds */}
                        <span
                          className={cn(
                            "pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-text opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100",
                            tipBelow ? "top-full mt-2" : "bottom-full mb-2",
                          )}
                        >
                          <span className="font-semibold">{skill.name}</span>
                          <span className="ml-1.5 text-text-muted">
                            {skill.level}% · {skill.years}y
                          </span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

export default SkillsOrbit;

"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { ZODIAC } from "@/data/zodiac";

/** Normalize a sign's 2D stars into a centered 0..100 SVG viewBox (y flipped). */
function toViewBox(stars: Array<[number, number]>) {
  let cx = 0;
  let cy = 0;
  for (const [x, y] of stars) {
    cx += x;
    cy += y;
  }
  cx /= stars.length;
  cy /= stars.length;
  let maxR = 0;
  for (const [x, y] of stars) {
    maxR = Math.max(maxR, Math.hypot(x - cx, y - cy));
  }
  const s = maxR > 0 ? 38 / maxR : 1;
  return stars.map(
    ([x, y]) => [50 + (x - cx) * s, 50 - (y - cy) * s] as [number, number],
  );
}

/** Fixed fallback sign: Aries — a clean, simple pattern. Pulled from the
 *  {@link ZODIAC} SIGNS data (by key) so its stars/edges stay in sync. */
const ARIES = ZODIAC.find((s) => s.key === "aries") ?? ZODIAC[0];

/**
 * Flat 2D constellation — the fallback shown wherever the WebGL scene can't run
 * (loading, error boundary, context loss, no-WebGL/unsupported, reduced motion).
 * Always renders the ARIES constellation from the shared {@link ZODIAC} data,
 * matching the 3D style: glowing round dots (blurred halo + crisp core) + thin
 * accent lines (`--primary` via `currentColor`). Background is fully transparent
 * (no rect / fill / image / box) so it blends into the dark page in any state.
 * The `index` prop is accepted for call-site compatibility but ignored.
 * Decorative — aria-hidden.
 */
export function ZodiacFallback2D({
  className,
}: {
  index?: number;
  className?: string;
}) {
  const sign = ARIES;
  const pts = useMemo(() => toViewBox(sign.stars), [sign]);

  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-transparent",
        className,
      )}
      style={{ background: "transparent" }}
    >
      {/* Accent dots + lines via --primary (text-primary). No background rect /
          fill / image — renders only on the transparent page bg. */}
      <svg
        viewBox="0 0 100 100"
        className="h-4/5 w-4/5 text-primary"
        style={{ background: "transparent" }}
      >
        <defs>
          <filter
            id="zodiac-fallback-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>

        {/* Edges */}
        <g
          stroke="currentColor"
          strokeWidth={0.45}
          strokeOpacity={0.55}
          strokeLinecap="round"
        >
          {sign.edges.map(([a, b], i) => (
            <line
              key={`e-${i}`}
              x1={pts[a][0]}
              y1={pts[a][1]}
              x2={pts[b][0]}
              y2={pts[b][1]}
              style={{ transition: "all 600ms ease" }}
            />
          ))}
        </g>

        {/* Soft glow halos */}
        <g fill="currentColor" opacity={0.5} filter="url(#zodiac-fallback-glow)">
          {pts.map(([x, y], i) => (
            <circle
              key={`g-${i}`}
              cx={x}
              cy={y}
              r={1.7}
              style={{ transition: "all 600ms ease" }}
            />
          ))}
        </g>

        {/* Crisp star cores */}
        <g fill="currentColor">
          {pts.map(([x, y], i) => (
            <circle
              key={`s-${i}`}
              cx={x}
              cy={y}
              r={1.1}
              style={{ transition: "all 600ms ease" }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default ZodiacFallback2D;

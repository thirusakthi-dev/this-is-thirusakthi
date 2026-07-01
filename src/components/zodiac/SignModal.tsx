"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ZodiacSign } from "@/data/zodiac";

/** A single-quoted, accent-colored string literal token. */
function Str({ children }: { children: string }) {
  return <span className="text-primary">&apos;{children}&apos;</span>;
}

/**
 * Glassy "code editor" card showing the active sign as a JavaScript object
 * literal — UNQUOTED keys, single-quoted strings, trimmed to the four modal
 * fields. Traffic-light dots + a "{key}.js" filename header sell the editor
 * framing. Mounted/unmounted by the parent: revealed on constellation-hover
 * (desktop, `placement="right"`) or on tap/keyboard (mobile + reduced motion,
 * `placement="center"` so it never overflows narrow viewports). The panel is
 * mostly see-through (backdrop-blur) so the constellation shows behind it; the
 * object wraps rather than scrolls, so everything stays visible.
 *
 * Centering is applied via motion transforms (not Tailwind `translate`) so it
 * doesn't fight framer-motion's own transform.
 *
 * Decorative framing is aria-hidden; the sign data is exposed as readable text.
 */
export function SignModal({
  sign,
  placement = "right",
}: {
  sign: ZodiacSign;
  placement?: "right" | "center";
}) {
  const reduce = useReducedMotion();
  const center = placement === "center";

  // Base transform keeps the panel positioned; the entrance/exit adds a small
  // slide on top (skipped under reduced motion). Centered for the tap path;
  // tucked into the top-right corner for the desktop hover path so it stays
  // out of the constellation's center.
  const base = center ? { x: "-50%", y: "-50%" } : { x: 0, y: 0 };
  const slide = center ? { y: "-46%" } : { x: 28 };

  return (
    <motion.aside
      initial={reduce ? { opacity: 0, ...base } : { opacity: 0, ...base, ...slide }}
      animate={{ opacity: 1, ...base }}
      exit={reduce ? { opacity: 0, ...base } : { opacity: 0, ...base, ...slide }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-label={`${sign.name} details`}
      className={
        "absolute z-20 w-max max-w-[min(13.5rem,66%)] overflow-hidden rounded-lg border border-border/50 bg-surface/20 shadow-soft backdrop-blur-md " +
        (center ? "left-1/2 top-1/2" : "right-2 top-3") +
        " pointer-events-none"
      }
    >
      {/* Title bar */}
      <div className="flex items-center gap-1.5 border-b border-border/40 bg-surface-2/20 px-2.5 py-1">
        <span aria-hidden className="flex items-center gap-1">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#ff5f56" }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#ffbd2e" }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#27c93f" }}
          />
        </span>
        <span className="ml-1 font-mono text-[10px] text-text-muted">
          {sign.key}.js
        </span>
      </div>

      {/* Object literal — wraps instead of scrolling, so all content is visible. */}
      <pre className="whitespace-pre-wrap wrap-break-word px-2.5 py-2 font-mono text-[11px] leading-snug">
        <code>
          <span className="text-primary-hover">const</span>{" "}
          <span className="text-text">{sign.key}</span>
          <span className="text-text-muted"> = {"{"}</span>
          {"\n"}
          <span className="text-text-muted">{"  "}sign: </span>
          <Str>{sign.symbol}</Str>
          <span className="text-text-muted">,</span>
          {"\n"}
          <span className="text-text-muted">{"  "}element: </span>
          <Str>{sign.element}</Str>
          <span className="text-text-muted">,</span>
          {"\n"}
          <span className="text-text-muted">{"  "}dates: </span>
          <Str>{sign.dates}</Str>
          <span className="text-text-muted">,</span>
          {"\n"}
          <span className="text-text-muted">{"  "}traits: [</span>
          {sign.traits.map((t, i) => (
            <span key={t}>
              <Str>{t}</Str>
              {i < sign.traits.length - 1 && (
                <span className="text-text-muted">, </span>
              )}
            </span>
          ))}
          <span className="text-text-muted">],</span>
          {"\n"}
          <span className="text-text-muted">{"}"};</span>
        </code>
      </pre>
    </motion.aside>
  );
}

export default SignModal;

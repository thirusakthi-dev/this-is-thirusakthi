"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TerminalPillProps {
  /** Command-line text, e.g. "~/whoami" or "$ load --skills". */
  command: string;
  className?: string;
}

/**
 * Command-line aesthetic pill: monospace, subtle border, a blinking block
 * caret, and a subtle type-in reveal when scrolled into view. Reduced-motion
 * users get the final state instantly (global CSS).
 */
export function TerminalPill({ command, className }: TerminalPillProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const len = command.length;

  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex w-fit items-center gap-2 overflow-hidden rounded-md",
        "border border-border bg-surface px-3 py-1 font-mono text-xs text-text-muted",
        className,
      )}
    >
      <span aria-hidden className="text-primary">
        ▸
      </span>
      <span
        className="inline-block overflow-hidden whitespace-nowrap"
        style={{
          width: `${len}ch`,
          animation: revealed ? `type-in 0.9s steps(${len}) both` : undefined,
        }}
      >
        {command}
      </span>
      <span aria-hidden className="caret-blink text-primary/80">
        ▌
      </span>
    </span>
  );
}

export default TerminalPill;

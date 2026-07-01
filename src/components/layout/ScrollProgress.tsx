"use client";

import { useScrollProgress } from "@/lib/use-scroll-progress";

/** Thin progress bar pinned to the very top edge, filled with --primary. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}

export default ScrollProgress;

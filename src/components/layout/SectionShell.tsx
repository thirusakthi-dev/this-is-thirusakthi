"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DiagnosticTag } from "@/components/hud/DiagnosticTag";
import { revealTransition, revealViewport } from "@/components/motion/Reveal";

export interface SectionShellProps {
  id: string;
  /** Accessible section label. */
  label: string;
  /** Extra classes for the <section>. */
  className?: string;
  /** Classes for the inner max-width container (override the default width). */
  innerClassName?: string;
  children: ReactNode;
}

/**
 * Shared section wrapper: aims to fill one viewport (min-h-svh) with content
 * vertically centered, tightened padding, scroll-snap alignment, and a spring
 * "enter" reveal. Sections taller than the viewport simply grow (no clipping).
 * The app-level MotionConfig reduces the reveal transform to a fade under
 * prefers-reduced-motion.
 */
export function SectionShell({
  id,
  label,
  className,
  innerClassName,
  children,
}: SectionShellProps) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      className={cn(
        "relative flex snap-start scroll-mt-20 flex-col px-4 py-10 sm:py-14",
        className,
      )}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={revealTransition}
    >
      <div className={cn("mx-auto w-full max-w-6xl", innerClassName)}>
        {children}
      </div>
      <DiagnosticTag code={`SYS://${id}`} />
    </motion.section>
  );
}

export default SectionShell;

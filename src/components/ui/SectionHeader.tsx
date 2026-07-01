"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { revealTransition, revealViewport } from "@/components/motion/Reveal";
import { TerminalPill } from "./TerminalPill";

export interface SectionHeaderProps {
  /** Terminal command shown in the eyebrow pill. */
  command?: string;
  title: string;
  /** Optional supporting line under the heading. */
  subline?: string;
  /** Extra classes for the subline (e.g. to override its size per section). */
  sublineClassName?: string;
  align?: "left" | "center";
  /** Heading level for correct document outline (defaults to h2). */
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** Section intro: eyebrow pill + heading + optional subline, with a subtle
 * fade/scale-in on the title as it enters view. */
export function SectionHeader({
  command,
  title,
  subline,
  sublineClassName,
  align = "center",
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  const MotionHeading = motion[Heading];

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered && "items-center text-center",
        className,
      )}
    >
      {command && <TerminalPill command={command} />}

      <MotionHeading
        className="w-fit font-display text-3xl font-semibold tracking-tight text-text text-balance sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
      >
        {title}
      </MotionHeading>

      {subline && (
        <motion.p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-text-muted text-pretty",
            centered && "mx-auto",
            sublineClassName,
          )}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={{ ...revealTransition, delay: 0.12 }}
        >
          {subline}
        </motion.p>
      )}
    </div>
  );
}

export default SectionHeader;

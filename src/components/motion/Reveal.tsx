"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  revealTransition,
  revealViewport,
  staggerContainer,
} from "@/config/motion";

// The shared reveal config now lives in @/config/motion (single source of
// truth). Re-exported here so existing `@/components/motion/Reveal` imports of
// revealTransition / revealViewport / fadeUp / staggerContainer keep working.
export { fadeUp, revealTransition, revealViewport, staggerContainer };

type Tag = "div" | "section" | "ul" | "ol" | "li";

/** Single element that fades up when scrolled into view. */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      {children}
    </Comp>
  );
}

/**
 * Staggered reveal container. Children wrapped in <RevealItem> cascade in
 * sequence when the group scrolls into view.
 */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.08,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
  amount?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={staggerContainer(stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  );
}

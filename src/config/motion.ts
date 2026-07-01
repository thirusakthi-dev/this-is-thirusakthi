/**
 * Shared / global motion config — the single source of truth for the site-wide
 * easing curve, reveal-on-scroll timings, and the reduced-motion fade.
 *
 * Section-specific timings, geometry, and constellation constants stay in their
 * own per-section config (added in later steps); only genuinely shared motion
 * values live here. Reduced motion is also honored app-wide by
 * <MotionConfig reducedMotion="user">, which drops transforms and keeps a fade.
 */

import type { Transition, Variants } from "framer-motion";

/** Tight, modern ease-out — the site-wide easing curve. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Default reveal transition (fade + slide-in). */
export const revealTransition: Transition = {
  duration: 0.5,
  ease: EASE,
};

/** Fire once, when ~20% of the element has entered the viewport. */
export const revealViewport = { once: true, amount: 0.2 } as const;

/** The default entrance variant: fade + a subtle upward move. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

/** Container variants that cascade staggered children. */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0.05,
): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Plain fade used under prefers-reduced-motion (no transform / slide). */
export const reducedMotionFade: Transition = { duration: 0.3 };

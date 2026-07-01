/**
 * Hero section tunables — typewriter speed, entrance-timeline offsets, per-item
 * reveal, pointer-parallax, and the constellation fade-in. Pure values; the
 * derivations (e.g. T = name.length * PER_CHAR) stay in Hero.tsx. The shared
 * easing curve is imported from @/config/motion (not duplicated here).
 */

/** Typewriter typing speed, in seconds per character. */
export const PER_CHAR = 0.04;

/** Entrance-timeline offset deltas (seconds) added on top of the derived typing
 *  duration T: role/tagline reveal after T, then the rest cascade from `base`. */
export const HERO_TIMELINE = {
  afterName: 0.05,
  afterRole: 0.15,
  base: 0.3,
} as const;

/** Per-item reveal (fade + slight rise). `durationShort` is the reduced-motion
 *  plain fade; `duration` + `y` are the normal fade/slide. */
export const HERO_RISE = {
  durationShort: 0.3,
  duration: 0.5,
  y: 14,
} as const;

/** Pointer-parallax spring config (framer useSpring). */
export const HERO_PARALLAX_SPRING = {
  stiffness: 60,
  damping: 18,
};

/** Pointer-parallax drift multipliers — the text column and the constellation
 *  drift in opposite directions for depth. */
export const HERO_PARALLAX_MULT = {
  leftX: 6,
  leftY: 6,
  sphereX: -16,
  sphereY: -12,
} as const;

/** Constellation fade + scale-in entrance. `durationReduced` is the reduced-
 *  motion fade; `duration`/`delay`/`scale` are the normal entrance. */
export const HERO_CONSTELLATION_ENTRANCE = {
  durationReduced: 0.4,
  duration: 0.7,
  delay: 0.15,
  scale: 0.96,
} as const;

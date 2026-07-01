"use client";

import { useEffect, useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { content } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button-variants";
import { StatChip } from "@/components/ui/StatChip";
import { StatusDot } from "@/components/ui/StatusDot";
import { ZodiacCoreLazy } from "@/components/three/ZodiacCoreLazy";
import { EASE } from "@/config/motion";
import {
  HERO_CONSTELLATION_ENTRANCE,
  HERO_PARALLAX_MULT,
  HERO_PARALLAX_SPRING,
  HERO_RISE,
  HERO_TIMELINE,
  PER_CHAR,
} from "@/config/hero.config";

/**
 * Types `text` in one character at a time with a blinking accent cursor that
 * disappears when done. Under reduced motion the full text is shown instantly
 * with no cursor. The full text is always exposed to assistive tech via
 * `aria-label`; the animated characters are decorative (aria-hidden).
 */
function Typewriter({
  text,
  className,
  reduce,
}: {
  text: string;
  className?: string;
  reduce: boolean;
}) {
  const [count, setCount] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) window.clearInterval(id);
    }, PER_CHAR * 1000);
    return () => window.clearInterval(id);
  }, [text, reduce]);

  const done = count >= text.length;
  return (
    <h1 className={className} aria-label={text}>
      <span aria-hidden>{text.slice(0, count)}</span>
      {!reduce && !done && (
        <span
          className="caret-blink ml-0.5 font-normal text-primary"
          aria-hidden
        >
          |
        </span>
      )}
    </h1>
  );
}

export function Hero() {
  const { profile, stats, socials } = content;
  const reduce = useReducedMotion();

  // Entrance timeline (seconds): name types over T, then role, then the rest
  // cascade. Collapsed to a plain fade under reduced motion.
  const T = reduce ? 0 : profile.name.length * PER_CHAR;
  const afterName = T + HERO_TIMELINE.afterName;
  const afterRole = T + HERO_TIMELINE.afterRole;
  const base = T + HERO_TIMELINE.base;

  // Fade + slight rise, delayed. Reduced motion → plain fade, no slide/delay.
  const rise = (delay: number) =>
    reduce
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: HERO_RISE.durationShort },
        }
      : {
          initial: { opacity: 0, y: HERO_RISE.y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: HERO_RISE.duration, delay, ease: EASE },
        };

  // Smooth pointer parallax: spring-eased, columns drift in opposite directions
  // for depth. Disabled (no transforms attached) under reduced motion.
  const mx = useSpring(0, HERO_PARALLAX_SPRING);
  const my = useSpring(0, HERO_PARALLAX_SPRING);
  const leftX = useTransform(mx, (v) => v * HERO_PARALLAX_MULT.leftX);
  const leftY = useTransform(my, (v) => v * HERO_PARALLAX_MULT.leftY);
  const sphereX = useTransform(mx, (v) => v * HERO_PARALLAX_MULT.sphereX);
  const sphereY = useTransform(my, (v) => v * HERO_PARALLAX_MULT.sphereY);

  const onMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      aria-label="Home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-svh snap-start items-center px-4 pb-12 pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.28fr] lg:gap-16">
        {/* Left column */}
        <motion.div
          style={reduce ? undefined : { x: leftX, y: leftY }}
          className="order-2 flex min-w-0 flex-col items-start gap-6 lg:order-1"
        >
          <motion.span
            {...rise(base)}
            className="inline-flex items-center rounded-full border border-border bg-surface/70 px-3 py-1 backdrop-blur-sm"
          >
            <StatusDot
              status="online"
              showLabel
              label={profile.availabilityShort}
            />
          </motion.span>

          <div className="flex flex-col gap-3">
            <Typewriter
              text={profile.name}
              reduce={!!reduce}
              className="hero-name-glow w-fit font-display text-4xl font-bold leading-[1.05] tracking-tight text-text text-balance sm:text-5xl lg:text-6xl"
            />
            <motion.p
              {...rise(afterRole)}
              className="hero-role-glow text-sm font-medium uppercase tracking-[0.2em] text-primary"
            >
              {profile.title}
            </motion.p>
            <motion.p
              {...rise(afterName)}
              className="font-display text-lg font-medium leading-snug text-text-muted text-balance sm:text-xl"
            >
              {profile.tagline}
            </motion.p>
          </div>

          <motion.div
            {...rise(base + 0.1)}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              See My Work
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              <FileText className="h-5 w-5" aria-hidden />
              Resume
            </a>
          </motion.div>

          <motion.div
            {...rise(base + 0.2)}
            className="flex w-full flex-wrap gap-3"
          >
            {stats.map((stat) => (
              <StatChip
                key={stat.label}
                value={stat.value}
                label={stat.label}
                icon={stat.icon}
                className="min-w-[150px] flex-1"
              />
            ))}
          </motion.div>

          {/* Minimal social row — no boxes; muted icons that glow accent + lift
              on hover/focus (see .social-link in globals.css). */}
          <motion.ul
            {...rise(base + 0.3)}
            className="flex flex-wrap items-center gap-6 pt-1"
          >
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={cn(
                      "social-link inline-flex rounded-md p-0.5",
                      focusRing,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>

        {/* Right column on desktop — neural zodiac constellation. On mobile it
            stacks FIRST (order-1) above the text, with a sensible max width so
            its aspect-square container keeps a visible height. */}
        <motion.div
          style={reduce ? undefined : { x: sphereX, y: sphereY }}
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: HERO_CONSTELLATION_ENTRANCE.scale }
          }
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{
            duration: reduce
              ? HERO_CONSTELLATION_ENTRANCE.durationReduced
              : HERO_CONSTELLATION_ENTRANCE.duration,
            delay: reduce ? 0 : HERO_CONSTELLATION_ENTRANCE.delay,
            ease: EASE,
          }}
          className="order-1 relative mx-auto w-full max-w-md lg:order-2 lg:max-w-none lg:pl-2"
        >
          <ZodiacCoreLazy />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

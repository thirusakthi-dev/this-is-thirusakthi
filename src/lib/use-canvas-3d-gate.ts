"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Shared performance gating for heavy R3F canvases (hero + skills). Mounts the
 * scene only when: mounted, capable (pointer:fine, no touch, >=768px), the
 * browser is idle, motion is allowed, and the element has scrolled into view.
 * Exposes `active` (in view AND tab visible) so the scene can pause its
 * frameloop offscreen/backgrounded.
 *
 * `allowReducedMotion` (default false): when false, the scene is fully gated
 * out under prefers-reduced-motion (the static fallback shows). When true, the
 * scene is still allowed to mount — the caller is expected to render it
 * near-static itself (used by the hero neural net, which renders a frozen
 * frame). Skills leaves this at the default, so its behavior is unchanged.
 *
 * `allowTouch` (default false): when false, the scene mounts only on capable
 * desktops (pointer:fine, no touch, >=768px). When true, it also mounts on
 * touch / small screens — the caller is expected to apply its own perf caps
 * (lower DPR, fewer particles) and a tap interaction. `capable` is still
 * returned so callers can tell desktop from mobile. Skills leaves this at the
 * default (desktop-only), so its behavior is unchanged.
 *
 * Returns a `ref` to attach to the wrapper element being observed.
 */
export function useCanvas3DGate({
  allowReducedMotion = false,
  allowTouch = false,
}: { allowReducedMotion?: boolean; allowTouch?: boolean } = {}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [capable, setCapable] = useState(false);
  const [idle, setIdle] = useState(false);
  const [inView, setInView] = useState(false);
  const [everInView, setEverInView] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCapable(
      window.matchMedia("(pointer: fine)").matches &&
        navigator.maxTouchPoints === 0 &&
        window.innerWidth >= 768,
    );
  }, []);

  // Defer the heavy chunk until the browser is idle.
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setIdle(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setIdle(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setEverInView(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause when the tab is backgrounded.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return {
    ref,
    /** Mount the 3D scene now. */
    show:
      mounted &&
      (allowTouch || capable) &&
      idle &&
      (allowReducedMotion || !reduceMotion) &&
      everInView,
    /** True when the user prefers reduced motion (caller renders near-static). */
    reduced: !!reduceMotion,
    /** Keep the frameloop running (in view + tab visible). */
    active: inView && !hidden,
    /** Client mounted (false during SSR / first paint). */
    mounted,
    /** Capable device (pointer:fine, no touch, >=768px) — false on mobile. */
    capable,
  };
}

"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Minimal custom cursor: a thin lerp-following ring + an instant inner dot.
 * No trail, no glow, no background reactivity — the ring just gently scales and
 * brightens to the accent over interactive elements. Disabled on touch and
 * under prefers-reduced-motion (native cursor kept).
 */
export function PointerFX() {
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduce && navigator.maxTouchPoints === 0) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let scale = 1;
    let hover = false;
    let visible = false;
    let raf = 0;

    const setVisible = (v: boolean) => {
      visible = v;
      if (ring.current) ring.current.style.opacity = v ? "1" : "0";
      if (dot.current) dot.current.style.opacity = v ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) setVisible(true);
      if (dot.current) {
        dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };
    const onOver = (e: MouseEvent) => {
      hover = Boolean(
        (e.target as Element | null)?.closest(
          "a, button, input, textarea, select, summary, label, [role='button'], [role='tab']",
        ),
      );
    };
    const onLeave = () => setVisible(false);

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
    const loop = () => {
      ringPos.x = lerp(ringPos.x, target.x, 0.2);
      ringPos.y = lerp(ringPos.y, target.y, 0.2);
      scale = lerp(scale, hover ? 1.6 : 1, 0.2);
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.current.dataset.hover = hover ? "true" : "false";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      root.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      <div
        ref={ring}
        data-hover="false"
        className="cursor-ring absolute left-0 top-0 h-7 w-7 rounded-full opacity-0 will-change-transform"
      />
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-primary opacity-0 will-change-transform"
      />
    </div>
  );
}

export default PointerFX;

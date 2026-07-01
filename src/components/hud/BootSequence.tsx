"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "boot-done";

/**
 * Brief, understated intro shown once per session: the name with a thin accent
 * line that fills, then the overlay fades into the hero. Skippable (click / any
 * key). Disabled on touch/coarse and under prefers-reduced-motion.
 */
export function BootSequence() {
  const [show, setShow] = useState(false);
  const [grow, setGrow] = useState(false);
  const [out, setOut] = useState(false);
  const done = useRef(false);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    timers.current.forEach((t) => clearTimeout(t));
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOut(true);
    window.setTimeout(() => setShow(false), 400);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse =
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;
    if (reduced || coarse || sessionStorage.getItem(STORAGE_KEY)) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      return;
    }
    setShow(true);
    timers.current.push(window.setTimeout(() => setGrow(true), 60));
    timers.current.push(window.setTimeout(() => setOut(true), 900));
    timers.current.push(
      window.setTimeout(() => {
        done.current = true;
        sessionStorage.setItem(STORAGE_KEY, "1");
        setShow(false);
      }, 1300),
    );
    const snapshot = timers.current;
    return () => snapshot.forEach((t) => clearTimeout(t));
  }, []);

  useEffect(() => {
    if (!show) return;
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, finish]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      onClick={finish}
      className={cn(
        "fixed inset-0 z-[80] flex items-center justify-center bg-bg transition-opacity duration-500",
        out ? "opacity-0" : "opacity-100",
      )}
    >
      <div className="flex flex-col items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-text-muted">
          {content.profile.name}
        </span>
        <span className="block h-px w-28 overflow-hidden bg-surface-2">
          <span
            className={cn(
              "block h-full bg-primary transition-[width] duration-700 ease-out",
              grow || out ? "w-full" : "w-0",
            )}
          />
        </span>
      </div>
    </div>
  );
}

export default BootSequence;

"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { cn, focusRing } from "@/lib/utils";
import { useCanvas3DGate } from "@/lib/use-canvas-3d-gate";
import { EASE } from "@/config/motion";
import { ZODIAC } from "@/data/zodiac";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";
import { SignModal } from "@/components/zodiac/SignModal";
import { ZodiacFallback2D } from "@/components/zodiac/ZodiacFallback2D";

// Heavy WebGL scene: client-only, code-split out of the main bundle.
const ZodiacCore = dynamic(
  () => import("./ZodiacCore").then((m) => m.ZodiacCore),
  { ssr: false, loading: () => <ZodiacFallback2D index={0} /> },
);

/**
 * Hero centerpiece orchestrator. Owns the cross-cutting state (active sign,
 * hover-pause, context-loss) and renders the real WebGL constellation on BOTH
 * desktop and mobile (mobile gets lower DPR + fewer particles via the `mobile`
 * prop), behind the error boundary. Mount/in-view/idle/frameloop gating is via
 * `useCanvas3DGate({ allowTouch: true })`.
 *
 * Wherever the WebGL scene can't run — loading, error boundary, context loss,
 * no-WebGL, or reduced motion — a flat {@link ZodiacFallback2D} constellation
 * (same SIGNS data, matching style) is shown instead of any orb/placeholder.
 *
 * The auto-cycle runs on its own (no switcher). On desktop, hovering a star
 * point pauses advancement (rotation keeps running) and reveals the JS-object
 * modal for the current sign; leaving hides it. Paths without hover (touch +
 * reduced motion) reveal the modal via a real tap/keyboard control, which also
 * pauses the cycle. The modal auto-hides after a few seconds. The modal, sign
 * label, and pause status are plain DOM overlaid on top (never in WebGL).
 *
 * The constellation is dark-only (theme-independent) — it does not read or
 * react to the app theme.
 */
export function ZodiacCoreLazy({ className }: { className?: string }) {
  // No allowReducedMotion: under reduced motion the scene is gated out and the
  // flat 2D fallback (static) is shown instead.
  const { ref, show, active, reduced, mounted, capable } = useCanvas3DGate({
    allowTouch: true,
  });

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lost, setLost] = useState(false);
  const [rebuildKey, setRebuildKey] = useState(0);
  // Tap/keyboard-driven modal for paths with no hover (touch + reduced motion).
  const [tapOpen, setTapOpen] = useState(false);

  // True once the WebGL scene has rendered its first frame — gates the 3D
  // ease-in and the swap from the "> initializing…" indicator to the sign
  // status. Reset on rebuild (context restore) so the entrance replays.
  const [ready3D, setReady3D] = useState(false);

  const onSign = useCallback((i: number) => setCurrent(i), []);
  const onReady = useCallback(() => setReady3D(true), []);
  const onPaused = useCallback((p: boolean) => setPaused(p), []);
  const onContextLost = useCallback(() => setLost(true), []);
  const onContextRestored = useCallback(() => {
    setReady3D(false); // scene remounts → not live until its first frame
    setRebuildKey((k) => k + 1); // remount scene so buffers re-upload
    setLost(false);
  }, []);

  // Terminal "flash" shown only during a morph (top-right). `pct` counts up via
  // a framer animation (updates the DOM directly, no per-frame React render).
  const [flash, setFlash] = useState<{
    next: number;
    phase: "loading" | "done";
  } | null>(null);
  const pct = useMotionValue(0);
  const pctText = useTransform(pct, (v) => Math.round(v));
  const flashTimers = useRef<number[]>([]);
  const onMorphStart = useCallback(
    (next: number, durationMs: number) => {
      flashTimers.current.forEach((t) => window.clearTimeout(t));
      pct.set(0);
      setFlash({ next, phase: "loading" });
      animate(pct, 100, { duration: durationMs / 1000, ease: "linear" });
      const done = window.setTimeout(
        () => setFlash((f) => (f ? { ...f, phase: "done" } : f)),
        durationMs,
      );
      const clear = window.setTimeout(() => setFlash(null), durationMs + 700);
      flashTimers.current = [done, clear];
    },
    [pct],
  );
  useEffect(
    () => () => flashTimers.current.forEach((t) => window.clearTimeout(t)),
    [],
  );

  const [startIndex, setStartIndex] = useState(0);

  // Choose the scene's starting sign: random under reduced motion (so it isn't
  // always Aries), 0 for the live cycle. Also re-syncs the label/modal when the
  // scene remounts (post-context-loss rebuild). Runs only on the client
  // (effect), so there's no SSR/hydration mismatch.
  useEffect(() => {
    const idx = reduced ? Math.floor(Math.random() * ZODIAC.length) : 0;
    setStartIndex(idx);
    setCurrent(idx);
  }, [reduced, rebuildKey]);

  // Mobile = touch / small screen (canvas still renders, with perf caps).
  const mobile = mounted && !capable;

  // Paths without hover (touch + reduced motion) reveal the modal via a real
  // tap/keyboard control. Reset if the path changes.
  const tapEligible = mounted && (mobile || reduced);
  useEffect(() => {
    if (!tapEligible) setTapOpen(false);
  }, [tapEligible]);

  // Auto-hide the hover modal a few seconds after it appears, even if the
  // cursor stays on the star, so it stops covering the constellation. A fresh
  // hover (paused re-triggers) re-shows it.
  const [autoHidden, setAutoHidden] = useState(false);
  useEffect(() => {
    if (!paused) {
      setAutoHidden(false);
      return;
    }
    const id = window.setTimeout(() => setAutoHidden(true), 3500);
    return () => window.clearTimeout(id);
  }, [paused]);

  // Auto-close the tap modal too (resumes the cycle), except under reduced
  // motion where the user is reading a static sign.
  useEffect(() => {
    if (!tapOpen || reduced) return;
    const id = window.setTimeout(() => setTapOpen(false), 3500);
    return () => window.clearTimeout(id);
  }, [tapOpen, reduced]);

  const sign = ZODIAC[current];
  const showWebGL = mounted && show;
  // Desktop reveals the modal while hovering a star point (paused), auto-hiding
  // after a few seconds. Touch + reduced-motion (no hover) reveal it via
  // tap/keyboard (tapOpen) instead.
  const showModal =
    (showWebGL && capable && !reduced && paused && !autoHidden) ||
    (tapEligible && tapOpen);

  // Hide the app's custom cursor ring (PointerFX) only while over the
  // constellation, so no circle outline reads as a hit-indicator here. The
  // small cursor dot stays. Class is scoped + cleaned up on leave/unmount.
  useEffect(
    () => () => document.documentElement.classList.remove("zodiac-hover"),
    [],
  );

  // When the flat 2D fallback is the active view (loading / not-yet-in-view /
  // no-WebGL), slow-cycle it so it isn't frozen. Static under reduced motion.
  const show2D = mounted && !showWebGL;
  useEffect(() => {
    if (!show2D || reduced) return;
    const id = window.setInterval(
      () => setCurrent((c) => (c + 1) % ZODIAC.length),
      6000,
    );
    return () => window.clearInterval(id);
  }, [show2D, reduced]);

  return (
    <div
      ref={ref}
      onPointerEnter={() =>
        document.documentElement.classList.add("zodiac-hover")
      }
      onPointerLeave={() =>
        document.documentElement.classList.remove("zodiac-hover")
      }
      className={cn("relative aspect-square w-full", className)}
    >
      {/* Ambient depth glow: a soft centered circle that fades fully to
          transparent well inside the container (rounded-full + heavy blur +
          radial falloff to alpha 0 at 70%), so there is NO rectangular/rounded
          box or seam — only a gentle circular lift. Faint + accent-tinted
          (theme-aware via --primary), softer on light. Decorative; it's
          semi-transparent so the neural cursor-reactive bg still shows through. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary-dark) 50%, transparent), transparent 70%)",
        }}
      />

      {/* Scene layer (decorative — hidden from assistive tech). */}
      <div aria-hidden className="absolute inset-0">
        {showWebGL ? (
          <>
            {/* 2D underlay: shows the flat constellation until the 3D has eased
                in, then crossfades out — so the handoff never snaps or blanks. */}
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: ready3D ? 0 : 1 }}
              transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut" }}
            >
              <ZodiacFallback2D index={current} />
            </motion.div>

            {/* 3D: fades + scales in once its first frame is live (onReady). */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "50% 50%" }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              animate={
                ready3D
                  ? { opacity: 1, scale: 1 }
                  : reduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92 }
              }
              transition={{ duration: reduced ? 0.3 : 0.75, ease: EASE }}
            >
              <WebGLErrorBoundary
                fallback={<ZodiacFallback2D index={current} />}
              >
                <ZodiacCore
                  active={active}
                  reduce={reduced}
                  mobile={mobile}
                  tapPaused={tapOpen}
                  frozen={lost}
                  rebuildKey={rebuildKey}
                  initial={startIndex}
                  onSign={onSign}
                  onMorphStart={onMorphStart}
                  onReady={onReady}
                  onPaused={onPaused}
                  onContextLost={onContextLost}
                  onContextRestored={onContextRestored}
                />
              </WebGLErrorBoundary>
            </motion.div>
          </>
        ) : (
          // Loading / not-yet-in-view / no-WebGL / reduced motion → flat 2D.
          <ZodiacFallback2D index={current} />
        )}

        {/* Static 2D constellation over the (still-mounted) canvas during loss. */}
        {lost && <ZodiacFallback2D index={current} />}
      </div>

      {/* DOM overlay — only once mounted, to keep SSR/first paint stable. */}
      {mounted && (
        <>
          {/* Top-right: while the 3D is initializing, a terminal load line;
              once it's live, the persistent code-comment sign label + transient
              morph flash. Monospace, right-aligned, padded from the corner (clear
              of the navbar), never blocks the constellation (pointer-events:none). */}
          <div className="pointer-events-none absolute right-3 top-3 z-20 flex flex-col items-end gap-1 text-right font-mono">
            <AnimatePresence mode="wait">
              {showWebGL && !ready3D ? (
                <motion.span
                  key="init"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    color: "#5fd0ff",
                    fontSize: 12.5,
                    textShadow: "0 0 8px rgba(95,208,255,0.45)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {"> initializing constellation..."}
                  {!reduced && (
                    <span
                      style={{
                        marginLeft: 4,
                        animation: "term-blink 0.5s steps(1, end) infinite",
                      }}
                    >
                      ▋
                    </span>
                  )}
                </motion.span>
              ) : (
                <motion.div
                  key="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-end gap-1"
                >
                  <span style={{ color: "#6b7a92", fontSize: 13 }}>
                    {`// ${sign.name} — ${sign.symbol}`}
                  </span>
                  <AnimatePresence>
                    {flash && (
                      <motion.span
                        key="term-flash"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{
                          color: "#5fd0ff",
                          fontSize: 12.5,
                          textShadow: "0 0 8px rgba(95,208,255,0.45)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {flash.phase === "loading" ? (
                          <>
                            {`> loading ${ZODIAC[flash.next].name.toLowerCase()}.js [`}
                            <motion.span>{pctText}</motion.span>
                            {`%] `}
                            <span
                              style={{
                                animation:
                                  "term-blink 0.5s steps(1, end) infinite",
                              }}
                            >
                              ▋
                            </span>
                          </>
                        ) : (
                          <>
                            {`> loading ${ZODIAC[flash.next].name.toLowerCase()}.js done `}
                            <span style={{ color: "#54e6a8" }}>✓</span>
                          </>
                        )}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tap/keyboard target for no-hover paths (touch + reduced motion):
              opens/closes the modal and pauses the touch cycle. A real focusable
              button so keyboard users can open it too. Absent on desktop where
              hover handles it. */}
          {tapEligible && (
            <button
              type="button"
              aria-label={
                tapOpen
                  ? `Hide ${sign.name} details`
                  : `Show ${sign.name} details`
              }
              aria-expanded={tapOpen}
              onClick={() => setTapOpen((o) => !o)}
              // touch-pan-y so the page still scrolls vertically through it.
              className={cn("absolute inset-0 z-10 touch-pan-y", focusRing)}
            >
              {!tapOpen && (
                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/60 px-2.5 py-1 text-[11px] text-text-muted backdrop-blur-sm">
                  View details
                </span>
              )}
            </button>
          )}

          {/* Modal: hover-revealed on desktop (docks right), tap/keyboard-
              revealed elsewhere (centered so it never overflows narrow views). */}
          <AnimatePresence>
            {showModal && (
              <SignModal
                key="modal"
                sign={sign}
                placement={tapEligible ? "center" : "right"}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default ZodiacCoreLazy;

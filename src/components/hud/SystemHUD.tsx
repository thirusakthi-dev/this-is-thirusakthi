"use client";

import { content } from "@/data/content";
import { useScrollProgress } from "@/lib/use-scroll-progress";

/**
 * Persistent system-diagnostics HUD (desktop only, decorative): an XP/sync bar
 * tied to scroll and an ONLINE · LVL status panel. Non-interactive.
 */
export function SystemHUD() {
  const progress = useScrollProgress();
  const pct = Math.round(progress * 100);
  const maxLevel = content.nav.length;
  const level = Math.min(maxLevel, Math.floor(progress * maxLevel) + 1);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-4 left-4 z-40 hidden w-44 flex-col gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2.5 font-mono text-[11px] backdrop-blur-sm md:flex"
    >
      <div className="flex items-center justify-between text-text-muted">
        <span>SYNC</span>
        <span className="text-text">{pct}%</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center gap-1.5 text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        ONLINE · <span className="text-text">LVL {level}</span>
      </div>
    </div>
  );
}

export default SystemHUD;

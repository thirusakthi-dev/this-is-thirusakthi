import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type Status = "online" | "live" | "archived";

const config: Record<
  Status,
  { dot: string; text: string; label: string; pulse: boolean }
> = {
  online: {
    dot: "bg-primary",
    text: "text-text-muted",
    label: "Online",
    pulse: true,
  },
  live: {
    dot: "bg-primary",
    text: "text-text-muted",
    label: "Live",
    pulse: true,
  },
  archived: {
    dot: "bg-text-muted",
    text: "text-text-muted",
    label: "Archived",
    pulse: false,
  },
};

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  status: Status;
  /** Show the text label next to the dot. */
  showLabel?: boolean;
  /** Override the default label text. */
  label?: string;
}

/**
 * Small status indicator. `online`/`live` gently pulse (respecting
 * reduced-motion); `archived` is static and muted.
 */
export function StatusDot({
  status,
  showLabel = false,
  label,
  className,
  ...props
}: StatusDotProps) {
  const cfg = config[status];
  const text = label ?? cfg.label;

  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    >
      <span className="relative inline-flex h-2.5 w-2.5 shrink-0">
        {cfg.pulse && (
          <span
            aria-hidden
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
              cfg.dot,
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-2.5 w-2.5 rounded-full",
            cfg.dot,
          )}
        />
      </span>
      {showLabel ? (
        <span className={cn("text-xs font-medium", cfg.text)}>{text}</span>
      ) : (
        <span className="sr-only">{text}</span>
      )}
    </span>
  );
}

export default StatusDot;

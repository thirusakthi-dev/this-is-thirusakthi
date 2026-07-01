import type { HTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InfoChipProps extends HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  /** Muted caption, e.g. "Email", "Location". */
  label: string;
  /** The single-line value; truncates rather than wrapping. */
  value: string;
  /** Optional accent (hex) — tints the icon tile + gives the glyph a glow. */
  color?: string;
}

/** Icon + label + value row. Value truncates so it never breaks the layout.
 *  With `color`, the icon tile is tinted and the glyph glows in that accent. */
export function InfoChip({
  icon: Icon,
  label,
  value,
  color,
  className,
  ...props
}: InfoChipProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3.5 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-primary/50",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
          !color && "bg-surface-2 text-text-muted",
        )}
        style={
          color
            ? {
                color,
                background: `color-mix(in srgb, ${color} 14%, transparent)`,
              }
            : undefined
        }
      >
        <Icon
          aria-hidden
          className="h-5 w-5"
          style={
            color
              ? {
                  filter: `drop-shadow(0 0 5px color-mix(in srgb, ${color} 70%, transparent))`,
                }
              : undefined
          }
        />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[10px] sm:text-xs uppercase tracking-wide text-text-muted break-words">
          {label}
        </span>
        <span className="text-xs sm:text-sm md:text-base font-semibold text-text break-words">
          {value}
        </span>
      </div>
    </div>
  );
}

export default InfoChip;

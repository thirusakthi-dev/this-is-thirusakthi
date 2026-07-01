import type { HTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatChipProps extends HTMLAttributes<HTMLDivElement> {
  /** The headline figure, e.g. "5+", "98%", "20k". */
  value: string;
  /** Short caption under the value. */
  label: string;
  icon?: LucideIcon;
}

/** Compact stat: a prominent value over a muted label, in a bordered tile. */
export function StatChip({
  value,
  label,
  icon: Icon,
  className,
  ...props
}: StatChipProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-primary/50",
        className,
      )}
      {...props}
    >
      {Icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon aria-hidden className="h-5 w-5" />
        </span>
      )}
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-display text-xl font-semibold leading-tight text-text">
          {value}
        </span>
        <span className="text-xs leading-snug text-text-muted text-balance">
          {label}
        </span>
      </div>
    </div>
  );
}

export default StatChip;

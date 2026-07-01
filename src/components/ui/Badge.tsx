import type { HTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "primary" | "outline" | "muted";
export type BadgeSize = "sm" | "md";

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-2 text-text border border-border",
  primary: "bg-primary/10 text-primary border border-primary/20",
  outline: "bg-transparent text-text border border-border",
  muted: "bg-surface-2 text-text-muted border border-transparent",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "h-5 gap-1 px-2 text-[11px]",
  md: "h-6 gap-1.5 px-2.5 text-xs",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: LucideIcon;
}

/** Compact, rounded label for tags, categories, and metadata. */
export function Badge({
  variant = "default",
  size = "md",
  icon: Icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full font-medium",
        sizeStyles[size],
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {Icon && (
        <Icon
          aria-hidden
          className={cn("shrink-0", size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5")}
        />
      )}
      <span className="truncate">{children}</span>
    </span>
  );
}

export default Badge;

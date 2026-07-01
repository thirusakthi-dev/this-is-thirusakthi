import { cn, focusRing } from "@/lib/utils";

/**
 * Button styling, kept in a client-free module so both server components
 * (link-styled anchors) and the client <Button> can share the exact look.
 */

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-contrast hover:bg-primary-hover",
  outline:
    "border border-border bg-transparent text-text hover:bg-surface-2 hover:border-primary/50",
  ghost: "bg-transparent text-text hover:bg-surface-2",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-sm",
  md: "h-10 gap-2 px-4 text-sm",
  lg: "h-12 gap-2 px-6 text-base",
};

export const buttonIconSize: Record<ButtonSize, string> = {
  sm: "h-4 w-4",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  iconOnly = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-lg font-medium",
    "transition-colors disabled:pointer-events-none disabled:opacity-50",
    focusRing,
    sizeStyles[size],
    iconOnly && "aspect-square px-0",
    variantStyles[variant],
    className,
  );
}

import { cn, getInitials } from "@/lib/utils";

export interface MonogramProps {
  /** Full name; initials are derived from it. */
  name: string;
  size?: "sm" | "md";
  className?: string;
}

const sizeStyles = {
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
} as const;

/** Square brand mark showing the owner's initials. */
export function Monogram({ name, size = "md", className }: MonogramProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex items-center justify-center rounded-lg border border-border bg-surface-2 font-display font-semibold tracking-tight text-text",
        sizeStyles[size],
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

export default Monogram;

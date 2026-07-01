import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "flat" | "elevated";

const variantStyles: Record<CardVariant, string> = {
  flat: "bg-surface border border-border",
  elevated: "bg-surface border border-border shadow-soft",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  /** One calm hover: border brightens to accent, small lift, soft shadow. */
  hover?: boolean;
}

/** Surface container: flat --surface + 1px border + consistent radius. */
export function Card({
  variant = "flat",
  hover = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl text-text",
        variantStyles[variant],
        hover &&
          "transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-soft",
        className,
      )}
      {...props}
    />
  );
}

export default Card;

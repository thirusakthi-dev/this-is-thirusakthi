"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  buttonClasses,
  buttonIconSize,
  type ButtonSize,
  type ButtonVariant,
} from "./button-variants";

export {
  buttonClasses,
  buttonIconSize,
  type ButtonSize,
  type ButtonVariant,
} from "./button-variants";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional lucide icon rendered alongside the label. */
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  /** Render the button with no text, just the icon (sets a square size). */
  iconOnly?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon: Icon,
      iconPosition = "left",
      iconOnly = false,
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const iconNode = Icon ? (
      <Icon className={buttonIconSize[size]} aria-hidden />
    ) : null;

    return (
      <button
        ref={ref}
        type={type}
        className={buttonClasses({ variant, size, iconOnly, className })}
        {...props}
      >
        {iconPosition === "left" && iconNode}
        {children}
        {iconPosition === "right" && iconNode}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;

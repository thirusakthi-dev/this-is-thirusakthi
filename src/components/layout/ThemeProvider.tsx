"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import type { ComponentProps } from "react";

/**
 * App-wide theme provider. The app is locked to DARK: `forcedTheme="dark"`
 * always writes `data-theme="dark"` on <html> (pre-hydration, no flash), so
 * every CSS variable in globals.css resolves to the dark token set regardless
 * of OS preference or any stored theme. Keeps the framer-motion reduced-motion
 * config.
 */
export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider attribute="data-theme" forcedTheme="dark" {...props}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NextThemesProvider>
  );
}

export default ThemeProvider;

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ImageIcon, type LucideIcon } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";

export interface SmartImageProps {
  /** Image source. When missing/null, the fallback tile renders immediately. */
  src?: string | null;
  /** Accessible description (also labels the fallback tile). */
  alt: string;
  /** Used to derive fallback initials and a stable gradient. */
  name: string;
  /** Icon shown on the fallback tile. */
  fallbackIcon?: LucideIcon;
  /** Classes for the wrapper (size it here, e.g. aspect-video / h-16 w-16). */
  className?: string;
  /** Classes applied to the underlying <Image>/fallback media. */
  imageClassName?: string;
  /** Fill the wrapper (default). Set false to use intrinsic width/height. */
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
}

/**
 * next/image wrapper with a graceful fallback: if the source is missing or
 * fails to load, it renders a neutral surface tile with the item's initials
 * and an icon — so a project with no image still looks intentional.
 */
export function SmartImage({
  src,
  alt,
  name,
  fallbackIcon: FallbackIcon = ImageIcon,
  className,
  imageClassName,
  fill = true,
  width,
  height,
  sizes,
  priority,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  const initials = useMemo(() => getInitials(name), [name]);

  if (showFallback) {
    // Neutral, themed placeholder — no broken image, no layout shift.
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "relative flex items-center justify-center overflow-hidden border border-border bg-surface-2",
          className,
        )}
      >
        <div
          className={cn(
            "flex flex-col items-center gap-2 text-text-muted",
            imageClassName,
          )}
        >
          <FallbackIcon aria-hidden className="h-6 w-6 sm:h-7 sm:w-7" />
          <span className="font-display text-lg font-semibold tracking-wide sm:text-xl">
            {initials}
          </span>
        </div>
      </div>
    );
  }

  const shared = {
    src: src as string,
    onError: () => setFailed(true),
    sizes,
    priority,
  };

  if (fill) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          {...shared}
          alt={alt}
          fill
          className={cn("object-cover", imageClassName)}
        />
      </div>
    );
  }

  return (
    <Image
      {...shared}
      alt={alt}
      width={width ?? 64}
      height={height ?? 64}
      className={cn("object-cover", className, imageClassName)}
    />
  );
}

export default SmartImage;

"use client";

import { useRef } from "react";
import { Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SmartImage } from "@/components/ui/SmartImage";
import { StatusDot } from "@/components/ui/StatusDot";
import { buttonClasses } from "@/components/ui/button-variants";

const MAX_TAGS = 4;

const getUrl = (url: string) =>
  /^https?:\/\//i.test(url) ? url : `https://${url}`;

export interface ProjectCardProps {
  project: Project;
  /** Opens the project detail modal (card click / Enter / Space). */
  onOpen: (project: Project) => void;
  className?: string;
}

/**
 * Uniform project card (identical dimensions via h-full + grid auto-rows-fr and
 * clamped content). One calm hover: a very subtle 3D tilt toward the cursor
 * plus the Card's border/lift/shadow. Tilt is skipped under reduced motion.
 */
export function ProjectCard({ project, onOpen, className }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const { clientX, clientY } = e;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const r = el.getBoundingClientRect();
      const px = (clientX - r.left) / r.width - 0.5;
      const py = (clientY - r.top) / r.height - 0.5;
      // Very subtle tilt (max ~4°). Lift/shadow come from the Card hover.
      el.style.transform = `perspective(1000px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg)`;
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (raf.current) {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    }
    el.style.transform = "";
  };

  const tags = project.tags.slice(0, MAX_TAGS);
  const extraTags = project.tags.length - tags.length;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "group relative h-full transition-transform duration-200 ease-out",
        className,
      )}
    >
      <Card
        variant="flat"
        hover
        className="relative flex h-full flex-col overflow-hidden"
      >
        {/* Card-wide trigger: opens the detail modal. Sits above the static
            content (image/text) but below the link buttons (z-10), so those
            stay independently clickable. Keyboard-activatable (native button). */}
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View details for ${project.title}`}
          className={cn("absolute inset-0 z-0 cursor-pointer", focusRing)}
        />

        {/* Thumbnail (16:9) + deployment status */}
        <div className="relative aspect-video w-full overflow-hidden">
          <SmartImage
            src={project.image}
            alt={`${project.title} thumbnail`}
            name={project.title}
            className="absolute inset-0"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-bg/70 px-2 py-1 backdrop-blur-sm">
            <StatusDot status={project.status} showLabel />
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="min-w-0 truncate font-display text-lg font-semibold text-text">
              {project.title}
            </h3>
            <span className="shrink-0 text-xs text-text-muted">
              {project.year}
            </span>
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-text-muted text-pretty">
            {project.description}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li key={tag} className="min-w-0">
                <Badge variant="muted" size="sm">
                  {tag}
                </Badge>
              </li>
            ))}
            {extraTags > 0 && (
              <li>
                <Badge variant="muted" size="sm">
                  +{extraTags}
                </Badge>
              </li>
            )}
          </ul>

          <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className={buttonClasses({ variant: "outline", size: "sm" })}
              >
                <Code2 className="h-4 w-4" aria-hidden />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={getUrl(project.liveUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ProjectCard;

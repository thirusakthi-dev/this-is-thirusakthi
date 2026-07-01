"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { SmartImage } from "@/components/ui/SmartImage";
import { StatusDot } from "@/components/ui/StatusDot";
import { buttonClasses } from "@/components/ui/button-variants";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible project detail dialog. Portaled to <body> so it overlays the whole
 * page (never clipped by a section). Mounted/unmounted by the parent's
 * <AnimatePresence> so open/close animates (fade + subtle scale, skipped under
 * reduced motion). Backdrop click, the X button, and Escape all close it.
 *
 * A11y: role="dialog" aria-modal, labelled by the title + described by the
 * description; focus moves to the close button on open, is trapped on Tab while
 * open, and returns to the triggering card on close. Body scroll is locked
 * (with scrollbar-width compensation, so there's no layout shift).
 *
 * Content is read straight from the existing {@link Project} data.
 */
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `project-modal-title-${project.slug}`;
  const descId = `project-modal-desc-${project.slug}`;

  // Hide the page behind the dialog from AT + pointer while open. The modal is
  // portaled to <body> (outside #main), so inerting #main doesn't disable it.
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    main.setAttribute("inert", "");
    main.setAttribute("aria-hidden", "true");
    return () => {
      main.removeAttribute("inert");
      main.removeAttribute("aria-hidden");
    };
  }, []);

  // Lock body scroll while open; pad for the scrollbar so nothing shifts.
  useEffect(() => {
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
    };
  }, []);

  // Focus: move in on open, trap Tab, Escape to close, restore on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const id = window.setTimeout(() => closeRef.current?.focus(), 0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const activeEl = document.activeElement as HTMLElement;
      if (e.shiftKey && (activeEl === first || !panel.contains(activeEl))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (activeEl === last || !panel.contains(activeEl))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
    >
      {/* Dimmed, blurred backdrop — click to close. */}
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
      />

      {/* Detail panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: reduce ? 0 : 0.22, ease: "easeOut" }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-soft backdrop-blur-md"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className={cn(
            "absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg/60 text-text-muted backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-text",
            focusRing,
          )}
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
          {/* Cover image — SmartImage falls back gracefully if it's missing. */}
          {project.image && (
            <div className="relative aspect-video w-full overflow-hidden border-b border-border">
              <SmartImage
                src={project.image}
                alt={`${project.title} screenshot`}
                name={project.title}
                className="absolute inset-0"
                sizes="(min-width: 640px) 42rem, 100vw"
              />
              <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-bg/70 px-2 py-1 backdrop-blur-sm">
                <StatusDot status={project.status} showLabel />
              </span>
            </div>
          )}

          <div className="flex flex-col gap-5 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 pr-10">
              <h2
                id={titleId}
                className="font-display text-2xl font-semibold text-text"
              >
                {project.title}
              </h2>
              <span className="shrink-0 pt-1 text-sm text-text-muted">
                {project.year}
              </span>
            </div>

            <p
              id={descId}
              className="text-sm leading-relaxed text-text-muted text-pretty"
            >
              {project.description}
            </p>

            {project.tags.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-text-muted">
                  Tech stack
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Badge variant="primary" size="sm">
                        {tag}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-2 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — view live`}
                    className={buttonClasses({ variant: "primary", size: "md" })}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    View Live
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — source on GitHub`}
                    className={buttonClasses({ variant: "outline", size: "md" })}
                  >
                    <Code2 className="h-4 w-4" aria-hidden />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export default ProjectModal;

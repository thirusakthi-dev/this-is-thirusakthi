"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { content } from "@/data/content";
import { cn, focusRing, getInitials } from "@/lib/utils";
import { useActiveSection } from "@/lib/use-active-section";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";

export function NavBar() {
  const { profile, nav } = content;
  const sectionIds = useMemo(() => nav.map((n) => n.sectionId), [nav]);
  const active = useActiveSection(sectionIds);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Shrink the pill once the user scrolls past the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile sheet is open: lock scroll, move focus in, trap Tab,
  // close on Escape, and restore focus to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    const trigger = hamburgerRef.current;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const items = focusables();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className={cn(
          "flex items-center gap-2 rounded-full border border-border bg-surface/70 shadow-soft backdrop-blur-md",
          "supports-backdrop-filter:bg-surface/60 transition-all duration-300",
          scrolled ? "mt-2 px-3 py-1.5" : "mt-4 px-4 py-2",
        )}
      >
        <a
          href="#home"
          aria-label={`${getInitials(profile.name)} — ${profile.name}, home`}
          className={cn("rounded-lg", focusRing)}
        >
          <Monogram name={profile.name} size="sm" />
        </a>

        {/* Desktop links — mono labels with a terminal active state */}
        <ul className="ml-2 hidden items-center gap-2 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative rounded-md px-3 py-2 font-mono text-sm transition-colors",
                    focusRing,
                    isActive ? "text-primary" : "text-text-muted hover:text-text",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-3 bottom-1 h-px bg-primary"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-2 flex items-center gap-1">
          {/* Mobile hamburger */}
          <Button
            ref={hamburgerRef}
            variant="ghost"
            size="sm"
            iconOnly
            className="h-9 w-9 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden />
          </Button>
        </div>
      </nav>

      {/* Full-screen mobile sheet */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-bg/95 backdrop-blur-lg lg:hidden",
          "transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <Monogram name={profile.name} size="sm" />
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            className="h-9 w-9"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" aria-hidden />
          </Button>
        </div>

        <ul className="flex flex-1 flex-col justify-center gap-3 px-6">
          {nav.map((item) => {
            const isActive = active === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group flex items-center gap-2 rounded-lg px-4 py-3 font-mono text-2xl font-semibold transition-colors",
                    focusRing,
                    isActive ? "text-primary" : "text-text-muted hover:text-text",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "text-primary transition-opacity",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {">"}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}

export default NavBar;

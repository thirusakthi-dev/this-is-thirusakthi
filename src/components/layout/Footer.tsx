import { content } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { Monogram } from "@/components/ui/Monogram";
import { StatusDot } from "@/components/ui/StatusDot";

export function Footer() {
  const { profile, nav, socials } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 snap-start border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand + tagline + availability */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Monogram name={profile.name} size="md" />
              <span className="font-display text-lg font-semibold text-text">
                {profile.name}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-text-muted text-pretty">
              {profile.tagline}
            </p>
            <StatusDot status="online" showLabel label={profile.availability} />
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-muted">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className={cn(
                      "rounded text-sm text-text-muted transition-colors hover:text-text",
                      focusRing,
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-muted">
              Elsewhere
            </h2>
            <ul className="flex flex-col gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "group inline-flex min-w-0 max-w-full items-center gap-2.5 rounded text-sm text-text-muted transition-colors hover:text-text",
                        focusRing,
                      )}
                    >
                      <Icon
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-text-muted transition-colors group-hover:text-primary"
                      />
                      <span className="truncate">{social.label}</span>
                      <span className="truncate text-text-muted">
                        {social.handle}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-text-muted">
            © {year} {profile.name}
          </p>
          <p className="text-xs text-text-muted">
            Built with Next.js, Tailwind &amp; Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import type { LucideIcon } from "lucide-react";
import { Mail, MapPin } from "lucide-react";
import { content } from "@/data/content";
import { cn, focusRing } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ContactForm } from "./ContactForm";

interface Channel {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

export function Contact() {
  const { profile, socials } = content;
  const meta = content.sections.contact;
  const find = (label: string) => socials.find((s) => s.label === label);
  const github = find("GitHub");
  const linkedin = find("LinkedIn");

  const channels: Channel[] = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    ...(github
      ? [{ icon: github.icon, label: "GitHub", value: github.handle, href: github.href }]
      : []),
    ...(linkedin
      ? [{ icon: linkedin.icon, label: "LinkedIn", value: linkedin.handle, href: linkedin.href }]
      : []),
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <SectionShell id="contact" label="Contact">
      <SectionHeader command={meta.command} title={meta.title} />

      <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-2">
          {/* CTA + channels */}
          <div className="flex flex-col gap-6">
            <p className="max-w-md text-base leading-relaxed text-text-muted text-pretty">
              {meta.subline}
            </p>

            <RevealGroup as="ul" stagger={0.06} className="flex flex-1 flex-col gap-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-text-muted transition-colors group-hover:text-primary">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs uppercase tracking-wide text-text-muted">
                        {channel.label}
                      </span>
                      <span className="truncate text-sm font-medium text-text">
                        {channel.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <RevealItem as="li" key={channel.label} className="flex flex-1">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          channel.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className={cn(
                          "group flex w-full items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 transition-colors hover:border-primary/40",
                          focusRing,
                        )}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex w-full items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5">
                        {inner}
                      </div>
                    )}
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
    </SectionShell>
  );
}

export default Contact;

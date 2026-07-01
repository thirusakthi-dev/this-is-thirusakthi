"use client";

import { Terminal } from "lucide-react";
import { content } from "@/data/content";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Row =
  | { kind: "commit"; index: number; version: number }
  | { kind: "break" };

export function Journey() {
  const { experience, careerBreak } = content;
  const meta = content.sections.journey;

  // Build the log: newest first, with the paused break just after the latest role.
  const rows: Row[] = [];
  experience.forEach((_, i) => {
    rows.push({ kind: "commit", index: i, version: experience.length - i });
    if (i === 0) rows.push({ kind: "break" });
  });

  return (
    <SectionShell id="journey" label="Journey" innerClassName="max-w-4xl">
      <SectionHeader
        command={meta.command}
        title={meta.title}
        subline={meta.subline}
      />

      <Card variant="flat" className="mt-8 overflow-hidden font-mono">
          {/* Terminal header */}
          <div className="flex items-center gap-2 border-b border-border px-5 py-3 text-sm text-text-muted">
            <Terminal className="h-4 w-4" aria-hidden />
            <span className="truncate">$ git log --oneline --graph</span>
          </div>

          <RevealGroup as="ol" className="px-5 py-6">
              {rows.map((row, i) => {
                const isLast = i === rows.length - 1;

                return (
                  <RevealItem
                    as="li"
                    key={row.kind === "commit" ? `c${row.index}` : "break"}
                    className="relative flex gap-4 pb-8 last:pb-0"
                  >
                    {/* Rail: dot + connecting line */}
                    <div className="relative flex flex-col items-center">
                      {row.kind === "commit" ? (
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-primary ring-4 ring-primary/15" />
                      ) : (
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-dashed border-text-muted/60" />
                      )}
                      {!isLast && <span className="mt-1 w-px flex-1 bg-border" />}
                    </div>

                    {/* Content */}
                    {row.kind === "commit" ? (
                      <CommitEntry index={row.index} version={row.version} />
                    ) : (
                      <div className="min-w-0 flex-1 pt-0.5 text-sm text-text-muted/70">
                        <span className="rounded border border-dashed border-text-muted/50 px-1.5 py-0.5">
                          {careerBreak.label}
                        </span>
                        <span className="ml-2 italic">— {careerBreak.note}</span>
                      </div>
                    )}
                  </RevealItem>
                );
              })}
          </RevealGroup>
        </Card>
    </SectionShell>
  );
}

function CommitEntry({ index, version }: { index: number; version: number }) {
  const exp = content.experience[index];

  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className="rounded bg-primary/10 px-1.5 py-0.5 font-medium text-primary">
          v{version}.0
        </span>
        <span className="text-text-muted">{exp.period}</span>
      </div>

      <p className="mt-1.5 min-w-0 truncate text-sm text-text">
        <span className="font-semibold">{exp.role}</span>
        <span className="text-text-muted"> @ {exp.company}</span>
      </p>
      <p className="truncate text-xs text-text-muted">
        {exp.location} — <span className="italic">{exp.description}</span>
      </p>

      <ul className="mt-2 flex flex-col gap-1">
        {exp.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2 text-sm text-text-muted"
          >
            <span className="shrink-0 text-success" aria-hidden>
              +
            </span>
            <span className="min-w-0 text-pretty">{highlight}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Journey;

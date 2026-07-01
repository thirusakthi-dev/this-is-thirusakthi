"use client";

import { content } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DiagnosticTag } from "@/components/hud/DiagnosticTag";
import { SkillsOrbit } from "./SkillsOrbit";

/**
 * Skills section — a fit-to-viewport orbiting constellation. Custom layout
 * (not SectionShell) so the orbit can fill the available height with no
 * internal scroll. The reveal is per-element (heading → subheading → filters →
 * orbit assembly) rather than a single block, so no section-level reveal here.
 */
export function Skills() {
  const meta = content.sections.skills;

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative flex min-h-svh snap-start scroll-mt-20 flex-col px-4 py-6 sm:py-8"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 max-md:justify-center">
        <SectionHeader
          command={meta.command}
          title={meta.title}
          subline={meta.subline}
          sublineClassName="text-sm"
        />
        <SkillsOrbit />
      </div>
      <DiagnosticTag code="SYS://skills" />
    </section>
  );
}

export default Skills;

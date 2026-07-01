/**
 * Shared TypeScript types for the site content (see `@/data/content`).
 *
 * Pure type declarations — no runtime values, no imports from `content.ts`
 * (keeps the dependency one-directional and avoids circular imports).
 */

import type { LucideIcon } from "lucide-react";

export interface Profile {
  name: string;
  title: string;
  /** One-line tagline shown in the hero. */
  tagline: string;
  /** Short bio (one paragraph) used in the hero. */
  bio: string;
  /** Longer bio split into paragraphs for the about section. */
  bioParagraphs: string[];
  location: string;
  email: string;
  /** Full availability statement (e.g. footer). */
  availability: string;
  /** Short status label for the hero badge (e.g. "Available · Remote"). */
  availabilityShort: string;
  /** Path (relative to /public) or remote URL for the avatar image. */
  avatar: string;
  /** Path (relative to /public) or remote URL for the resume/CV. */
  resumeUrl: string;
}

export interface Stat {
  label: string;
  /** Display value, e.g. "40+", "120k", "6". */
  value: string;
  icon: LucideIcon;
}

export interface AboutItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

export interface SectionMeta {
  /** Small eyebrow-pill label. */
  eyebrow: string;
  /** Terminal-style command shown in the eyebrow pill. */
  command: string;
  /** Section heading. */
  title: string;
  /** Optional supporting copy. */
  subline?: string;
}

export interface SectionCopy {
  about: SectionMeta;
  skills: SectionMeta;
  process: SectionMeta;
  work: SectionMeta;
  journey: SectionMeta;
  contact: SectionMeta;
}

export interface Social {
  label: string;
  href: string;
  handle: string;
  icon: LucideIcon;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "AI & Integrations"
  | "Databases"
  | "Tools & Workflow"
  | "Cloud & Deployment";

// export type SkillCategory =
//   | "GenAI"
//   | "AI/ML"
//   | "Backend"
//   | "Frontend"
//   | "Databases"
//   | "Cloud & DevOps";

export interface Skill {
  name: string;
  category: SkillCategory;
  /** 0–100 proficiency. */
  level: number;
  /** Years of hands-on experience. */
  years: number;
  /** simple-icons path data (single path, 24×24 viewBox). */
  iconPath: string;
  /** Official brand color (hex). Near-black logos fall back to theme text. */
  color: string;
  /** Short expertise note (available for richer tooltips/cards later). */
  description?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  /** Path (relative to /public) or remote URL for the cover image. */
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  year: number;
  status: "live" | "archived";
}

export interface Experience {
  company: string;
  role: string;
  /** Human-readable range, e.g. "2022 — Present". */
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface ProcessStep {
  step: number;
  /** Phase name — also forms the motto when joined (e.g. "Build. Break. Ship."). */
  title: string;
  /** One-line summary shown under the title. */
  summary: string;
  /** 2–3 supporting bullets. */
  bullets: string[];
  icon: LucideIcon;
}

export interface CareerBreak {
  /** Short status label, e.g. "status: paused". */
  label: string;
  /** Detail note, e.g. "personal · resumed". */
  note: string;
}

export interface NavItem {
  /** Visible label. */
  label: string;
  /** In-page anchor target, e.g. "#about". */
  href: string;
  /** The section `id` this links to (without the #), used for active tracking. */
  sectionId: string;
}

/* --- Scaffolded (not yet rendered) section types ------------------------- */

/** AI focus areas that don't have brand logos (rendered as a future section). */
export interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface Article {
  title: string;
  outlet: string;
  year: string;
  url: string;
  summary: string;
}

export interface SiteContent {
  profile: Profile;
  nav: NavItem[];
  sections: SectionCopy;
  stats: Stat[];
  about: AboutItem[];
  socials: Social[];
  skills: Skill[];
  /** Canonical category order for the skills filter. */
  skillCategoryOrder: SkillCategory[];
  projects: Project[];
  experience: Experience[];
  careerBreak: CareerBreak;
  /** Engineering philosophy (Build → Break → Ship). */
  process: ProcessStep[];
  /** Scaffolded sections — data is ready; wire into nav + a component to render. */
  capabilities: Capability[];
  certifications: Certification[];
  writing: Article[];
}

/**
 * Single source of truth for all site content — the public entry point.
 *
 * This module is a thin BARREL: every data group lives in ./content/* and the
 * types in ./content/types.ts. They're imported here, re-exported, and assembled
 * into the `content` object. The public surface of `@/data/content` is
 * unchanged — `content` (fully populated) plus all types — so the ~19 importers
 * (incl. server-side layout metadata, manifest, icon, opengraph) are untouched.
 *
 * To customize the site, edit the per-group files under ./content/ (start with
 * profile.ts for your identity).
 */

// Types (imported for the `content` annotation + re-exported below).
import type {
  Profile,
  Stat,
  AboutItem,
  SectionMeta,
  SectionCopy,
  Social,
  SkillCategory,
  Skill,
  Project,
  Experience,
  ProcessStep,
  CareerBreak,
  NavItem,
  Capability,
  Certification,
  Article,
  SiteContent,
} from "./content/types";

// Data groups (each defined in its own file; assembled into `content` below).
import { profile } from "./content/profile";
import { sections, nav, socials, stats } from "./content/site";
import { about } from "./content/about";
import { skills, skillCategoryOrder } from "./content/skills";
import { projects } from "./content/work";
import { experience, careerBreak } from "./content/journey";
import { process } from "./content/process";
import { capabilities, certifications, writing } from "./content/scaffold";

export type {
  Profile,
  Stat,
  AboutItem,
  SectionMeta,
  SectionCopy,
  Social,
  SkillCategory,
  Skill,
  Project,
  Experience,
  ProcessStep,
  CareerBreak,
  NavItem,
  Capability,
  Certification,
  Article,
  SiteContent,
};

export const content: SiteContent = {
  profile,
  nav,
  sections,
  stats,
  about,
  socials,
  skills,
  skillCategoryOrder,
  projects,
  experience,
  careerBreak,
  process,
  capabilities,
  certifications,
  writing,
};

export default content;

import {
  Briefcase,
  Bird,
  Globe,
  Mail,
  Code2,
  TrendingUp,
  Bot,
  Sparkles,
} from "lucide-react";
import type { SectionCopy, Stat, NavItem, Social } from "./types";

/* Shared site-chrome content: per-section eyebrow/heading copy, primary nav,
   social links, and hero stats. Read via content.sections / .nav / .socials /
   .stats across multiple sections + the layout. */

export const sections: SectionCopy = {
  about: {
    eyebrow: "about",
    command: "~/whoami",
    title: "About Me",
  },
  skills: {
    eyebrow: "my stack",
    command: "$ load --skills",
    title: "My Toolkit",
    subline:
      "The curated tech stack I use to design, build, and deliver modern digital products. Explore by category or hover to learn more.",
    // "The stack I use to design, build, and ship generative-AI systems. Filter by area, or hover a node for details.",
  },
  process: {
    eyebrow: "how i build",
    command: "~/philosophy",
    title: "Engineering Philosophy",
    subline:
      "Every great product follows a process. Mine is simple: Build with intention, Break with purpose, Ship with confidence.",
  },
  work: {
    eyebrow: "my work",
    command: "git:main · deployed",
    title: "Featured Work",
    subline:
      "Every project tells a story of solving real problems through thoughtful design, clean engineering, and modern technology.",

    // "Selected generative-AI systems I've designed and shipped — from RAG platforms to autonomous agents.",
  },
  journey: {
    eyebrow: "my journey",
    command: "cat history.log",
    title: "My Journey",
    subline:
      "The milestones that shaped my career—from frontend engineering to building intelligent, AI-powered applications.",
  },
  contact: {
    eyebrow: "say hi",
    command: "POST /contact",
    title: "Get in Touch",
    subline:
      "Building something meaningful or looking for an engineer who cares about quality, performance, and innovation? Let's start the conversation.",
  },
};

export const stats: Stat[] = [
  { label: "Production Experiences", value: "1.8+ Years", icon: TrendingUp },
  { label: "Projects Crafted", value: "8+", icon: Sparkles },
  { label: "Technologies", value: "10+", icon: Bot },
];

// export const stats: Stat[] = [
//   { label: "LLM apps shipped", value: "15+", icon: Bot },
//   { label: "Avg. latency & cost cut", value: "40%", icon: TrendingUp },
//   { label: "Years building AI", value: "4+", icon: Sparkles },
// ];

export const nav: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Philosophy", href: "#process", sectionId: "process" },
  { label: "Work", href: "#work", sectionId: "work" },
  { label: "Journey", href: "#journey", sectionId: "journey" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

// export const socials: Social[] = [
//   {
//     label: "GitHub",
//     href: "https://github.com/yourusername",
//     handle: "@yourusername",
//     icon: Code2,
//   },
//   {
//     label: "LinkedIn",
//     href: "https://linkedin.com/in/yourusername",
//     handle: "Your Name",
//     icon: Briefcase,
//   },
//   {
//     label: "X / Twitter",
//     href: "https://x.com/yourusername",
//     handle: "@yourusername",
//     icon: Bird,
//   },
//   {
//     label: "Hugging Face",
//     href: "https://huggingface.co/yourusername",
//     handle: "@yourusername",
//     icon: Globe,
//   },
//   {
//     label: "Email",
//     href: "mailto:you@example.com",
//     handle: "you@example.com",
//     icon: Mail,
//   },
// ];

export const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/thirusakthi-dev",
    handle: "@thirusakthi-dev",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thiruvengadam-sakthivel/",
    handle: "Thiruvengadam Sakthivel",
    icon: Briefcase,
  },
  {
    label: "Email",
    href: "mailto:thirusakthi.dev@gmail.com",
    handle: "thirusakthi.dev@gmail.com",
    icon: Mail,
  },
];

import type { Profile } from "./types";

/**
 * Personal identity + bio. The highest-consumer group — read via
 * `content.profile` by the Hero, About, Contact, Footer, NavBar, BootSequence,
 * and the server-side metadata (layout.tsx), manifest.ts, icon.tsx, and
 * opengraph-image.tsx. Swap these generic values for your own.
 */
// export const profile: Profile = {
//   name: "Thiruvengadam Sakthivel",
//   title: "Generative AI Developer",
//   tagline:
//     "I build production-grade LLM applications — RAG systems, AI agents, and the APIs that serve them.",
//   bio: "Generative AI Developer specializing in LLM-powered products: retrieval-augmented generation, autonomous agents, and prompt engineering — backed by solid Python/FastAPI services and modern React/Next.js front-ends. I turn promising prototypes into reliable, observable, cost-efficient systems.",
//   bioParagraphs: [
//     "I'm a Generative AI Developer who builds end-to-end LLM products — from data ingestion and retrieval pipelines to agentic workflows, evaluation harnesses, and the interfaces people actually use. I work across the stack: Python and FastAPI on the back end, React and Next.js on the front, so I can take a feature from model to UI without handoffs.",
//     "My focus is making generative AI dependable in production — grounding models with retrieval-augmented generation, orchestrating tools and multi-step reasoning with LangChain and LangGraph, and wrapping everything in evaluations, guardrails, and observability so quality doesn't drift. I treat latency, token cost, and accuracy as first-class metrics, not afterthoughts.",
//     "Before specializing in Gen AI I built full-stack web apps and ML services, so I'm as comfortable fine-tuning and serving models as I am designing clean APIs and accessible interfaces. When I'm not shipping, I'm reading papers, contributing to open source, and writing about what actually works in applied LLM engineering.",
//   ],
//   location: "Remote · City, Country",
//   email: "you@example.com",
//   availability:
//     "Available for Generative AI roles — full-time, contract, or freelance",
//   availabilityShort: "Available · Remote",
//   avatar: "/avatar.jpg",
//   resumeUrl: "/resume.pdf",
// };

export const profile: Profile = {
  name: "Thiruvengadam Sakthivel",

  title: "Full-Stack Developer • AI Builder",

  tagline:
    "Turning ambitious ideas into thoughtful digital experiences through elegant design, scalable engineering, and intelligent AI.",
  bio: "Full-Stack Developer with a strong frontend foundation and hands-on experience building production-ready web and AI applications. I specialize in React, Next.js, Python, FastAPI, and AI integrations, focusing on clean architecture, performance, scalability, and exceptional user experiences.",

  bioParagraphs: [
    "I'm a Full-Stack Developer passionate about transforming ideas into production-ready products. From planning application architecture and designing intuitive user experiences to integrating AI capabilities and deploying scalable solutions, I enjoy building software that solves real-world problems.",

    "Frontend is my strongest area, where I focus on creating responsive, accessible, and high-performance interfaces using React and Next.js. I follow modern engineering principles like KISS, SOLID, and DRY while prioritizing maintainability, scalability, technical SEO, Core Web Vitals, and an excellent developer experience.",

    "Beyond the frontend, I build backend services with Python and FastAPI, work with SQL, PostgreSQL, Prisma, and Supabase, and integrate modern AI APIs to create intelligent applications. I'm continuously expanding my expertise in AI engineering, system design, and scalable full-stack development while building products that balance user needs, business goals, and engineering quality.",
  ],

  location: "India · Open to Remote",

  email: "thirusakthi.dev@gmail.com",

  availability:
    "Open to Full-Time, Remote, Freelance & Full-Stack opportunities",

  availabilityShort: "Open to Work",

  avatar: "/avatar.jpg",

  resumeUrl: "/resume.pdf",
};

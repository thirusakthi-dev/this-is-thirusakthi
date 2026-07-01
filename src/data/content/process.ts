import { Hammer, Bug, Rocket } from "lucide-react";
import type { ProcessStep } from "./types";

/** Engineering philosophy (Build → Break → Ship). Consumed by the Process
 *  section via `content.process`. */
// export const process: ProcessStep[] = [
//   {
//     step: 1,
//     title: "Build",
//     summary: "Plan, design the architecture, and prototype fast.",
//     bullets: [
//       "Scope the problem, define success metrics, and pick the simplest architecture that can work.",
//       "Design the data flow, retrieval, and model boundaries before writing code.",
//       "Prototype the riskiest path first — a thin end-to-end slice over early polish.",
//     ],
//     icon: Hammer,
//   },
//   {
//     step: 2,
//     title: "Break",
//     summary: "Test it harder than real users will.",
//     bullets: [
//       "Write unit, integration, and LLM evaluations around the critical paths.",
//       "Debug edge cases and red-team adversarial prompts, jailbreaks, and injection.",
//       "Profile latency, token cost, and accuracy to find the real bottlenecks.",
//     ],
//     icon: Bug,
//   },
//   {
//     step: 3,
//     title: "Ship",
//     summary: "Deploy, monitor, and iterate continuously.",
//     bullets: [
//       "Automate deploys with CI/CD so releases are boring and reversible.",
//       "Monitor quality, cost, and drift in production with alerts.",
//       "Iterate continuously — every release feeds the next learning loop.",
//     ],
//     icon: Rocket,
//   },
// ];

// export const process: ProcessStep[] = [
//   {
//     step: 1,
//     title: "Build",
//     summary: "Design with purpose. Engineer with clarity.",
//     bullets: [
//       "Understand the product, users, and business goals before writing code.",
//       "Plan clean architecture, scalable folder structure, and reusable components.",
//       "Choose the right technologies based on project requirements—not trends.",
//       "Build responsive, accessible, and SEO-friendly user experiences.",
//       "Write clean, maintainable code following SOLID, DRY, and KISS principles.",
//       "Develop features with performance, scalability, and long-term maintenance in mind.",
//       "Integrate APIs, databases, and AI services into cohesive, production-ready solutions.",
//     ],
//     icon: Hammer,
//   },
//   {
//     step: 2,
//     title: "Break",
//     summary: "Question everything before users do.",
//     bullets: [
//       "Test every critical user flow across devices and browsers.",
//       "Debug edge cases and resolve issues before deployment.",
//       "Validate API responses, loading states, and error handling.",
//       "Review performance, accessibility, and SEO opportunities.",
//       "Refactor code to improve readability, maintainability, and consistency.",
//       "Identify unnecessary complexity and simplify wherever possible.",
//       "Continuously review the product from both developer and user perspectives.",
//     ],
//     icon: Bug,
//   },
//   {
//     step: 3,
//     title: "Ship",
//     summary: "Deliver with confidence. Improve continuously.",
//     bullets: [
//       "Deploy reliable, production-ready applications.",
//       "Monitor performance and resolve issues proactively.",
//       "Optimize bundle size, loading speed, and Core Web Vitals.",
//       "Gather feedback and iterate with purpose.",
//       "Keep codebases clean, documented, and easy to extend.",
//       "Embrace continuous learning and evolving technologies.",
//       "Every release becomes the foundation for the next improvement.",
//     ],
//     icon: Rocket,
//   },
// ];

/** Engineering philosophy (Build → Break → Ship). */
export const process: ProcessStep[] = [
  {
    step: 1,
    title: "Build",
    summary: "Design with purpose. Engineer with clarity.",
    bullets: [
      "Understand users, business goals, and product requirements.",
      "Design scalable architecture, databases, and reusable components.",
      "Choose the right technologies, AI integrations, and development approach.",
      "Build accessible, responsive, SEO-friendly, and high-performance experiences.",
      "Write clean, maintainable code following SOLID, DRY, and KISS principles.",
    ],
    icon: Hammer,
  },
  {
    step: 2,
    title: "Break",
    summary: "Question everything before users do.",
    bullets: [
      "Test critical user journeys across devices and browsers.",
      "Debug edge cases, APIs, AI integrations, and unexpected behaviors.",
      "Review performance, accessibility, security, and technical SEO.",
      "Refactor code to improve readability, scalability, and maintainability.",
      "Validate every feature from the user, developer, and business perspective.",
    ],
    icon: Bug,
  },
  {
    step: 3,
    title: "Ship",
    summary: "Deliver with confidence. Improve relentlessly.",
    bullets: [
      "Deploy reliable, production-ready applications with confidence.",
      "Monitor performance, stability, and real-world user experience.",
      "Optimize Core Web Vitals, bundle size, and application efficiency.",
      "Gather feedback, measure outcomes, and iterate continuously.",
      "Document, maintain, and continuously improve every release.",
    ],
    icon: Rocket,
  },
];

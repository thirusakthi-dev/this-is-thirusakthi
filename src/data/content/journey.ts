import type { Experience, CareerBreak } from "./types";

/** Work history — consumed by the Journey section via `content.experience`. */
// export const experience: Experience[] = [
//   {
//     company: "Aether AI",
//     role: "Generative AI Developer",
//     period: "2023 — Present",
//     location: "Remote",
//     description:
//       "Lead generative-AI features across the product — RAG, agents, and LLM serving.",
//     highlights: [
//       "Designed and shipped a RAG platform serving thousands of users, with hybrid retrieval, re-ranking, and citation-grounded answers.",
//       "Built agentic workflows with LangChain/LangGraph that automated multi-step tasks, cutting manual effort on key workflows by ~60%.",
//       "Stood up evaluations, guardrails, and LLM observability (tracing, cost/latency dashboards), keeping answer quality stable across model upgrades.",
//     ],
//   },
//   {
//     company: "Northwind Analytics",
//     role: "Machine Learning Engineer",
//     period: "2021 — 2023",
//     location: "City, Country",
//     description:
//       "Built and served ML and early LLM features for a data analytics platform.",
//     highlights: [
//       "Productionized ML models behind FastAPI services with CI/CD, monitoring, and autoscaling on Kubernetes.",
//       "Prototyped the company's first LLM features — summarization and semantic search over user data.",
//       "Cut inference cost ~40% through batching, caching, and right-sizing models.",
//     ],
//   },
//   {
//     company: "Freelance / Contract",
//     role: "Full-Stack & AI Developer",
//     period: "2019 — 2021",
//     location: "Remote",
//     description:
//       "Delivered web apps and applied-ML features for startups and agencies.",
//     highlights: [
//       "Shipped 15+ projects end to end — from React/Next.js front-ends to Python APIs.",
//       "Integrated third-party AI APIs (vision, speech, NLP) into customer-facing products.",
//       "Built long-term client relationships leading to repeat work and referrals.",
//     ],
//   },
// ];

/** Paused-status badge shown in the Journey log via `content.careerBreak`. */
// export const careerBreak: CareerBreak = {
//   label: "status: focused study",
//   note: "deep-dived LLMs, RAG & MLOps",
// };

export const experience: Experience[] = [
  {
    company: "Glimmora International",
    role: "AI Full-Stack Developer",
    period: "Mar 2026 — Present",
    location: "Remote",
    description:
      "Building AI-powered web applications by combining modern frontend engineering, scalable backend services, and intelligent AI experiences.",
    highlights: [
      "Develop AI-powered applications using Next.js, React, Python, and FastAPI.",
      "Build AI chatbots, intelligent workflows, and seamless LLM integrations.",
      "Design responsive, accessible, and performance-driven user experiences.",
      "Integrate APIs, databases, and AI services into production-ready applications.",
      "Drive project architecture, optimization, and deployment best practices.",
    ],
  },

  {
    company: "Emayam Technologies Pvt Ltd",
    role: "Frontend Developer",
    period: "Sep 2025 — Feb 2026",
    location: "Chennai, India",
    description:
      "Developed modern, scalable frontend applications with a strong emphasis on usability, performance, and clean engineering.",
    highlights: [
      "Built responsive and user-centric interfaces using React and modern web technologies.",
      "Integrated APIs while managing efficient frontend data flow.",
      "Improved application performance through reusable components and optimization.",
      "Collaborated closely with designers and backend developers.",
      "Followed clean architecture and modern frontend development practices.",
    ],
  },

  {
    company: "Plater Labs",
    role: "React Developer Intern",
    period: "Jan 2024 — Mar 2024",
    location: "Remote",
    description:
      "Contributed to modern React applications by building scalable, reusable, and user-focused frontend experiences.",
    highlights: [
      "Developed responsive interfaces using React, JavaScript, and modern frontend practices.",
      "Integrated REST APIs and managed application state efficiently.",
      "Built reusable components to improve development speed and consistency.",
      "Worked closely with the team to deliver production-ready features.",
      "Focused on code quality, performance, and maintainability.",
    ],
  },

  {
    company: "Aura Global",
    role: "UI Developer Intern",
    period: "Sep 2023 — Dec 2023",
    location: "Remote",
    description:
      "Strengthened frontend fundamentals by building responsive and user-friendly web interfaces.",
    highlights: [
      "Converted UI designs into responsive web pages.",
      "Worked with HTML, CSS, JavaScript, and React.",
      "Applied modern UI/UX principles and frontend best practices.",
      "Collaborated with mentors and developers on real-world projects.",
      "Built a strong foundation in professional frontend development.",
    ],
  },

  {
    company: "RapidData Technologies",
    role: "Software Engineer",
    period: "Jul 2022 — Mar 2023",
    location: "Chennai, India",
    description:
      "Started my professional journey by developing modern web applications and strengthening core software engineering fundamentals.",
    highlights: [
      "Built responsive web applications using HTML, CSS, JavaScript, and Mendix.",
      "Created intuitive interfaces following UI/UX best practices.",
      "Troubleshot and resolved application issues to improve reliability.",
      "Collaborated with cross-functional teams throughout the development lifecycle.",
      "Built a strong foundation in software engineering and modern web development.",
    ],
  },
];

export const careerBreak: CareerBreak = {
  label: "Professional Growth",
  note: "Dedicated time to personal commitments while continuously learning, freelancing, exploring AI technologies, and building production-ready full-stack applications.",
};

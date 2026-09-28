import {
  siLangchain,
  siHuggingface,
  siGooglegemini,
  siPytorch,
  siTensorflow,
  siScikitlearn,
  siPython,
  siFastapi,
  siNodedotjs,
  siReact,
  siNextdotjs,
  siTypescript,
  siPostgresql,
  siQdrant,
  siRedis,
  siDocker,
  siKubernetes,
  siGooglecloud,
  siIrobot,
  siSparkar,
  siSupabase,
  siPrisma,
  siVsco,
  siPostman,
  siCanvas,
  siGithub,
  siVercel,
  siOpenaigym,
  siAib,
  siActix,
  siHtml5,
  siCss,
  siTailwindcss,
  siSass,
} from "simple-icons";
import type { Skill, SkillCategory } from "./types";

/** Canonical category order for the skills filter. */

const icon = (i: { path: string; hex: string }) => ({
  iconPath: i.path,
  color: `#${i.hex}`,
});

// export const skillCategoryOrder: SkillCategory[] = [
//   "GenAI",
//   "AI/ML",
//   "Backend",
//   "Frontend",
//   "Databases",
//   "Cloud & DevOps",
// ];

/** Skill nodes — consumed by the Skills section via `content.skills`. */
// export const skills: Skill[] = [
//   // GenAI — LLM frameworks, providers, and orchestration
//   {
//     name: "LangChain",
//     category: "GenAI",
//     level: 92,
//     years: 3,
//     description:
//       "Orchestrating LLM chains, tools, and RAG pipelines — the backbone of most of my retrieval and agentic workflows (with LangGraph for stateful agents).",
//     ...icon(siLangchain),
//   },
//   {
//     name: "Hugging Face",
//     category: "GenAI",
//     level: 85,
//     years: 3,
//     description:
//       "Transformers, datasets, embeddings, and inference endpoints for open-source models and fine-tuning.",
//     ...icon(siHuggingface),
//   },
//   {
//     name: "Google Gemini",
//     category: "GenAI",
//     level: 84,
//     years: 2,
//     description:
//       "Multimodal generation and long-context reasoning via the Gemini API — alongside OpenAI and Anthropic models.",
//     ...icon(siGooglegemini),
//   },
//   // AI/ML — modeling, fine-tuning, and data science
//   {
//     name: "PyTorch",
//     category: "AI/ML",
//     level: 82,
//     years: 4,
//     description:
//       "Building, fine-tuning, and serving deep-learning models, including LoRA/PEFT fine-tunes of open LLMs.",
//     ...icon(siPytorch),
//   },
//   {
//     name: "TensorFlow",
//     category: "AI/ML",
//     level: 72,
//     years: 3,
//     description:
//       "Production ML pipelines and model serving for classic and deep-learning workloads.",
//     ...icon(siTensorflow),
//   },
//   {
//     name: "scikit-learn",
//     category: "AI/ML",
//     level: 84,
//     years: 4,
//     description:
//       "Classical ML, feature engineering, and evaluation for baselines and tabular problems.",
//     ...icon(siScikitlearn),
//   },
//   // Backend — services and APIs
//   {
//     name: "Python",
//     category: "Backend",
//     level: 95,
//     years: 5,
//     description:
//       "Primary language — async services, data pipelines, and ML/LLM tooling.",
//     ...icon(siPython),
//   },
//   {
//     name: "FastAPI",
//     category: "Backend",
//     level: 92,
//     years: 4,
//     description:
//       "High-performance async APIs for model serving, streaming responses, and webhooks.",
//     ...icon(siFastapi),
//   },
//   {
//     name: "Node.js",
//     category: "Backend",
//     level: 80,
//     years: 5,
//     description:
//       "TypeScript services and edge functions where the JS ecosystem fits best.",
//     ...icon(siNodedotjs),
//   },
//   // Frontend — AI product interfaces
//   {
//     name: "React",
//     category: "Frontend",
//     level: 90,
//     years: 5,
//     description:
//       "Accessible, interactive UIs for AI products — streaming chat, dashboards, and internal tools.",
//     ...icon(siReact),
//   },
//   {
//     name: "Next.js",
//     category: "Frontend",
//     level: 90,
//     years: 4,
//     description:
//       "Full-stack React with server actions, route handlers, and edge streaming for LLM responses.",
//     ...icon(siNextdotjs),
//   },
//   {
//     name: "TypeScript",
//     category: "Frontend",
//     level: 90,
//     years: 5,
//     description: "End-to-end type safety across front-end and Node services.",
//     ...icon(siTypescript),
//   },
//   // Databases — relational, cache, and vector
//   {
//     name: "PostgreSQL",
//     category: "Databases",
//     level: 85,
//     years: 5,
//     description:
//       "Relational data plus pgvector for hybrid semantic search alongside structured queries.",
//     ...icon(siPostgresql),
//   },
//   {
//     name: "Qdrant",
//     category: "Databases",
//     level: 84,
//     years: 3,
//     description:
//       "Vector database for semantic retrieval, metadata filtering, and scalable RAG (also Pinecone, Chroma, Weaviate).",
//     ...icon(siQdrant),
//   },
//   {
//     name: "Redis",
//     category: "Databases",
//     level: 80,
//     years: 4,
//     description: "Caching, rate limiting, queues, and short-term agent memory.",
//     ...icon(siRedis),
//   },
//   // Cloud & DevOps — shipping and scaling
//   {
//     name: "Docker",
//     category: "Cloud & DevOps",
//     level: 88,
//     years: 4,
//     description:
//       "Containerizing models and services for reproducible builds and deploys.",
//     ...icon(siDocker),
//   },
//   {
//     name: "Kubernetes",
//     category: "Cloud & DevOps",
//     level: 72,
//     years: 3,
//     description: "Orchestrating GPU and inference workloads at scale.",
//     ...icon(siKubernetes),
//   },
//   {
//     name: "Google Cloud",
//     category: "Cloud & DevOps",
//     level: 78,
//     years: 3,
//     description:
//       "Vertex AI, Cloud Run, and GCS for training, serving, and storage (also AWS).",
//     ...icon(siGooglecloud),
//   },
// ];

export const skillCategoryOrder: SkillCategory[] = [
  "Frontend",
  "Backend",
  "AI & Integrations",
  "Databases",
  "Tools & Workflow",
  "Cloud & Deployment",
];

export const skills: Skill[] = [
  // Frontend
  {
    name: "HTML",
    category: "Frontend",
    level: 95,
    years: 5,
    description: "Core structure of web applications.",
    ...icon(siHtml5),
  },
  {
    name: "CSS",
    category: "Frontend",
    level: 95,
    years: 5,
    description: "Responsive design, layouts, and UI styling.",
    ...icon(siCss),
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    level: 90,
    years: 3,
    description: "Utility-first styling for modern UI development.",
    ...icon(siTailwindcss),
  },
  {
    name: "Sass",
    category: "Frontend",
    level: 85,
    years: 3,
    description: "Structured and scalable CSS architecture.",
    ...icon(siSass),
  },
  {
    name: "React",
    category: "Frontend",
    level: 92,
    years: 4,
    description: "Building responsive and interactive user interfaces.",
    ...icon(siReact),
  },
  {
    name: "Next.js",
    category: "Frontend",
    level: 90,
    years: 3,
    description: "Full-stack React framework for modern web applications.",
    ...icon(siNextdotjs),
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: 90,
    years: 4,
    description: "Type-safe development for scalable applications.",
    ...icon(siTypescript),
  },

  // Backend
  // {
  //   name: "Python",
  //   category: "Backend",
  //   level: 92,
  //   years: 3,
  //   description: "Backend logic, APIs, and automation.",
  //   ...icon(siPython),
  // },
  // {
  //   name: "FastAPI",
  //   category: "Backend",
  //   level: 88,
  //   years: 2,
  //   description: "Fast and modern REST API development.",
  //   ...icon(siFastapi),
  // },
  {
    name: "Node.js",
    category: "Backend",
    level: 80,
    years: 3,
    description: "JavaScript-based backend services.",
    ...icon(siNodedotjs),
  },
  {
    name: "AI APIs",
    category: "AI & Integrations",
    level: 85,
    years: 2,
    description: "Integrating AI models into real-world applications.",
    ...icon(siActix),
  },
  {
    name: "Prompt Engineering",
    category: "AI & Integrations",
    level: 88,
    years: 2,
    description: "Designing effective prompts for AI systems.",
    ...icon(siSparkar),
  },
  // {
  //   name: "AI App Integration",
  //   category: "AI & Integrations",
  //   level: 85,
  //   years: 2,
  //   description: "Building AI-powered features in web apps.",
  //   ...icon(siIrobot),
  // },

  // Databases
  // {
  //   name: "PostgreSQL",
  //   category: "Databases",
  //   level: 85,
  //   years: 3,
  //   description: "Relational database design and queries.",
  //   ...icon(siPostgresql),
  // },
  // {
  //   name: "Supabase",
  //   category: "Databases",
  //   level: 85,
  //   years: 2,
  //   description: "Backend-as-a-service platform.",
  //   ...icon(siSupabase),
  // },
  // {
  //   name: "Prisma",
  //   category: "Databases",
  //   level: 85,
  //   years: 2,
  //   description: "Type-safe ORM for database access.",
  //   ...icon(siPrisma),
  // },

  // Tools & Workflow
  {
    name: "VS Code",
    category: "Tools & Workflow",
    level: 95,
    years: 5,
    description: "Primary development environment.",
    ...icon(siVsco),
  },
  {
    name: "Postman",
    category: "Tools & Workflow",
    level: 90,
    years: 3,
    description: "API testing and debugging workflows.",
    ...icon(siPostman),
  },
  {
    name: "Canva",
    category: "Tools & Workflow",
    level: 80,
    years: 3,
    description: "Quick UI mockups and visual design creation.",
    ...icon(siCanvas),
  },
  {
    name: "Git & GitHub",
    category: "Tools & Workflow",
    level: 90,
    years: 2.5,
    description: "Version control and collaboration.",
    ...icon(siGithub),
  },

  // Cloud & Deployment
  {
    name: "Vercel",
    category: "Cloud & Deployment",
    level: 90,
    years: 2,
    description: "Deployment for modern web applications.",
    ...icon(siVercel),
  },
  // {
  //   name: "Docker",
  //   category: "Cloud & Deployment",
  //   level: 70,
  //   years: 0.5,
  //   description: "Basic containerization for apps.",
  //   ...icon(siDocker),
  // },
];

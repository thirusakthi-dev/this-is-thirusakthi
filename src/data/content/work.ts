import type { Project } from "./types";

/** Featured projects — consumed by the Work section via `content.projects`. */
// export const projects: Project[] = [
//   {
//     slug: "enterprise-rag-assistant",
//     title: "Enterprise RAG Assistant",
//     summary:
//       "A retrieval-augmented assistant that answers questions over private company knowledge.",
//     description:
//       "Built a production RAG platform over thousands of internal documents with hybrid (vector + keyword) retrieval, re-ranking, and streaming answers that cite their sources. Added evaluation harnesses and guardrails to keep responses grounded — measurably cutting hallucinations and deflecting support tickets.",
//     tags: ["LangChain", "OpenAI", "Qdrant", "FastAPI", "Next.js", "pgvector"],
//     image: "/projects/nebula.svg",
//     liveUrl: "https://nebula.example.com",
//     repoUrl: "https://github.com/yourusername/enterprise-rag-assistant",
//     year: 2025,
//     status: "live",
//   },
//   {
//     slug: "autonomous-research-agent",
//     title: "Autonomous Research Agent",
//     summary:
//       "A multi-step agent that researches, plans, and synthesizes cited reports using tools.",
//     description:
//       "Designed a multi-agent system with LangGraph that decomposes a goal, calls web search and internal tools, and self-checks its work before producing a cited report. Implemented retries, token/cost budgets, and human-in-the-loop approval to keep long-running runs reliable and safe.",
//     tags: ["LangGraph", "LangChain", "Anthropic", "Python", "Redis", "Tool use"],
//     image: "/projects/orbit.svg",
//     liveUrl: "https://orbit.example.com",
//     repoUrl: "https://github.com/yourusername/autonomous-research-agent",
//     year: 2025,
//     status: "live",
//   },
//   {
//     slug: "support-copilot",
//     title: "AI Support Copilot",
//     summary:
//       "A streaming copilot that drafts grounded, on-brand replies for support agents.",
//     description:
//       "Shipped a customer-support copilot that suggests grounded replies in real time. Fine-tuned an open model on historical tickets, served it with FastAPI + vLLM, and streamed tokens to a Next.js UI with citations and feedback capture — reducing average handle time for the team.",
//     tags: ["Hugging Face", "vLLM", "FastAPI", "Next.js", "PostgreSQL", "Fine-tuning"],
//     image: "/projects/lumen.svg",
//     liveUrl: "https://lumen.example.com",
//     repoUrl: "https://github.com/yourusername/support-copilot",
//     year: 2024,
//     status: "live",
//   },
//   {
//     slug: "document-intelligence-pipeline",
//     title: "Document Intelligence Pipeline",
//     summary:
//       "A multimodal pipeline that extracts structured data from messy documents.",
//     description:
//       "Built an ingestion pipeline that parses PDFs and scanned images, extracts structured fields with multimodal LLMs, validates against schemas, and writes to a vector + relational store. Containerized and deployed on Kubernetes with full tracing, retries, and cost monitoring.",
//     tags: ["Gemini", "Python", "Docker", "Kubernetes", "Qdrant", "Pydantic"],
//     image: "/projects/pulse.svg",
//     repoUrl: "https://github.com/yourusername/document-intelligence-pipeline",
//     year: 2024,
//     status: "archived",
//   },
// ];

export const projects: Project[] = [
  {
    slug: "ruffdraff",
    title: "RuffDraff",
    summary:
      "A premium creative agency website crafted with immersive visuals and modern web technologies.",
    description:
      "Designed and developed a production-ready agency portfolio featuring immersive 3D experiences powered by Three.js. Engineered with Next.js and React, emphasizing technical SEO, accessibility, responsive design, scalable architecture, and performance optimization to deliver a refined digital experience.",
    tags: [
      "Next.js",
      "React",
      "Three.js",
      "TypeScript",
      "Tailwind CSS",
      "Technical SEO",
    ],
    image: "/projects/ruffdraff.png",
    liveUrl: "https://www.ruffdraff.com",
    repoUrl: "",
    year: 2026,
    status: "live",
  },

  {
    slug: "antar",
    title: "Antar",
    summary:
      "An AI-powered mental wellness mobile application for meaningful conversations.",
    description:
      "Developed a cross-platform mobile application that combines intelligent AI conversations with a clean and intuitive user experience. Integrated Groq AI, Supabase Authentication, PostgreSQL, and modern mobile technologies to deliver personalized, secure, and scalable interactions focused on mental well-being.",
    tags: [
      "React Native",
      "TypeScript",
      "Groq AI",
      "Supabase",
      "PostgreSQL",
      "AI Integration",
    ],
    image: "/projects/antar.jpg",
    liveUrl: "",
    repoUrl: "",
    year: 2026,
    status: "live",
  },
  {
    slug: "recolor",
    title: "ReColor",
    summary:
      "A Chrome extension that transforms YouTube videos with real-time visual controls.",
    description:
      "Built a lightweight Chrome extension that enhances the YouTube viewing experience through real-time video adjustments, including brightness, contrast, saturation, hue, and color filters. Developed with React and Chrome Extension APIs, focusing on performance, intuitive interactions, and seamless integration.",
    tags: ["React", "JavaScript", "Chrome APIs", "Chrome Extension", "CSS"],
    image: "/projects/recolor.png",
    liveUrl: "",
    repoUrl: "",
    year: 2025,
    status: "live",
  },
];

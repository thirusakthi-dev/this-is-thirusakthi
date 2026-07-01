import {
  Database,
  Bot,
  MessageSquare,
  SlidersHorizontal,
  ShieldCheck,
  Images,
} from "lucide-react";
import type { Capability, Certification, Article } from "./types";

/* Scaffolded sections — data is ready but not yet wired into nav / a component.
   Still exposed via the `content` barrel (content.capabilities / .certifications
   / .writing). */

export const capabilities: Capability[] = [
  {
    icon: Database,
    title: "Retrieval-Augmented Generation",
    description:
      "Hybrid search, re-ranking, chunking strategies, and citation-grounded answers over private data.",
  },
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Agentic systems with LangChain/LangGraph: tool use, planning, multi-step reasoning, memory, and human-in-the-loop control.",
  },
  {
    icon: MessageSquare,
    title: "Prompt Engineering",
    description:
      "Structured prompting, few-shot and chain-of-thought patterns, typed output schemas, and systematic prompt evaluation.",
  },
  {
    icon: SlidersHorizontal,
    title: "Fine-tuning",
    description:
      "LoRA/PEFT and full fine-tunes of open models, with dataset curation and preference (RLHF-style) tuning.",
  },
  {
    icon: ShieldCheck,
    title: "Evaluation & Guardrails",
    description:
      "Offline/online evals, LLM-as-judge, regression suites, safety filters, and prompt-injection defenses.",
  },
  {
    icon: Images,
    title: "Multimodal AI",
    description:
      "Vision + text pipelines: document understanding, image analysis, and multimodal generation.",
  },
];

export const certifications: Certification[] = [
  {
    name: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI & AWS",
    year: "2024",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/EXAMPLE",
  },
  {
    name: "Machine Learning Specialization",
    issuer: "Stanford Online & DeepLearning.AI",
    year: "2023",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/EXAMPLE",
  },
  {
    name: "Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    year: "2024",
    credentialUrl: "https://www.credential.net/EXAMPLE",
  },
  {
    name: "LangChain for LLM Application Development",
    issuer: "DeepLearning.AI",
    year: "2024",
  },
];

export const writing: Article[] = [
  {
    title: "Building Production RAG: Lessons from the Trenches",
    outlet: "Personal Blog",
    year: "2025",
    url: "https://yourblog.example.com/production-rag",
    summary:
      "What actually moves the needle on retrieval quality, groundedness, and evaluation.",
  },
  {
    title: "Designing Reliable AI Agents with LangGraph",
    outlet: "Personal Blog",
    year: "2025",
    url: "https://yourblog.example.com/reliable-agents",
    summary:
      "Patterns for planning, tool use, budgets, and recovery in agentic systems.",
  },
  {
    title: "Cutting LLM Costs Without Cutting Quality",
    outlet: "Dev.to",
    year: "2024",
    url: "https://dev.to/yourusername/cutting-llm-costs",
    summary:
      "Caching, routing, batching, and right-sizing models in production.",
  },
];

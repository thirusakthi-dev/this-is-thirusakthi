import type { ReactNode } from "react";
import { content } from "@/data/content";
import { Card } from "@/components/ui/Card";
import { InfoChip } from "@/components/ui/InfoChip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

// Multi-color inline highlights, mapped by concept group so the palette reads
// intentional (not rainbow):
//   cyan   role + frontend    violet LLM products + backend
//   teal   AI core            amber  quality/rigor       pink outcomes
// const TERM_COLORS: Record<string, string> = {
//   "Generative AI Developer": "#5fd0ff",
//   "React / Next.js": "#5fd0ff",
//   "Next.js": "#5fd0ff",
//   "LLM-powered products": "#b18cff",
//   "Python / FastAPI": "#b18cff",
//   FastAPI: "#b18cff",
//   "retrieval-augmented generation": "#4fe0c0",
//   "autonomous agents": "#4fe0c0",
//   "LangChain / LangGraph": "#4fe0c0",
//   "prompt engineering": "#ffb26b",
//   evaluation: "#ffb26b",
//   guardrails: "#ffb26b",
//   quality: "#ffb26b",
//   observable: "#ff8bc4",
//   "cost-efficient": "#ff8bc4",
//   "real, measured": "#ff8bc4",
// };

// const PARAS = [
//   "I'm a Generative AI Developer focused on taking LLM-powered products from prototype to production. I design retrieval-augmented generation pipelines, build autonomous agents, and craft the prompt engineering, evaluation, and guardrails that make them dependable in the real world.",
//   "On the engineering side, I pair robust Python / FastAPI services with modern React / Next.js front-ends — turning promising demos into systems that are observable, cost-efficient, and genuinely ready to ship.",
// ];

// 4-point capability list. Marker colors cycle cyan → violet → teal → amber.
// const POINTS = [
//   {
//     label: "Build",
//     text: "production RAG systems & multi-agent workflows with LangChain / LangGraph.",
//   },
//   {
//     label: "Ship",
//     text: "typed FastAPI backends + Next.js UIs, deployed and monitored.",
//   },
//   {
//     label: "Evaluate",
//     text: "guardrails, evals & observability so quality is measurable, not guessed.",
//   },
//   {
//     label: "Optimize",
//     text: "latency & cost tuning — real, measured improvements.",
//   },
// ];
const MARKER_COLORS = ["#5fd0ff", "#b18cff", "#4fe0c0", "#ffb26b"];

// Compact GenAI stack chips shown at the bottom of the card.
// const CHIPS = [
//   "LLM",
//   "RAG",
//   "AI Agents",
//   "LangChain",
//   "LangGraph",
//   "FastAPI",
//   "Python",
//   "Next.js",
//   "React",
//   "MLOps",
//   "Prompt Eng",
//   "Evaluation",
//   "Observability",
// ];

// const TERM_COLORS: Record<string, string> = {
//   "thoughtful design": "#5fd0ff",
//   "purposeful engineering": "#5fd0ff",
//   "digital experiences": "#5fd0ff",

//   craftsmanship: "#b18cff",
//   "modern web applications": "#b18cff",
//   "intelligent AI": "#b18cff",

//   scalable: "#4fe0c0",
//   performance: "#4fe0c0",
//   "Software Architecture": "#4fe0c0",

//   innovation: "#ffb26b",
//   "continuous improvement": "#ffb26b",
//   quality: "#ffb26b",

//   simplicity: "#ff8bc4",
//   accessibility: "#ff8bc4",
//   "future-ready": "#ff8bc4",
// };

// const PARAS = [
//   "I create digital products where thoughtful design, purposeful engineering, and intelligent AI come together to deliver meaningful experiences. From transforming ambitious ideas into production-ready applications to refining every interaction, I focus on building software that is scalable, high-performing, accessible, and crafted with long-term quality in mind. My approach is driven by simplicity, innovation, and an unwavering commitment to creating products that people genuinely enjoy using.",
// ];

const TERM_COLORS: Record<string, string> = {
  curiosity: "#5fd0ff",
  creativity: "#5fd0ff",
  "meaningful work": "#5fd0ff",

  "thoughtful design": "#b18cff",
  "modern engineering": "#b18cff",
  "AI technologies": "#b18cff",

  "digital products": "#4fe0c0",
  "complex problems": "#4fe0c0",
  intuitive: "#4fe0c0",

  impactful: "#ffb26b",
  "stand the test of time": "#ffb26b",
  Vision: "#ffb26b",

  Craftsmanship: "#ff8bc4",
  Innovation: "#ff8bc4",
  "Product Thinking": "#ff8bc4",
};

const PARAS = [
  "I'm a developer driven by curiosity, creativity, and the pursuit of meaningful work. I enjoy transforming ideas into polished digital products by combining thoughtful design, modern engineering, and emerging AI technologies. Beyond writing code, I'm constantly exploring better ways to build, solve complex problems, and create experiences that are intuitive, impactful, and built to stand the test of time.",
];

// Core strengths
// const POINTS = [
//   {
//     label: "Vision",
//     text: "Transforming concepts into impactful digital products through strategic thinking and thoughtful execution.",
//   },
//   {
//     label: "Craftsmanship",
//     text: "Engineering elegant, maintainable, and scalable solutions with uncompromising attention to quality.",
//   },
//   {
//     label: "Experience",
//     text: "Designing seamless user journeys that balance aesthetics, accessibility, and performance.",
//   },
//   {
//     label: "Innovation",
//     text: "Harnessing modern technologies and AI to build products that remain relevant, adaptable, and future-ready.",
//   },
// ];

const POINTS = [
  {
    label: "Vision",
    text: "Seeing possibilities beyond requirements and transforming ideas into meaningful digital experiences.",
  },
  {
    label: "Craftsmanship",
    text: "Approaching every product with precision, attention to detail, and a relentless pursuit of excellence.",
  },
  {
    label: "Innovation",
    text: "Continuously exploring modern technologies and AI to create smarter, more valuable experiences.",
  },
];

const CHIPS = [
  "Product Thinking",
  "AI-Powered Solutions",
  "Frontend Excellence",
  "System Design",
  "Performance First",
  "Continuous Learning",
];

// Distinct per-card icon accents (cycled) so the side cards read as separate.
const ICON_COLORS = ["#38bdf8", "#a78bfa", "#34e0c0", "#fbbf24", "#fb7185"];

// Longest phrases first so e.g. "React / Next.js" wins over "Next.js".
const HL_TERMS = Object.keys(TERM_COLORS).sort((a, b) => b.length - a.length);
const HL_RE = new RegExp(
  `(${HL_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "g",
);

/** Wrap any mapped term in a span glowing in its concept color. */
function highlight(text: string): ReactNode[] {
  return text.split(HL_RE).map((part, i) => {
    const color = TERM_COLORS[part];
    return color ? (
      <span
        key={i}
        style={{ color, fontWeight: 600, textShadow: `0 0 10px ${color}66` }}
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    );
  });
}

export function About() {
  const { about, sections } = content;

  return (
    <SectionShell id="about" label="About">
      <SectionHeader
        command={sections.about.command}
        title={sections.about.title}
      />

      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
        {/* Intro: two bright paragraphs (key terms glow in the 5-color
              palette) → a 4-point capability list with glowing diamond markers
              → a skill-chip row. */}
        <Card variant="flat" className=" min-w-0 p-6 sm:p-8">
          <div className="flex h-full flex-col gap-6">
            <div className="flex flex-col gap-3">
              {PARAS.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[#c8d0dd] text-pretty"
                >
                  {highlight(para)}
                </p>
              ))}
            </div>

            <ul className="flex flex-col gap-2.5">
              {POINTS.map((pt, i) => (
                <li key={pt.label} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-1.75 block h-1.75 w-1.75 shrink-0 rotate-45"
                    style={{
                      background: MARKER_COLORS[i % MARKER_COLORS.length],
                      boxShadow: `0 0 8px ${MARKER_COLORS[i % MARKER_COLORS.length]}99`,
                    }}
                  />
                  <p className="text-sm leading-relaxed text-[#c8d0dd] text-pretty">
                    <span className="font-semibold text-[#e6ecf5]">
                      {pt.label}:
                    </span>{" "}
                    {highlight(pt.text)}
                  </p>
                </li>
              ))}
            </ul>

            <ul className="mt-auto flex flex-wrap gap-2.25">
              {CHIPS.map((chip) => (
                <li key={chip}>
                  <span className="about-chip inline-block">{chip}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Quick facts — the column stretches to the bio card's height (grid
              items-stretch); the chips grow equally (flex-1) to fill it, with no
              empty gap below. On mobile the column is auto-height, so flex-1 has
              no free space to distribute and the chips stack at natural size. */}
        <RevealGroup className="min-w-0 flex flex-col gap-3" stagger={0.06}>
          {about.map((item, i) => (
            <RevealItem key={item.label} className="flex-1">
              <InfoChip
                icon={item.icon}
                label={item.label}
                value={item.value}
                color={ICON_COLORS[i % ICON_COLORS.length]}
                className="h-full"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </SectionShell>
  );
}

export default About;

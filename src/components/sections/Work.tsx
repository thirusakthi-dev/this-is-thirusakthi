"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { content, type Project } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { EASE } from "@/config/motion";



export function Work() {
  const { projects } = content;
  const meta = content.sections.work;
  const reduce = useReducedMotion();

  // One modal at a time; opening a different card swaps the content.
  const [active, setActive] = useState<Project | null>(null);
  const open = useCallback((project: Project) => setActive(project), []);
  const close = useCallback(() => setActive(null), []);

  return (
    <SectionShell id="work" label="Work">
      <SectionHeader
        command={meta.command}
        title={meta.title}
        subline={meta.subline}
      />

      {/* Uniform grid — auto-rows-fr + h-full cards keep every card identical.
          Cards cascade in (fade + slide-up) once on scroll-into-view, staggered
          by index; a plain fade under reduced motion. */}
      <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            className="h-full"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: reduce ? 0 : i * 0.09,
              ease: EASE,
            }}
          >
            <ProjectCard project={project} onOpen={open} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal key={active.slug} project={active} onClose={close} />
        )}
      </AnimatePresence>
    </SectionShell>
  );
}

export default Work;

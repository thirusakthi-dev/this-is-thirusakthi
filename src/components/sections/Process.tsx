"use client";

import { Fragment } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

function Connector() {
  return (
    <div className="flex shrink-0 items-center justify-center self-center lg:w-12">
      {/* vertical on mobile */}
      <motion.span
        aria-hidden
        className="block h-6 w-px origin-top bg-border lg:hidden"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4 }}
      />
      {/* horizontal on desktop */}
      <motion.span
        aria-hidden
        className="hidden h-px w-full origin-left bg-border lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}

export function Process() {
  const { process } = content;
  const meta = content.sections.process;
  const motto = `${process.map((p) => p.title).join(". ")}.`;

  return (
    <SectionShell id="process" label="Process">
      <SectionHeader command={meta.command} title={meta.title} />

      {/* <p className="mt-4 text-center font-display text-2xl font-semibold text-text sm:text-3xl">
        {motto}
      </p> */}
      {meta.subline && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-text-muted text-pretty">
          {meta.subline}
        </p>
      )}

      <RevealGroup className="mt-8 flex flex-col items-stretch lg:flex-row">
            {process.map((step, i) => {
              const Icon = step.icon;
              return (
                <Fragment key={step.title}>
                  <RevealItem className="min-w-0 flex-1">
                    <Card
                      variant="flat"
                      hover
                      className="flex h-full flex-col gap-4 p-6"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-medium uppercase tracking-wider text-text-muted">
                            Step {String(step.step).padStart(2, "0")}
                          </div>
                          <h3 className="truncate font-display text-xl font-semibold text-text">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-sm text-text-muted text-pretty">
                        {step.summary}
                      </p>

                      <ul className="flex flex-col gap-2">
                        {step.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-2 text-sm text-text-muted"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                              aria-hidden
                            />
                            <span className="min-w-0 text-pretty">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </RevealItem>

                  {i < process.length - 1 && <Connector />}
                </Fragment>
              );
            })}
      </RevealGroup>
    </SectionShell>
  );
}

export default Process;

"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/config/home";

/** "How we work" — a vertical timeline whose line fills as you scroll. */
export function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section aria-labelledby="process-heading" className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our approach"
              title={
                <span id="process-heading">
                  From first idea to <span className="text-gradient">living product</span>
                </span>
              }
              description="A clear, collaborative process that keeps you close to the work and the product moving forward at every stage."
            />
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-white/10" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress, transformOrigin: "top" }}
            className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-gradient-to-b from-brand-300 to-brand"
          />
          {processSteps.map((step, index) => (
            <li key={step.index} className="relative pb-12 pl-14 last:pb-0 sm:pl-16">
              <Reveal delay={0.04} x={16} y={12}>
                <span className="absolute left-0 top-0 grid size-[2.3rem] place-items-center rounded-full border border-brand/60 bg-ink font-mono text-xs font-semibold text-brand-200 shadow-[0_0_0_6px_var(--color-ink)]">
                  {step.index}
                </span>
                <h3 className="type-h3">{step.title}</h3>
                <p className="type-body mt-3 max-w-lg">{step.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/60">
                  <span aria-hidden className="size-1.5 rounded-full bg-brand-300" />
                  {step.outcome}
                </p>
              </Reveal>
              {index === processSteps.length - 1 && null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

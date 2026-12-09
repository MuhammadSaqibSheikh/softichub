"use client";

import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles } from "@/config/about";
import { cn } from "@/lib/utils";

/** "What drives us" — on desktop the panels expand on hover/focus; on mobile they stack. */
export function PrinciplesSection() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="drives-heading" className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="What drives us"
          title={
            <span id="drives-heading">
              Four principles behind <span className="text-gradient">everything we build</span>
            </span>
          }
        />

        <Reveal delay={0.1} className="mt-14">
          <ul className="flex flex-col gap-3 lg:h-[26rem] lg:flex-row">
            {principles.map((principle, index) => {
              const isActive = active === index;
              return (
                <li
                  key={principle.title}
                  className={cn(
                    "transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-w-0",
                    isActive ? "lg:flex-[2.6]" : "lg:flex-1",
                  )}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    className={cn(
                      "relative flex size-full flex-col justify-between overflow-hidden rounded-3xl border p-7 text-left transition-colors duration-500 sm:p-8",
                      isActive ? "border-brand/50 bg-brand/[0.14]" : "border-white/10 bg-white/[0.025] hover:bg-white/[0.05]",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-sm tracking-widest transition-colors",
                        isActive ? "text-brand-200" : "text-white/35",
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="mt-10 block lg:mt-0">
                      <span className="type-h3 block">{principle.title}</span>
                      <span
                        className={cn(
                          "type-body mt-3 block max-w-sm overflow-hidden transition-all duration-500",
                          isActive ? "max-h-40 opacity-100 lg:delay-200" : "max-h-40 opacity-100 lg:max-h-0 lg:opacity-0",
                        )}
                      >
                        {principle.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

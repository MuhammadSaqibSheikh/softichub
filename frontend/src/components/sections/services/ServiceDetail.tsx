import { Check, Zap } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

interface ServiceDetailProps {
  service: Service;
  /** Flip the layout (visual left / text right) for alternating rhythm. */
  reversed?: boolean;
}

export function ServiceDetail({ service, reversed = false }: ServiceDetailProps) {
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="scroll-mt-28 border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={cn("min-w-0", reversed && "lg:order-2")}>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white shadow-[0_12px_30px_-10px_rgba(125,51,255,0.9)]">
                <ServiceIcon name={service.icon} className="size-6" />
              </span>
              <span className="font-mono text-sm tracking-widest text-white/35">{service.index}</span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id={`${service.slug}-title`} className="type-h2 mt-7 text-balance">
              {service.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg font-medium text-brand-200">{service.summary}</p>
            <p className="type-body mt-4 max-w-xl">{service.description}</p>
          </Reveal>

          <div className="mt-9 grid gap-8 sm:grid-cols-2">
            <Reveal delay={0.14}>
              <h3 className="type-eyebrow mb-4">Key capabilities</h3>
              <ul className="space-y-3">
                {service.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3 text-[0.94rem] text-white/75">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" strokeWidth={2.5} />
                    {capability}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="type-eyebrow mb-4">Business benefits</h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[0.94rem] text-white/75">
                    <Zap aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.26} className="mt-10">
            <Button href={`/contact?service=${service.slug}`} size="lg" className="w-full sm:w-auto">
              Discuss a {service.shortTitle} project
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className={cn("min-w-0", reversed && "lg:order-1")}>
          {service.visual && <ServiceVisual name={service.visual} />}
        </Reveal>
      </div>
    </article>
  );
}

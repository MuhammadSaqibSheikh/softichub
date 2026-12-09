import { ArrowUpRight, Lightbulb, Mail } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { inquirySteps, inquiryTips } from "@/config/contact";
import { siteConfig } from "@/config/site";

/** Sidebar: direct email + how a project inquiry works. */
export function ContactInfo() {
  return (
    <aside aria-label="Contact details and project inquiry guide" className="space-y-5">
      <Reveal delay={0.1}>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="group surface flex items-center gap-4 p-6 transition-all hover:border-brand/50 hover:bg-white/[0.05]"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <Mail aria-hidden className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs uppercase tracking-wider text-white/40">Prefer email?</span>
            <span className="block break-all font-semibold">{siteConfig.contact.email}</span>
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-5 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300"
          />
        </a>
      </Reveal>

      <Reveal delay={0.16}>
        <section className="surface p-6 sm:p-8" aria-labelledby="inquiry-heading">
          <h2 id="inquiry-heading" className="type-eyebrow mb-6">
            Project inquiry
          </h2>
          <ol className="space-y-6">
            {inquirySteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-brand/50 bg-brand/15 font-mono text-xs font-semibold text-brand-200">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="type-body mt-1 text-[0.92rem]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal delay={0.22}>
        <section className="rounded-[1.25rem] border border-brand/25 bg-brand/[0.08] p-6 sm:p-8" aria-labelledby="tips-heading">
          <h2 id="tips-heading" className="mb-4 flex items-center gap-2.5 text-sm font-semibold">
            <Lightbulb aria-hidden className="size-4 text-brand-300" />
            Helpful to mention
          </h2>
          <ul className="space-y-2.5 text-[0.92rem] text-white/70">
            {inquiryTips.map((tip) => (
              <li key={tip} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-brand-300" />
                {tip}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </aside>
  );
}

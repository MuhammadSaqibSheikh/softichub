import type { ReactNode } from "react";

import { Backdrop } from "@/components/ui/Backdrop";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CTASectionProps {
  title?: ReactNode;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/** Closing call-to-action, reused at the bottom of every page. */
export function CTASection({
  title = (
    <>
      Have an idea worth <span className="text-gradient">building?</span>
    </>
  ),
  description = "Tell us about your product, workflow or challenge. We'll help you turn it into something intelligent, scalable and ready for real users.",
  primary = { label: "Let's Talk", href: "/contact" },
  secondary = { label: "Explore Our Services", href: "/services" },
}: CTASectionProps) {
  return (
    <section aria-labelledby="cta-heading" className="section-y">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800/60 px-6 py-16 text-center sm:px-12 sm:py-24">
          <Backdrop variant="cta" />
          <div className="relative mx-auto max-w-3xl">
            <Reveal>
              <p className="type-eyebrow mb-6 flex items-center justify-center gap-3">
                <span aria-hidden className="h-px w-8 bg-brand" />
                Start a conversation
                <span aria-hidden className="h-px w-8 bg-brand" />
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="cta-heading" className="type-h1 text-balance">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="type-lead mx-auto mt-6 max-w-xl text-pretty">{description}</p>
            </Reveal>
            <Reveal delay={0.18} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={primary.href} size="lg" className="w-full sm:w-auto">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                {secondary.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

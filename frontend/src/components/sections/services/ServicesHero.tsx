import Link from "next/link";

import { Backdrop } from "@/components/ui/Backdrop";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TextReveal } from "@/components/ui/TextReveal";
import { services } from "@/config/services";

export function ServicesHero() {
  return (
    <section aria-labelledby="services-heading" className="relative isolate overflow-hidden pb-14 pt-36 sm:pt-44 lg:pb-20">
      <Backdrop variant="section" />
      <div className="container-x">
        <Reveal>
          <p className="type-eyebrow mb-7 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-brand" />
            Our services
          </p>
        </Reveal>
        <h1 id="services-heading" className="sr-only">
          Intelligent software, from first idea to everyday automation.
        </h1>
        <TextReveal
          as="div"
          text="Intelligent software, from first idea to everyday automation."
          highlight={["Intelligent software,"]}
          className="type-display max-w-5xl text-balance"
        />
        <Reveal delay={0.5}>
          <p className="type-lead mt-8 max-w-2xl text-pretty">
            Six focused services covering the full journey — building AI-powered products, automating
            work and engineering the software your business runs on.
          </p>
        </Reveal>

        <Reveal delay={0.65}>
          <nav aria-label="Jump to a service" className="mt-12">
            <ul className="flex flex-wrap gap-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`#${service.slug}`}
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white/75 transition-all hover:-translate-y-0.5 hover:border-brand/60 hover:bg-brand/15 hover:text-white"
                  >
                    <ServiceIcon name={service.icon} className="size-4 text-brand-300" />
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}

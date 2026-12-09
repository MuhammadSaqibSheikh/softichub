import { Button } from "@/components/ui/Button";
import { Backdrop } from "@/components/ui/Backdrop";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { HeroVisual } from "@/components/visuals/HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <Backdrop variant="hero" />

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-16">
        <div>
          <Reveal>
            <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs font-medium text-white/70">
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                AI · SaaS
              </span>
              Intelligent products & automation
            </p>
          </Reveal>

          <h1 id="hero-heading" className="sr-only">
            We Build Intelligent Products for a Smarter Future.
          </h1>
          <TextReveal
            as="div"
            text="We Build Intelligent Products for a Smarter Future."
            highlight={["Intelligent Products"]}
            className="type-display text-balance"
          />

          <Reveal delay={0.55}>
            <p className="type-lead mt-7 max-w-xl text-pretty">
              From AI-powered SaaS products to intelligent automation, we turn ambitious ideas into
              scalable digital solutions.
            </p>
          </Reveal>

          <Reveal delay={0.7} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/services" size="lg" className="w-full sm:w-auto">
              Explore Our Services
            </Button>
            <Button href="/contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              Let&apos;s Talk
            </Button>
          </Reveal>

          <Reveal delay={0.85}>
            <p className="mt-12 flex items-center gap-4 text-sm text-white/45">
              <span aria-hidden className="h-px w-10 bg-white/20" />
              Building Intelligent Products. Empowering Businesses.
            </p>
          </Reveal>
        </div>

        <div className="relative px-1 pb-10 pt-8 sm:px-6 lg:px-0 lg:pt-0">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

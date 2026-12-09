import { Backdrop } from "@/components/ui/Backdrop";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

export function AboutHero() {
  return (
    <section aria-labelledby="about-heading" className="relative isolate overflow-hidden pb-16 pt-36 sm:pt-44 lg:pb-24">
      <Backdrop variant="section" />
      <div className="container-x">
        <Reveal>
          <p className="type-eyebrow mb-7 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-brand" />
            About SofticHub
          </p>
        </Reveal>
        <h1 id="about-heading" className="sr-only">
          Technology that thinks ahead, built around how businesses actually work.
        </h1>
        <TextReveal
          as="div"
          text="Technology that thinks ahead, built around how businesses actually work."
          highlight={["thinks ahead,"]}
          className="type-display max-w-5xl text-balance"
        />
        <Reveal delay={0.5}>
          <p className="type-lead mt-8 max-w-2xl text-pretty">
            We&apos;re an AI and technology company that designs and builds intelligent SaaS products,
            automation systems and digital experiences — turning ambitious ideas into software that
            simplifies operations and helps businesses grow.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

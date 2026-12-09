import { Backdrop } from "@/components/ui/Backdrop";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

export function ContactHero() {
  return (
    <section aria-labelledby="contact-heading" className="relative isolate overflow-hidden pb-10 pt-36 sm:pt-44 lg:pb-16">
      <Backdrop variant="section" />
      <div className="container-x">
        <Reveal>
          <p className="type-eyebrow mb-7 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-brand" />
            Contact us
          </p>
        </Reveal>
        <h1 id="contact-heading" className="sr-only">
          Let&apos;s build something intelligent.
        </h1>
        <TextReveal
          as="div"
          text="Let's build something intelligent."
          highlight={["intelligent."]}
          className="type-display max-w-4xl text-balance"
        />
        <Reveal delay={0.4}>
          <p className="type-lead mt-8 max-w-2xl text-pretty">
            Have a product idea, a workflow to automate or a challenge to solve? Tell us about it. We
            read every message and reply by email to talk through the best way forward.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

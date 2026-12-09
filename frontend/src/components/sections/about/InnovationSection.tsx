import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InnovationLoop } from "@/components/visuals/InnovationLoop";
import { innovationSteps } from "@/config/about";

export function InnovationSection() {
  return (
    <section aria-labelledby="innovation-approach-heading" className="section-y relative">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className="order-2 lg:order-1">
          <InnovationLoop />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Our approach to innovation"
            title={
              <span id="innovation-approach-heading">
                Innovation is a loop, <span className="text-gradient">not a launch date</span>
              </span>
            }
            description="We treat every product as something that keeps learning. Small, evidence-led cycles turn good ideas into dependable software."
          />
          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {innovationSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06} className="grid grid-cols-[3rem_1fr] gap-3 py-5">
                  <span className="font-mono text-sm text-brand-300">0{index + 1}</span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="type-body mt-1 text-[0.95rem]">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductShowcase } from "@/components/visuals/ProductShowcase";

const points = [
  { title: "Embedded AI assistants", text: "Copilots that live inside your product and understand your users' context." },
  { title: "Self-running workflows", text: "Repetitive steps handled automatically, with people approving what matters." },
  { title: "Insight, not just data", text: "Dashboards that surface what changed and what to do about it." },
];

export function ProductInnovationSection() {
  return (
    <section aria-labelledby="innovation-heading" className="section-y relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Product innovation"
            title={
              <span id="innovation-heading">
                Where ideas become <span className="text-gradient">intelligent products</span>
              </span>
            }
            description="We design AI into the product experience itself — so intelligence feels natural to your customers, not like an add-on."
          />
          <ul className="mt-10 space-y-6">
            {points.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08}>
                <li className="flex gap-4">
                  <span aria-hidden className="mt-2 h-px w-6 shrink-0 bg-brand" />
                  <div>
                    <h3 className="text-base font-semibold">{point.title}</h3>
                    <p className="type-body mt-1.5 text-[0.95rem]">{point.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <ProductShowcase />
        </Reveal>
      </div>
    </section>
  );
}

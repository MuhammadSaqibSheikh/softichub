import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/config/home";

export function WhySection() {
  return (
    <section aria-labelledby="why-heading" className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Why SofticHub"
            title={
              <span id="why-heading">
                Technology partners who <span className="text-gradient">think like product builders</span>
              </span>
            }
            description="We combine engineering depth with product judgement, so what we deliver is not only working software — it's the right software."
          />
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {reasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal delay={index * 0.06}>
                <div className="group grid gap-3 py-8 transition-colors sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:py-10">
                  <span className="font-mono text-4xl font-semibold tracking-tighter text-white/15 transition-colors duration-300 group-hover:text-brand sm:text-5xl">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="type-h3 transition-transform duration-300 group-hover:translate-x-1.5">
                      {reason.title}
                    </h3>
                    <p className="type-body mt-3 max-w-xl">{reason.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

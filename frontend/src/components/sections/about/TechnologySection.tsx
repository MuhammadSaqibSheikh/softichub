import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { techGroups } from "@/config/about";

export function TechnologySection() {
  return (
    <section aria-labelledby="tech-heading" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technology & expertise"
          title={
            <span id="tech-heading">
              The craft behind <span className="text-gradient">the products</span>
            </span>
          }
          description="A modern, proven toolkit — chosen for reliability and longevity, not novelty."
        />

        <div className="mt-14 grid divide-y divide-white/10 border-y border-white/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {techGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08} className="py-10 lg:px-10 lg:first:pl-0 lg:last:pr-0">
              <h3 className="type-h3">{group.title}</h3>
              <p className="type-body mt-2 text-[0.95rem]">{group.description}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 transition-colors hover:border-brand/50 hover:bg-brand/15 hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

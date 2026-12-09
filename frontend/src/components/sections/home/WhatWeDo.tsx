import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { label: "We design", text: "Product strategy and experiences people understand at a glance." },
  { label: "We engineer", text: "Scalable software and AI systems built on clean foundations." },
  { label: "We automate", text: "Workflows that run themselves, so your team can focus on growth." },
];

export function WhatWeDo() {
  return (
    <section aria-labelledby="what-we-do-heading" className="section-y">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-3">
            <p className="type-eyebrow flex items-center gap-3 lg:sticky lg:top-28">
              <span aria-hidden className="h-px w-8 bg-brand" />
              What we do
            </p>
          </Reveal>

          <div className="lg:col-span-9">
            <Reveal>
              <h2 id="what-we-do-heading" className="type-h1 text-balance !font-semibold !leading-[1.14]">
                SofticHub is an AI and technology company. We turn ideas into{" "}
                <span className="text-white/40">intelligent SaaS products,</span>{" "}
                <span className="text-white/40">automation systems</span> and digital experiences that
                help businesses <span className="text-gradient">simplify operations and grow.</span>
              </h2>
            </Reveal>

            <dl className="mt-16 grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.label} delay={index * 0.08} className="py-8 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                  <dt className="mb-3 flex items-center gap-3 text-lg font-semibold">
                    <span className="font-mono text-xs text-brand-300">0{index + 1}</span>
                    {pillar.label}
                  </dt>
                  <dd className="type-body">{pillar.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

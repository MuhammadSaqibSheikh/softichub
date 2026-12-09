import { Eye, Target } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";

export function VisionMission() {
  return (
    <section aria-label="Vision and mission" className="section-y relative">
      <div className="container-x grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="relative h-full overflow-hidden rounded-[1.75rem] border border-brand/30 bg-gradient-to-br from-brand/30 via-brand/10 to-transparent p-8 sm:p-12">
            <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full bg-brand/30 blur-[90px]" />
            <Eye aria-hidden className="relative size-9 text-brand-200" strokeWidth={1.5} />
            <p className="type-eyebrow relative mt-10">Our vision</p>
            <h2 className="type-h2 relative mt-4 text-balance">
              To be the trusted partner for businesses building the next generation of intelligent
              software.
            </h2>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="surface relative h-full overflow-hidden p-8 sm:p-12">
            <Target aria-hidden className="size-9 text-brand-300" strokeWidth={1.5} />
            <p className="type-eyebrow mt-10">Our mission</p>
            <h2 className="type-h2 mt-4 text-balance">
              To turn ambitious ideas into scalable, AI-powered products that simplify operations and
              unlock growth.
            </h2>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

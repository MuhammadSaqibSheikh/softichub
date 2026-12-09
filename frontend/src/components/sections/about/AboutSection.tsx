import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackVisual } from "@/components/visuals/StackVisual";

export function AboutSection() {
  return (
    <section aria-labelledby="about-company-heading" className="section-y">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title={
              <span id="about-company-heading">
                A product-minded technology company, <span className="text-gradient">focused on AI</span>
              </span>
            }
          />
          <div className="mt-8 space-y-5">
            <Reveal delay={0.1}>
              <p className="type-body">
                SofticHub exists to help businesses use technology with confidence. We combine
                product strategy, thoughtful design and solid engineering to create SaaS products and
                intelligent systems that solve real problems.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="type-body">
                From AI agents that complete real work to automation that quietly removes friction, we
                build technology that earns its place in your business — simple to use, dependable at
                scale and ready to grow with you.
              </p>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1}>
          <StackVisual />
        </Reveal>
      </div>
    </section>
  );
}

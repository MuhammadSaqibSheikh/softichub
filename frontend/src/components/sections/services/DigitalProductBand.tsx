import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { digitalProductService } from "@/config/services";

/** Secondary offering shown as a compact band beneath the six main services. */
export function DigitalProductBand() {
  const service = digitalProductService;

  return (
    <section id={service.slug} aria-labelledby="digital-product-title" className="scroll-mt-28 pb-8">
      <div className="container-x">
        <Reveal>
          <div className="surface relative overflow-hidden p-8 sm:p-12">
            <div aria-hidden className="absolute -left-20 -top-24 size-72 rounded-full bg-brand/25 blur-[90px]" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="type-eyebrow mb-5 flex items-center gap-3">
                  <ServiceIcon name={service.icon} className="size-4" />
                  Also from SofticHub
                </p>
                <h2 id="digital-product-title" className="type-h2 text-balance">
                  {service.title}
                </h2>
                <p className="type-body mt-4 max-w-xl">{service.description}</p>
                <Button href={`/contact?service=${service.slug}`} className="mt-8 w-full sm:w-auto">
                  Discuss a digital product
                </Button>
              </div>
              <ul className="space-y-3">
                {service.capabilities.map((capability, index) => (
                  <li
                    key={capability}
                    className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 py-4"
                  >
                    <span className="font-mono text-xs text-brand-300">0{index + 1}</span>
                    <span className="text-[0.95rem] font-medium text-white/85">{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

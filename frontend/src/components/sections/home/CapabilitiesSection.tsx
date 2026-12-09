import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/config/home";
import { cn } from "@/lib/utils";

/** Small decorative illustration per tile (pure CSS — no assets). */
function TileArt({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div aria-hidden className="mt-8 flex items-center gap-2 font-mono text-[0.68rem] text-white/60 sm:gap-3">
          {["Prompt", "Guardrails", "Response"].map((label, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-3">
              <span
                className={cn(
                  "rounded-lg border px-3 py-2",
                  i === 1 ? "border-brand/50 bg-brand/20 text-brand-200" : "border-white/10 bg-white/[0.04]",
                )}
              >
                {label}
              </span>
              {i < 2 && <span className="h-px w-5 bg-gradient-to-r from-brand-300/80 to-brand-300/10 sm:w-10" />}
            </div>
          ))}
        </div>
      );
    case 1:
      return (
        <div aria-hidden className="mt-7 space-y-2">
          {[88, 100, 64].map((w, i) => (
            <div
              key={i}
              style={{ width: `${w}%` }}
              className={cn("h-2 rounded-full", i === 1 ? "bg-brand/70" : "bg-white/10")}
            />
          ))}
        </div>
      );
    case 2:
      return (
        <div aria-hidden className="mt-7 flex items-center">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-1 items-center last:flex-none">
              <span className="size-7 rounded-lg border border-brand/50 bg-brand/25" />
              {i < 2 && <span className="h-px flex-1 bg-gradient-to-r from-brand-300/70 to-white/10" />}
            </div>
          ))}
        </div>
      );
    case 3:
      return (
        <div aria-hidden className="relative mt-7 h-14">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ top: i * 9, left: i * 14, opacity: 1 - i * 0.22 }}
              className="absolute h-9 w-24 rounded-lg border border-brand/40 bg-brand/15"
            />
          ))}
        </div>
      );
    default:
      return (
        <div aria-hidden className="mt-7 flex flex-wrap gap-2 font-mono text-[0.66rem] text-white/60">
          {["REST", "Webhooks", "OAuth"].map((tag) => (
            <span key={tag} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
              {tag}
            </span>
          ))}
        </div>
      );
  }
}

const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function CapabilitiesSection() {
  return (
    <section aria-labelledby="capabilities-heading" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="AI & SaaS capabilities"
          title={
            <span id="capabilities-heading">
              The building blocks behind <span className="text-gradient">smarter products</span>
            </span>
          }
          description="Deep, practical experience across the layers that make an AI-powered SaaS product work — and keep working."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Reveal
                key={capability.title}
                delay={(index % 3) * 0.08}
                className={cn("md:col-span-1", SPANS[index], index === 0 && "md:col-span-2")}
              >
                <article className="group surface relative h-full overflow-hidden p-7 transition-all duration-500 hover:border-brand/40 hover:bg-white/[0.05] sm:p-8">
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 size-48 rounded-full bg-brand/0 blur-[70px] transition-all duration-500 group-hover:bg-brand/30"
                  />
                  <span className="relative grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-300 transition-colors group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="type-h3 relative mt-6">{capability.title}</h3>
                  <p className="type-body relative mt-3 max-w-xl text-[0.95rem]">{capability.description}</p>
                  <div className="relative">
                    <TileArt index={index} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

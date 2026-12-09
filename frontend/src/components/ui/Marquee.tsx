import { Sparkle } from "lucide-react";

interface MarqueeProps {
  items: string[];
}

/** Slow, pure-CSS ticker. Duplicated content makes the loop seamless. */
export function Marquee({ items }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span className="text-lg font-semibold tracking-tight text-white/55 sm:text-xl">{item}</span>
          <Sparkle aria-hidden className="size-3.5 text-brand" fill="currentColor" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mask-x-fade group relative overflow-hidden border-y border-white/[0.07] py-6">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

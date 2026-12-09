import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface WindowFrameProps {
  title?: string;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/** Dark "app window" chrome shared by every product visual on the site. */
export function WindowFrame({ title, badge, children, className, bodyClassName }: WindowFrameProps) {
  return (
    <div
      className={cn(
        "glass overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(125,51,255,0.08)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        {title && <span className="font-mono text-[0.68rem] tracking-wider text-white/45">{title}</span>}
        {badge && <div className="ml-auto">{badge}</div>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function LiveBadge({ label = "Active" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/15 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-brand-200">
      <span className="relative flex size-1.5">
        <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-brand-300" />
        <span className="relative inline-flex size-1.5 rounded-full bg-brand-300" />
      </span>
      {label}
    </span>
  );
}

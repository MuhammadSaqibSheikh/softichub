"use client";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Service } from "@/types";

import { ServiceIcon } from "./ServiceIcon";

interface ServiceCardProps {
  service: Service;
  active: boolean;
  onActivate: () => void;
}

/**
 * Interactive service row. Hover / focus / tap activates it so the preview panel
 * next to the list can reflect the selected service.
 */
export function ServiceCard({ service, active, onActivate }: ServiceCardProps) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      className={cn(
        "group relative flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-300 sm:gap-5 sm:px-5 sm:py-5",
        active
          ? "border-brand/50 bg-brand/[0.09] shadow-[0_0_0_1px_rgba(125,51,255,0.15),0_18px_50px_-24px_rgba(125,51,255,0.8)]"
          : "border-transparent hover:border-white/10 hover:bg-white/[0.03]",
      )}
    >
      <span className="font-mono text-xs tracking-widest text-white/35">{service.index}</span>
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-300",
          active
            ? "border-brand/50 bg-brand text-white"
            : "border-white/10 bg-white/[0.04] text-brand-300 group-hover:text-white",
        )}
      >
        <ServiceIcon name={service.icon} className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-[1.02rem] font-semibold tracking-tight transition-colors sm:text-lg",
            active ? "text-white" : "text-white/80",
          )}
        >
          {service.title}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden
        className={cn(
          "size-5 shrink-0 transition-all duration-300",
          active ? "translate-x-0 text-brand-300 opacity-100" : "-translate-x-1 text-white/30 opacity-0 group-hover:opacity-100",
        )}
      />
    </button>
  );
}

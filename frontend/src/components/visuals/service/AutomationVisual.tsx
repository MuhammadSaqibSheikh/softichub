"use client";

import { motion } from "framer-motion";
import { Check, FileText, GitMerge, Send, Sparkles, type LucideIcon } from "lucide-react";

import { LiveBadge, WindowFrame } from "../WindowFrame";

const STEPS: { icon: LucideIcon; label: string; sub: string }[] = [
  { icon: FileText, label: "Document arrives", sub: "Trigger" },
  { icon: Sparkles, label: "AI reads & classifies", sub: "Intelligence" },
  { icon: GitMerge, label: "Routed for approval", sub: "Human in the loop" },
  { icon: Send, label: "Systems updated", sub: "Action" },
];

const CYCLE = 6;

export function AutomationVisual() {
  return (
    <WindowFrame title="automation / invoice-flow" badge={<LiveBadge label="Running" />}>
      <ol className="relative space-y-3 p-4 sm:p-6">
        <span aria-hidden className="absolute bottom-10 left-[2.15rem] top-10 w-px bg-white/10 sm:left-[2.75rem]" />
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.label} className="relative flex items-center gap-4">
              <motion.span
                className="relative z-10 grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-800 text-brand-300"
                animate={{ backgroundColor: ["#1a1730", "#7d33ff", "#7d33ff", "#1a1730"], color: ["#b68aff", "#ffffff", "#ffffff", "#b68aff"] }}
                transition={{ duration: CYCLE, repeat: Infinity, delay: index * 0.9, times: [0, 0.12, 0.7, 1] }}
              >
                <Icon aria-hidden className="size-4" />
              </motion.span>
              <div className="flex flex-1 items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{step.label}</p>
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-white/40">{step.sub}</p>
                </div>
                <motion.span
                  className="grid size-5 place-items-center rounded-full bg-brand/80 text-white"
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.6] }}
                  transition={{ duration: CYCLE, repeat: Infinity, delay: index * 0.9 + 0.3, times: [0, 0.12, 0.7, 1] }}
                >
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </motion.span>
              </div>
            </li>
          );
        })}
      </ol>
    </WindowFrame>
  );
}

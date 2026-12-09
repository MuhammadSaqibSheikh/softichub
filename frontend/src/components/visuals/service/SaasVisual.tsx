"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { LiveBadge, WindowFrame } from "../WindowFrame";

const STAGES = [
  { label: "Concept", height: 34 },
  { label: "MVP", height: 58 },
  { label: "Launch", height: 78 },
  { label: "Scale", height: 100 },
];

export function SaasVisual() {
  return (
    <WindowFrame title="product.app / workspace" badge={<LiveBadge label="Live" />}>
      <div className="grid grid-cols-[3.2rem_1fr] sm:grid-cols-[4rem_1fr]">
        <div className="space-y-3 border-r border-white/[0.07] p-3">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`block h-8 rounded-lg ${i === 0 ? "bg-brand" : "bg-white/[0.07]"}`} />
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex h-36 items-end gap-3 sm:h-44">
            {STAGES.map((stage, index) => (
              <div key={stage.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <motion.div
                  data-reveal
                  initial={{ height: 0 }}
                  whileInView={{ height: `${stage.height}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + index * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full rounded-t-lg ${index === STAGES.length - 1 ? "bg-gradient-to-t from-brand to-brand-300" : "bg-white/12"}`}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-4 gap-3 text-center font-mono text-[0.62rem] uppercase tracking-wider text-white/40">
            {STAGES.map((stage) => (
              <span key={stage.label}>{stage.label}</span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-brand/30 bg-brand/10 px-3.5 py-3 text-xs text-white/75">
            <Sparkles aria-hidden className="size-4 shrink-0 text-brand-300" />
            AI assistant ready inside your product
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

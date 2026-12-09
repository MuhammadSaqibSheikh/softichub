"use client";

import { motion } from "framer-motion";

import { LiveBadge, WindowFrame } from "../WindowFrame";

const LANES = ["Requests", "Approvals", "Reports"];

export function ProcessVisual() {
  return (
    <WindowFrame title="operations / process-map" badge={<LiveBadge label="Automated" />}>
      <div className="space-y-3.5 p-4 sm:p-6">
        {LANES.map((lane, laneIndex) => (
          <div key={lane} className="flex items-center gap-3">
            <span className="w-[4.6rem] shrink-0 font-mono text-[0.6rem] uppercase tracking-wider text-white/40 sm:w-20">
              {lane}
            </span>
            <div className="relative h-9 flex-1 overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.03]">
              {[0, 1].map((token) => (
                <motion.span
                  key={token}
                  className="absolute top-1.5 h-6 w-9 rounded-md bg-brand shadow-[0_0_14px_rgba(125,51,255,0.7)]"
                  initial={{ left: "-12%" }}
                  animate={{ left: "108%" }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "linear", delay: laneIndex * 0.7 + token * 2.6 }}
                />
              ))}
              <span aria-hidden className="absolute inset-y-0 right-0 w-8 border-l border-dashed border-white/15 bg-brand/10" />
            </div>
          </div>
        ))}
        <p className="pt-1 text-center font-mono text-[0.62rem] uppercase tracking-wider text-white/35">
          Hand-offs happen on their own
        </p>
      </div>
    </WindowFrame>
  );
}

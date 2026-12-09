"use client";

import { motion } from "framer-motion";

import { innovationSteps } from "@/config/about";

const POSITIONS = [
  { left: "50%", top: "6%" },
  { left: "94%", top: "50%" },
  { left: "50%", top: "94%" },
  { left: "6%", top: "50%" },
];

/** Four-stage innovation cycle with a slowly orbiting highlight. */
export function InnovationLoop() {
  return (
    <div className="relative mx-auto aspect-square w-[80%] max-w-sm sm:w-full sm:max-w-md" aria-hidden>
      <div className="absolute inset-10 rounded-full bg-brand/15 blur-[70px]" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" fill="none">
        <circle cx="100" cy="100" r="88" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <circle cx="100" cy="100" r="88" stroke="#7d33ff" strokeWidth="1.5" strokeDasharray="4 8" className="animate-dash" />
        <circle cx="100" cy="100" r="58" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      </svg>

      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-[6%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300 shadow-[0_0_24px_6px_rgba(125,51,255,0.8)]" />
      </motion.div>

      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-brand-300">Continuous</p>
          <p className="mt-1 text-xl font-bold tracking-tight">Innovation</p>
        </div>
      </div>

      {innovationSteps.map((step, index) => (
        <span
          key={step.title}
          style={POSITIONS[index]}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-ink-800 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg sm:text-sm"
        >
          <span className="mr-2 font-mono text-[0.65rem] text-brand-300">0{index + 1}</span>
          {step.title}
        </span>
      ))}
    </div>
  );
}

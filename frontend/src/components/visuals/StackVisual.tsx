"use client";

import { motion } from "framer-motion";

const LAYERS = [
  { label: "Scale", note: "Cloud-ready, built to grow" },
  { label: "Intelligence", note: "AI woven into the product" },
  { label: "Product", note: "Experience people understand" },
  { label: "Idea", note: "Where every product starts" },
];

/** Isometric stack that rises into place — "from idea to scalable product". */
export function StackVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div aria-hidden className="absolute inset-8 rounded-full bg-brand/20 blur-[80px]" />
      <div className="absolute inset-0" style={{ perspective: "1400px" }}>
        <div
          className="relative size-full"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-38deg) scale(0.92)" }}
        >
          {LAYERS.map((layer, index) => (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, z: -60 }}
              whileInView={{ opacity: 1, z: (LAYERS.length - 1 - index) * 58 - 80 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (LAYERS.length - 1 - index) * 0.16, ease: [0.22, 1, 0.36, 1] }}
              data-reveal
              className="absolute inset-[12%] rounded-3xl border border-white/20 bg-gradient-to-br from-brand/55 via-brand/25 to-ink-700/60 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-sm"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="absolute bottom-3 left-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/80 sm:bottom-4 sm:left-5 sm:text-xs">
                {layer.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {LAYERS.map((layer) => (
          <li key={layer.label}>
            {layer.label}: {layer.note}
          </li>
        ))}
      </ul>
    </div>
  );
}

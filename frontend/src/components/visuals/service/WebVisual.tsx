"use client";

import { motion } from "framer-motion";

import { WindowFrame } from "../WindowFrame";

export function WebVisual() {
  return (
    <div className="relative">
      <WindowFrame title="app.yourcompany.com">
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="h-3 w-24 rounded-full bg-white/15" />
            <span className="h-7 w-20 rounded-full bg-brand" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                data-reveal
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3"
              >
                <span className="block size-6 rounded-md bg-brand/40" />
                <span className="mt-3 block h-2 w-3/4 rounded-full bg-white/20" />
                <span className="mt-2 block h-2 w-1/2 rounded-full bg-white/10" />
              </motion.div>
            ))}
          </div>
          <div className="mt-4 h-24 rounded-xl border border-white/[0.08] bg-gradient-to-br from-brand/20 to-transparent sm:h-28" />
        </div>
      </WindowFrame>

      <motion.div
        data-reveal
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="glass absolute -bottom-6 right-3 w-24 rounded-[1.4rem] p-2 shadow-2xl sm:right-6 sm:w-28"
      >
        <div className="rounded-[1rem] bg-ink-900 p-2.5">
          <span className="mx-auto block h-1 w-8 rounded-full bg-white/20" />
          <span className="mt-3 block h-8 rounded-lg bg-brand/50" />
          <span className="mt-2 block h-2 w-3/4 rounded-full bg-white/20" />
          <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-white/10" />
          <span className="mt-3 block h-6 rounded-lg bg-brand" />
        </div>
      </motion.div>
    </div>
  );
}

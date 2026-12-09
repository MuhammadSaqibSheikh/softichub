"use client";

import { motion } from "framer-motion";
import { Bot, Search, Ticket } from "lucide-react";

import { LiveBadge, WindowFrame } from "../WindowFrame";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { delay, duration: 0.5 },
});

export function AgentsVisual() {
  return (
    <WindowFrame title="agent / support-assistant" badge={<LiveBadge label="Online" />}>
      <div className="space-y-3.5 p-4 text-sm sm:p-6">
        <motion.div data-reveal {...fade(0.2)} className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-white">
          Where is my order and can I change the address?
        </motion.div>

        <motion.div data-reveal {...fade(0.7)} className="flex flex-wrap gap-2 font-mono text-[0.65rem]">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/65">
            <Search aria-hidden className="size-3 text-brand-300" /> search_orders()
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/65">
            <Ticket aria-hidden className="size-3 text-brand-300" /> update_address()
          </span>
        </motion.div>

        <motion.div
          data-reveal
          {...fade(1.2)}
          className="flex max-w-[90%] items-start gap-3 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-white/80"
        >
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
            <Bot aria-hidden className="size-3.5" />
          </span>
          I found your order and updated the delivery address. You&apos;ll get a confirmation email shortly.
        </motion.div>

        <motion.p data-reveal {...fade(1.6)} className="text-center font-mono text-[0.62rem] uppercase tracking-wider text-white/35">
          Answers grounded in your knowledge · Guardrails on
        </motion.p>
      </div>
    </WindowFrame>
  );
}

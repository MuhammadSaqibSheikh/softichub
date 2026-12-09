"use client";

import { motion } from "framer-motion";

import { WindowFrame } from "../WindowFrame";

const LINES: { indent: number; parts: [string, string][] }[] = [
  { indent: 0, parts: [["class ", "k"], ["Workflow", "f"], [":", "p"]] },
  { indent: 1, parts: [["def ", "k"], ["run", "f"], ["(self, request):", "p"]] },
  { indent: 2, parts: [["data = ", "p"], ["validate", "f"], ["(request)", "p"]] },
  { indent: 2, parts: [["result = ", "p"], ["decide", "f"], ["(data)", "p"]] },
  { indent: 2, parts: [["return ", "k"], ["respond", "f"], ["(result)", "p"]] },
];

const TONE: Record<string, string> = { k: "text-brand-300", f: "text-white", p: "text-white/50" };

export function SoftwareVisual() {
  return (
    <WindowFrame title="workflow.py" bodyClassName="grid sm:grid-cols-[1.25fr_1fr]">
      <pre className="overflow-hidden p-4 font-mono text-[0.7rem] leading-7 sm:p-5 sm:text-xs" aria-label="Example source code">
        {LINES.map((line, index) => (
          <motion.div
            key={index}
            data-reveal
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            className="flex gap-3"
          >
            <span className="w-3 select-none text-white/20">{index + 1}</span>
            <span style={{ paddingLeft: `${line.indent * 1.1}rem` }}>
              {line.parts.map(([text, tone], i) => (
                <span key={i} className={TONE[tone]}>
                  {text}
                </span>
              ))}
            </span>
          </motion.div>
        ))}
      </pre>

      <div aria-hidden className="hidden items-center justify-center border-l border-white/[0.07] p-5 sm:flex">
        <div className="grid grid-cols-2 gap-3 font-mono text-[0.6rem] uppercase tracking-wider text-white/60">
          {["API", "Core", "Data", "Auth"].map((module, i) => (
            <motion.span
              key={module}
              animate={{ borderColor: ["rgba(255,255,255,0.1)", "rgba(125,51,255,0.8)", "rgba(255,255,255,0.1)"] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
              className="grid h-14 w-20 place-items-center rounded-lg border bg-white/[0.04]"
            >
              {module}
            </motion.span>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

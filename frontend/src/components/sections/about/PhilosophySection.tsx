"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const STATEMENT =
  "Intelligence should feel effortless. The best technology disappears into the work — it removes friction, never control — and leaves people free to do what only people can.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

/** Word-by-word highlight that follows the scroll position. */
export function PhilosophySection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");

  return (
    <section aria-labelledby="philosophy-heading" className="section-y relative">
      <div className="container-x">
        <p id="philosophy-heading" className="type-eyebrow mb-8 flex items-center gap-3">
          <span aria-hidden className="h-px w-8 bg-brand" />
          Our philosophy
        </p>
        <p ref={ref} className="type-h1 max-w-5xl !font-semibold !leading-[1.16]" aria-label={STATEMENT}>
          {words.map((word, index) => {
            const start = index / words.length;
            const end = Math.min(1, start + 1.6 / words.length);
            return <Word key={`${word}-${index}`} word={word} range={[start, end]} progress={scrollYProgress} />;
          })}
        </p>
      </div>
    </section>
  );
}

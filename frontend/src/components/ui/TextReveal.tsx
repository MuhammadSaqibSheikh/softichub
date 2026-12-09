"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";

import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Words (or phrases) rendered with the brand gradient. */
  highlight?: string[];
  delay?: number;
  stagger?: number;
}

const normalize = (word: string) => word.replace(/[.,]/g, "");

/**
 * Headline reveal: every word slides up out of a clipped line.
 * Accessible: the full sentence stays readable to assistive tech via aria-label.
 */
export function TextReveal({
  text,
  as: Tag = "h1",
  className,
  highlight = [],
  delay = 0.1,
  stagger = 0.055,
}: TextRevealProps) {
  const highlighted = new Set<number>();
  const words = text.split(" ");

  for (const phrase of highlight) {
    const parts = phrase.split(" ");
    for (let i = 0; i <= words.length - parts.length; i++) {
      if (parts.every((part, j) => normalize(words[i + j]) === normalize(part))) {
        parts.forEach((_, j) => highlighted.add(i + j));
      }
    }
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden
          className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em] last:mr-0"
        >
          <motion.span
            data-reveal
            className={cn("inline-block", highlighted.has(index) && "text-gradient")}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.8, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

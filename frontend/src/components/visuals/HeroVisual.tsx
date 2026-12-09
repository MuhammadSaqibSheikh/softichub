"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Bot, Check, Inbox, LayoutDashboard, TrendingUp, Workflow, type LucideIcon } from "lucide-react";

import { LiveBadge, WindowFrame } from "./WindowFrame";

interface NodeProps {
  icon: LucideIcon;
  label: string;
  sub: string;
  className: string;
  pulse?: boolean;
  delay: number;
}

function FlowNode({ icon: Icon, label, sub, className, pulse, delay }: NodeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute flex items-center gap-2.5 rounded-xl border border-white/10 bg-ink-800/90 px-2.5 py-2 shadow-lg sm:px-3 ${className}`}
    >
      <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-white sm:size-9">
        {pulse && <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-lg bg-brand" />}
        <Icon aria-hidden className="relative size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[0.72rem] font-semibold text-white sm:text-xs">{label}</span>
        <span className="block text-[0.62rem] text-white/45 sm:text-[0.66rem]">{sub}</span>
      </span>
    </motion.div>
  );
}

const LOG = ["Request classified", "Reply drafted for review", "Records synced"];

export function HeroVisual() {
  const { scrollYProgress } = useScroll();
  const floatA = useTransform(scrollYProgress, [0, 0.4], [0, -50]);
  const floatB = useTransform(scrollYProgress, [0, 0.4], [0, 40]);

  return (
    <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
      <div aria-hidden className="absolute inset-6 rounded-full bg-brand/25 blur-[90px]" />

      <WindowFrame title="softichub / product-studio" badge={<LiveBadge />} className="relative">
        <div className="p-4 sm:p-5">
          {/* Workflow canvas */}
          <div className="bg-grid relative aspect-[520/300] overflow-hidden rounded-xl border border-white/[0.06] bg-ink-950/60 [background-size:28px_28px]">
            <svg viewBox="0 0 520 300" className="absolute inset-0 size-full" fill="none" aria-hidden>
              <defs>
                <linearGradient id="hero-line" x1="0" x2="1">
                  <stop offset="0" stopColor="#b68aff" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#7d33ff" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              {[
                "M118 150 C 170 150, 170 66, 222 66",
                "M118 150 C 170 150, 170 234, 222 234",
                "M318 66 C 370 66, 370 150, 420 150",
                "M318 234 C 370 234, 370 150, 420 150",
              ].map((d) => (
                <path
                  key={d}
                  d={d}
                  stroke="url(#hero-line)"
                  strokeWidth="1.6"
                  strokeDasharray="5 6"
                  className="animate-dash"
                />
              ))}
            </svg>
            <FlowNode icon={Inbox} label="New request" sub="Trigger" delay={0.5} className="left-[3%] top-[38%]" />
            <FlowNode icon={Bot} label="AI agent" sub="Understands & decides" delay={0.65} pulse className="left-[40%] top-[10%]" />
            <FlowNode icon={Workflow} label="Automation" sub="Updates your tools" delay={0.8} className="left-[40%] top-[67%]" />
            <FlowNode icon={LayoutDashboard} label="Dashboard" sub="Live visibility" delay={0.95} className="right-[2%] top-[38%]" />
          </div>

          {/* Activity log */}
          <ul className="mt-4 space-y-2 font-mono text-[0.7rem] text-white/55 sm:text-xs">
            {LOG.map((line, index) => (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.35, duration: 0.5 }}
                className="flex items-center gap-2.5"
              >
                <span className="grid size-4 place-items-center rounded-full bg-brand/25 text-brand-200">
                  <Check aria-hidden className="size-2.5" strokeWidth={3} />
                </span>
                {line}
              </motion.li>
            ))}
          </ul>
        </div>
      </WindowFrame>

      {/* Floating: agent message */}
      <motion.div
        style={{ y: floatA }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="absolute -right-2 -top-8 z-10 w-[15.5rem] sm:-right-8 sm:w-64"
      >
        <div className="animate-float glass rounded-2xl p-3.5 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-brand text-white">
              <Bot aria-hidden className="size-4" />
            </span>
            <div className="text-xs font-semibold">SofticHub Agent</div>
          </div>
          <p className="mt-2.5 text-[0.78rem] leading-relaxed text-white/70">
            I&apos;ve routed this request and drafted a reply for your team.
          </p>
          <div aria-hidden className="mt-2.5 flex gap-1">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="size-1.5 rounded-full bg-brand-300"
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: dot * 0.18 }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating: trend */}
      <motion.div
        style={{ y: floatB }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.7 }}
        className="absolute -bottom-9 -left-2 z-10 hidden w-56 sm:-left-8 sm:block"
      >
        <div className="animate-float-slow glass rounded-2xl p-3.5 shadow-2xl">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Workflow efficiency</span>
            <TrendingUp aria-hidden className="size-4 text-brand-300" />
          </div>
          <svg viewBox="0 0 200 60" className="mt-2 w-full" fill="none" aria-hidden>
            <defs>
              <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#7d33ff" stopOpacity="0.45" />
                <stop offset="1" stopColor="#7d33ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 50 C30 46 40 30 70 34 S115 12 140 18 S180 6 200 4 V60 H0Z" fill="url(#hero-area)" />
            <motion.path
              d="M0 50 C30 46 40 30 70 34 S115 12 140 18 S180 6 200 4"
              stroke="#b68aff"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.6, duration: 1.4, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

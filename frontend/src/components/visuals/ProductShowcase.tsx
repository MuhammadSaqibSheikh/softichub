"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Check, MessageSquare, Workflow, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { LiveBadge, WindowFrame } from "./WindowFrame";

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
}

const TABS: Tab[] = [
  { id: "copilot", label: "Copilot", icon: MessageSquare },
  { id: "automation", label: "Automation", icon: Workflow },
  { id: "insights", label: "Insights", icon: BarChart3 },
];

const ROTATE_MS = 6000;

function CopilotPanel() {
  const themes = ["Onboarding questions", "Integration requests", "Reporting improvements"];
  return (
    <div className="space-y-4 text-sm">
      <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-white">
        Summarise this week&apos;s customer feedback.
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-white/80">
        <p>Here are the main themes I found:</p>
        <ul className="mt-3 space-y-2">
          {themes.map((theme, index) => (
            <motion.li
              key={theme}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + index * 0.3 }}
              className="flex items-center gap-2.5"
            >
              <span className="size-1.5 rounded-full bg-brand-300" />
              {theme}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AutomationPanel() {
  const steps = ["Document received", "Data extracted", "Approval requested", "Records updated"];
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <motion.li
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.28 }}
          className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-sm text-white/85"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + index * 0.28, type: "spring", stiffness: 400, damping: 18 }}
            className="grid size-6 place-items-center rounded-full bg-brand text-white"
          >
            <Check aria-hidden className="size-3.5" strokeWidth={3} />
          </motion.span>
          {step}
          <span className="ml-auto font-mono text-[0.65rem] text-white/35">auto</span>
        </motion.li>
      ))}
    </ol>
  );
}

function InsightsPanel() {
  const bars = [38, 52, 44, 66, 58, 82, 74];
  return (
    <div>
      <div className="flex h-36 items-end gap-2.5 sm:h-40 sm:gap-3">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ delay: index * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "flex-1 rounded-t-md",
              index === bars.length - 2 ? "bg-gradient-to-t from-brand to-brand-300" : "bg-white/12",
            )}
          />
        ))}
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-brand/30 bg-brand/10 px-4 py-3.5 text-sm text-white/80">
        <BarChart3 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
        AI insight: requests are rising on one feature — worth reviewing this week.
      </div>
    </div>
  );
}

const PANELS: Record<string, () => React.JSX.Element> = {
  copilot: CopilotPanel,
  automation: AutomationPanel,
  insights: InsightsPanel,
};

/** Illustrative SaaS interface that cycles through three AI-powered modules. */
export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % TABS.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [active, paused]);

  const Panel = PANELS[TABS[active].id];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden className="absolute inset-4 rounded-full bg-brand/20 blur-[90px]" />
      <WindowFrame title="your-saas / intelligence" badge={<LiveBadge label="AI on" />} className="relative">
        <div className="flex gap-2 border-b border-white/[0.08] p-3" role="tablist" aria-label="Product modules">
          {TABS.map((tab, index) => {
            const Icon = tab.icon;
            const selected = index === active;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActive(index)}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm",
                  selected ? "text-white" : "text-white/50 hover:text-white/80",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="showcase-tab"
                    className="absolute inset-0 rounded-lg border border-brand/40 bg-brand/20"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon aria-hidden className="relative size-4" />
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative min-h-[17.5rem] p-5 sm:min-h-[19rem] sm:p-6" role="tabpanel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={TABS[active].id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Panel />
            </motion.div>
          </AnimatePresence>
        </div>

        <div aria-hidden className="h-0.5 bg-white/[0.06]">
          <motion.div
            key={`${active}-${paused}`}
            className="h-full bg-brand"
            initial={{ width: "0%" }}
            animate={{ width: paused ? "0%" : "100%" }}
            transition={{ duration: paused ? 0 : ROTATE_MS / 1000, ease: "linear" }}
          />
        </div>
      </WindowFrame>
      <p className="mt-4 text-center text-xs text-white/35">Illustrative interface concept — not real data.</p>
    </div>
  );
}

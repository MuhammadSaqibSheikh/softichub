import { BrainCircuit, Database, Network, Plug, Workflow } from "lucide-react";

import type { Capability, ProcessStep, Reason } from "@/types";

export const capabilities: Capability[] = [
  {
    title: "LLM & AI integration",
    description:
      "Embed language models directly into your product — with prompt design, guardrails, evaluation and cost control built in from the start.",
    icon: BrainCircuit,
  },
  {
    title: "Knowledge & retrieval",
    description: "Assistants that answer from your documents and data, with sources.",
    icon: Database,
  },
  {
    title: "Workflow orchestration",
    description: "Multi-step automations that read, decide and act across your tools.",
    icon: Workflow,
  },
  {
    title: "Multi-tenant SaaS architecture",
    description: "Secure account isolation, roles and subscriptions designed to scale.",
    icon: Network,
  },
  {
    title: "APIs & integrations",
    description: "Clean REST APIs and connections to the systems you already rely on.",
    icon: Plug,
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "We start with your goals, users and constraints — mapping the problem before proposing a solution.",
    outcome: "A shared understanding and a clear scope",
  },
  {
    index: "02",
    title: "Design",
    description:
      "Product strategy, user experience and system architecture take shape, with AI placed where it genuinely helps.",
    outcome: "Validated flows and a technical blueprint",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Iterative engineering in short cycles, so you see working software early and often.",
    outcome: "Production-quality, tested software",
  },
  {
    index: "04",
    title: "Launch",
    description:
      "Deployment, monitoring and hardening so the product goes live smoothly and stays dependable.",
    outcome: "A confident, observable release",
  },
  {
    index: "05",
    title: "Evolve",
    description:
      "We measure how the product is used, learn from it and keep improving what matters most.",
    outcome: "A product that keeps getting smarter",
  },
];

export const reasons: Reason[] = [
  {
    title: "Product thinking first",
    description:
      "We don't just write code. We question what should be built, for whom and why — so effort goes into things that matter.",
  },
  {
    title: "AI where it actually helps",
    description:
      "Intelligence is added to solve real problems, not to decorate a feature list. Every AI capability has a clear purpose.",
  },
  {
    title: "Built to scale from day one",
    description:
      "Clean architecture, sensible foundations and honest engineering keep your product ready for growth.",
  },
  {
    title: "Clear, collaborative delivery",
    description:
      "Transparent communication and regular progress you can see — no black boxes, no surprises.",
  },
];

export const marqueeItems = [
  "AI SaaS Products",
  "AI Automation",
  "AI Agents",
  "Custom Software",
  "Web Applications",
  "Process Automation",
  "Digital Products",
];

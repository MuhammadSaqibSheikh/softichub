import type { Principle, TechGroup } from "@/types";

export const principles: Principle[] = [
  {
    title: "Curiosity",
    description:
      "We ask why before we build. Understanding the real problem is where every good product begins.",
  },
  {
    title: "Craft",
    description:
      "Clean code, considered design and attention to detail — because quality shows in how a product feels to use.",
  },
  {
    title: "Clarity",
    description:
      "Plain language, honest scoping and transparent progress. You always know where things stand.",
  },
  {
    title: "Impact",
    description:
      "We measure success by what changes for your business and your customers, not by features shipped.",
  },
];

export const innovationSteps: Principle[] = [
  {
    title: "Explore",
    description: "Investigate the problem space and the opportunities AI genuinely unlocks for it.",
  },
  {
    title: "Prototype",
    description: "Turn ideas into something tangible quickly, so decisions are based on real experience.",
  },
  {
    title: "Validate",
    description: "Test with real users and real workflows, and let evidence guide the direction.",
  },
  {
    title: "Refine",
    description: "Harden, simplify and scale what works — then start the loop again.",
  },
];

export const techGroups: TechGroup[] = [
  {
    title: "AI & Intelligence",
    description: "Making products that understand, decide and assist.",
    items: [
      "LLM integration",
      "AI agents & tool use",
      "Retrieval & knowledge systems",
      "Prompt design & evaluation",
      "Workflow automation",
    ],
  },
  {
    title: "Product Engineering",
    description: "Modern, dependable foundations for web products.",
    items: ["Next.js & React", "TypeScript", "Python & Django", "REST APIs", "Responsive UI engineering"],
  },
  {
    title: "Platform & Delivery",
    description: "Everything that keeps a product reliable once it is live.",
    items: [
      "SQL databases",
      "Cloud-ready architecture",
      "Secure authentication",
      "Testing & CI practices",
      "Monitoring & observability",
    ],
  },
];

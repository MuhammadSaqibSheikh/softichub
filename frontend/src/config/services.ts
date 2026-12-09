import type { Service } from "@/types";

/**
 * Single source of truth for every service shown on the site
 * (home, services page, footer and the contact form dropdown).
 */
export const services: Service[] = [
  {
    slug: "ai-saas-product-development",
    index: "01",
    title: "AI SaaS Product Development",
    shortTitle: "AI SaaS Products",
    summary:
      "Building scalable and intelligent SaaS products from concept to deployment.",
    description:
      "We take a SaaS idea from first sketch to a live, subscription-ready product — shaping the strategy, designing the experience and engineering a multi-tenant platform with AI built into its core, not bolted on afterwards.",
    capabilities: [
      "Product strategy and MVP scoping",
      "Multi-tenant SaaS architecture",
      "AI features: copilots, smart search and insights",
      "Accounts, subscriptions and billing flows",
      "Cloud-ready deployment built to scale",
    ],
    benefits: [
      "Reach the market sooner with a focused first release",
      "Foundations that keep up as your user base grows",
      "AI that creates real value for your customers",
    ],
    icon: "layers",
    visual: "saas",
  },
  {
    slug: "ai-automation",
    index: "02",
    title: "AI Automation",
    shortTitle: "AI Automation",
    summary:
      "Automating repetitive business workflows through intelligent technologies.",
    description:
      "We find the repetitive, rules-heavy work that slows your team down and replace it with intelligent workflows that read, decide and act — keeping people in the loop wherever human judgement matters.",
    capabilities: [
      "Workflow discovery and mapping",
      "Document and data processing",
      "Intelligent routing and decision steps",
      "Integrations with the tools you already use",
      "Monitoring, alerts and human review",
    ],
    benefits: [
      "Free your team from manual, repetitive tasks",
      "Fewer errors and more consistent outcomes",
      "Faster turnaround on everyday operations",
    ],
    icon: "workflow",
    visual: "automation",
  },
  {
    slug: "ai-agents-solutions",
    index: "03",
    title: "AI Agents & Solutions",
    shortTitle: "AI Agents",
    summary:
      "Developing intelligent agents that help businesses automate tasks and improve workflows.",
    description:
      "We design agents that understand a goal, use the right tools and complete real work — from answering questions grounded in your knowledge to carrying out multi-step tasks across your systems, with guardrails you control.",
    capabilities: [
      "Task-focused agents with tool use",
      "Knowledge-grounded assistants (RAG)",
      "Conversational interfaces and copilots",
      "Guardrails, evaluation and safe fallbacks",
      "Connections to internal systems and APIs",
    ],
    benefits: [
      "Always-available assistance for teams and customers",
      "Answers grounded in your own knowledge",
      "Behaviour that is controlled and observable",
    ],
    icon: "bot",
    visual: "agents",
  },
  {
    slug: "custom-software-development",
    index: "04",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Creating tailored software solutions around specific business requirements.",
    description:
      "When off-the-shelf tools force you to work around them, we build software around you: carefully analysed, cleanly architected and documented so it stays easy to extend long after launch.",
    capabilities: [
      "Requirements analysis and solution design",
      "Bespoke internal tools and platforms",
      "API design and system integration",
      "Modernisation of ageing systems",
      "Testing, documentation and maintainability",
    ],
    benefits: [
      "Software that fits your process, not the other way round",
      "Full ownership and flexibility to evolve",
      "A codebase your team can confidently build on",
    ],
    icon: "code",
    visual: "software",
  },
  {
    slug: "web-application-development",
    index: "05",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    summary: "Building modern, responsive, and scalable web applications.",
    description:
      "From customer portals to full product front ends, we craft fast, accessible web applications with modern frameworks and a dependable back end — designed to feel effortless on every screen.",
    capabilities: [
      "Next.js and React front ends",
      "Python and Django back ends",
      "Responsive, accessible interfaces",
      "Performance and SEO optimisation",
      "Secure authentication and data handling",
    ],
    benefits: [
      "Fast, polished experiences on every device",
      "Reliable architecture that is ready to grow",
      "Usability that drives adoption",
    ],
    icon: "globe",
    visual: "web",
  },
  {
    slug: "business-process-automation",
    index: "06",
    title: "Business Process Automation",
    shortTitle: "Process Automation",
    summary:
      "Helping organizations improve operational efficiency through smart automation.",
    description:
      "We map how work really flows through your organisation, remove the friction and connect your systems so approvals, hand-offs and reporting happen on their own — with clear visibility at every step.",
    capabilities: [
      "Process audit and optimisation",
      "Approval and task workflows",
      "Reporting and notifications",
      "System-to-system data synchronisation",
      "Dashboards for operational visibility",
    ],
    benefits: [
      "Clearer, faster and more transparent operations",
      "Lower operational overhead",
      "Better visibility for decision-makers",
    ],
    icon: "cog",
    visual: "process",
  },
];

/** Shown on the home page and in forms alongside the six main services. */
export const digitalProductService: Service = {
  slug: "digital-product-development",
  index: "07",
  title: "Digital Product Development",
  shortTitle: "Digital Products",
  summary: "Turning ideas into well-designed, market-ready digital products.",
  description:
    "From first idea to a polished, usable product — we help you validate the concept, design the experience and deliver a release your users will understand at a glance.",
  capabilities: [
    "Product discovery and validation",
    "UX and UI design systems",
    "Prototyping and MVP delivery",
  ],
  benefits: [
    "Make confident product decisions early",
    "A consistent, professional user experience",
    "A clear path from idea to launch",
  ],
  icon: "sparkles",
};

export const allServices: Service[] = [...services, digitalProductService];

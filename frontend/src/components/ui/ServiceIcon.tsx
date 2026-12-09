import { Bot, CodeXml, Cog, Globe, Layers, Sparkles, Workflow, type LucideIcon } from "lucide-react";

import type { ServiceIconKey } from "@/types";

const ICONS: Record<ServiceIconKey, LucideIcon> = {
  layers: Layers,
  workflow: Workflow,
  bot: Bot,
  code: CodeXml,
  globe: Globe,
  cog: Cog,
  sparkles: Sparkles,
};

export function ServiceIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: ServiceIconKey;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[name];
  return <Icon aria-hidden className={className} strokeWidth={strokeWidth} />;
}

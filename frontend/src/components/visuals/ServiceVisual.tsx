import type { ServiceVisualKey } from "@/types";

import { AgentsVisual } from "./service/AgentsVisual";
import { AutomationVisual } from "./service/AutomationVisual";
import { ProcessVisual } from "./service/ProcessVisual";
import { SaasVisual } from "./service/SaasVisual";
import { SoftwareVisual } from "./service/SoftwareVisual";
import { WebVisual } from "./service/WebVisual";

const VISUALS: Record<ServiceVisualKey, () => React.JSX.Element> = {
  saas: SaasVisual,
  automation: AutomationVisual,
  agents: AgentsVisual,
  software: SoftwareVisual,
  web: WebVisual,
  process: ProcessVisual,
};

/** Picks the illustration that matches a service. */
export function ServiceVisual({ name }: { name: ServiceVisualKey }) {
  const Visual = VISUALS[name];
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-6 rounded-full bg-brand/20 blur-[80px]" />
      <div className="relative">
        <Visual />
      </div>
    </div>
  );
}

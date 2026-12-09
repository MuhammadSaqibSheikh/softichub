export type ServiceIconKey =
  | "layers"
  | "workflow"
  | "bot"
  | "code"
  | "globe"
  | "cog"
  | "sparkles";

export type ServiceVisualKey =
  | "saas"
  | "automation"
  | "agents"
  | "software"
  | "web"
  | "process";

export interface Service {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  benefits: string[];
  icon: ServiceIconKey;
  visual?: ServiceVisualKey;
}

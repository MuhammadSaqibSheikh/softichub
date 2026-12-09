import type { LucideIcon } from "lucide-react";

export interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  outcome: string;
}

export interface Reason {
  title: string;
  description: string;
}

export interface Principle {
  title: string;
  description: string;
}

export interface TechGroup {
  title: string;
  description: string;
  items: string[];
}

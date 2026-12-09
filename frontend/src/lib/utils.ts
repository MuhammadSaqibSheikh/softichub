import clsx, { type ClassValue } from "clsx";

/** Conditional class-name helper. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** True when the link points at another site. */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

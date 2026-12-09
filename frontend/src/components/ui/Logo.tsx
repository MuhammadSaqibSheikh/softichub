import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** Which official logo file to use: pick by the background it sits on. */
  variant?: "on-dark" | "on-light";
  /** Rendered width in px. Height follows the logo's original proportions. */
  width?: number;
  href?: string | null;
  priority?: boolean;
  className?: string;
}

const SOURCES = {
  "on-dark": "/logos/softichub-logo-on-dark.png",
  "on-light": "/logos/softichub-logo-on-light.png",
} as const;

// Intrinsic size of the exported logo files — never stretch away from this ratio.
const INTRINSIC = { width: 2400, height: 536 };

export function Logo({
  variant = "on-dark",
  width = 168,
  href = "/",
  priority = false,
  className,
}: LogoProps) {
  const image = (
    <Image
      src={SOURCES[variant]}
      alt="SofticHub — Building Smarter Futures"
      width={INTRINSIC.width}
      height={INTRINSIC.height}
      priority={priority}
      sizes={`${width}px`}
      style={{ width, height: "auto" }}
      className="block select-none"
    />
  );

  if (href === null) return <span className={className}>{image}</span>;

  return (
    <Link
      href={href}
      aria-label="SofticHub — home"
      className={cn("inline-block transition-opacity hover:opacity-90", className)}
    >
      {image}
    </Link>
  );
}

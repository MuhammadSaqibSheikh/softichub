import type { ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: ElementType;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <p className={cn("type-eyebrow mb-5 flex items-center gap-3", centered && "justify-center")}>
            <span aria-hidden className="h-px w-8 bg-brand" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <Tag className={cn("type-h2 text-balance", titleClassName)}>{title}</Tag>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className={cn("type-lead mt-6 max-w-2xl text-pretty", centered && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

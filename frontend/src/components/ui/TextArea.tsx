import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

import { controlClasses } from "./FormField";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  invalid?: boolean;
}

export function TextArea({ id, invalid = false, className, ...props }: TextAreaProps) {
  return (
    <textarea
      id={id}
      name={props.name ?? id}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={cn(controlClasses(invalid), "min-h-40 resize-y py-3.5 leading-relaxed", className)}
      {...props}
    />
  );
}

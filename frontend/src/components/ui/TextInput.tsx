import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

import { controlClasses } from "./FormField";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  invalid?: boolean;
}

export function TextInput({ id, invalid = false, className, ...props }: TextInputProps) {
  return (
    <input
      id={id}
      name={props.name ?? id}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={cn(controlClasses(invalid), "h-12", className)}
      {...props}
    />
  );
}

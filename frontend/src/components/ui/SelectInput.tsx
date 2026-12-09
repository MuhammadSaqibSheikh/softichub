import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types";

import { controlClasses } from "./FormField";

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  options: SelectOption[];
  placeholder: string;
  invalid?: boolean;
}

export function SelectInput({ id, options, placeholder, invalid = false, className, ...props }: SelectInputProps) {
  return (
    <div className="relative">
      <select
        id={id}
        name={props.name ?? id}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={cn(controlClasses(invalid), "h-12 appearance-none pr-11", !props.value && "text-white/30", className)}
        {...props}
      >
        <option value="" className="bg-ink-800 text-white/60">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-ink-800 text-white">
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/45" />
    </div>
  );
}

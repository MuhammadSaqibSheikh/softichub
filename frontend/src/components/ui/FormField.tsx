import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalLabel?: boolean;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Shared control styling so inputs, selects and textareas look identical. */
export const controlClasses = (hasError: boolean) =>
  cn(
    "w-full rounded-xl border bg-white/[0.04] px-4 text-[0.97rem] text-white placeholder:text-white/30 transition-all duration-200",
    "hover:border-white/25 focus:border-brand focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-brand/20",
    hasError ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/20" : "border-white/12",
  );

/** Label + control + error/hint wrapper. */
export function FormField({
  id,
  label,
  required,
  optionalLabel,
  error,
  hint,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-white/85">
          {label}
          {required && (
            <span aria-hidden className="ml-1 text-brand-300">
              *
            </span>
          )}
          {optionalLabel && <span className="ml-2 text-xs font-normal text-white/35">Optional</span>}
        </label>
        {hint && <span className="text-xs text-white/35">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-[0.82rem] text-red-300">
          <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

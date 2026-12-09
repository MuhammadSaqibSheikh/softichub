import { cn } from "@/lib/utils";

interface BackdropProps {
  variant?: "hero" | "section" | "cta";
  className?: string;
}

/**
 * Decorative background: a faded grid plus restrained purple lighting.
 * Purely visual (aria-hidden) and animated with cheap CSS transforms only.
 */
export function Backdrop({ variant = "section", className }: BackdropProps) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="bg-grid mask-radial absolute inset-0 opacity-80" />

      {variant === "hero" && (
        <>
          <div className="animate-float-slow absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-[140px]" />
          <div className="animate-float absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-brand-700/25 blur-[140px]" />
        </>
      )}
      {variant === "section" && (
        <div className="absolute left-1/2 -top-48 h-[26rem] w-[44rem] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
      )}
      {variant === "cta" && (
        <>
          <div className="absolute left-1/2 top-1/2 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[150px]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-300/60 to-transparent" />
        </>
      )}
    </div>
  );
}

/** Shown while the form (which reads the URL) hydrates. */
export function ContactFormSkeleton() {
  return (
    <div aria-hidden className="animate-pulse space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="h-[4.5rem] rounded-xl bg-white/[0.05]" />
        <div className="h-[4.5rem] rounded-xl bg-white/[0.05]" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="h-[4.5rem] rounded-xl bg-white/[0.05]" />
        <div className="h-[4.5rem] rounded-xl bg-white/[0.05]" />
      </div>
      <div className="h-[4.5rem] rounded-xl bg-white/[0.05]" />
      <div className="h-48 rounded-xl bg-white/[0.05]" />
      <div className="h-14 w-44 rounded-full bg-white/[0.07]" />
    </div>
  );
}

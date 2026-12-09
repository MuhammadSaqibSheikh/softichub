"use client";

import { Button } from "@/components/ui/Button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="type-eyebrow">Something went wrong</p>
        <h1 className="type-h1 mt-5">We hit an unexpected error.</h1>
        <p className="type-lead mx-auto mt-5 max-w-md">Please try again. If the problem continues, contact us and we&apos;ll sort it out.</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={reset} arrow={false}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";

import { Backdrop } from "@/components/ui/Backdrop";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80vh] place-items-center overflow-hidden px-6 pt-24 text-center">
      <Backdrop variant="section" />
      <div className="relative">
        <p className="type-eyebrow">Error 404</p>
        <h1 className="type-display mt-5">
          This page <span className="text-gradient">wandered off.</span>
        </h1>
        <p className="type-lead mx-auto mt-6 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}

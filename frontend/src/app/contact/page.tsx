import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormSkeleton } from "@/components/forms/ContactFormSkeleton";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell SofticHub about your AI, SaaS or automation project. Send a message and we'll reply by email to discuss your goals.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact SofticHub — Let's Build Something Intelligent",
    description: "Share your idea or challenge and start a conversation with the SofticHub team.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section aria-label="Contact form" className="pb-8 pt-6">
        <div className="container-x grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <Reveal>
            <div className="surface relative overflow-hidden p-6 sm:p-10">
              <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-brand/20 blur-[90px]" />
              <div className="relative">
                <h2 className="type-h3 mb-2">Send us a message</h2>
                <p className="type-body mb-8 text-[0.95rem]">
                  Fields marked <span className="text-brand-300">*</span> are required.
                </p>
                <Suspense fallback={<ContactFormSkeleton />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Reveal>
          <ContactInfo />
        </div>
      </section>

      <CTASection
        title={
          <>
            Prefer to start with a <span className="text-gradient">conversation?</span>
          </>
        }
        description="Email us directly and tell us a little about what you have in mind — we'll take it from there."
        primary={{ label: "Email SofticHub", href: `mailto:${siteConfig.contact.email}` }}
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}

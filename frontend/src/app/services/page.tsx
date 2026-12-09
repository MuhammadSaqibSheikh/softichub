import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { DigitalProductBand } from "@/components/sections/services/DigitalProductBand";
import { ServiceDetail } from "@/components/sections/services/ServiceDetail";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { services } from "@/config/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI SaaS product development, AI automation, AI agents, custom software, web applications and business process automation — SofticHub's services in detail.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "SofticHub Services — AI SaaS, Automation & Custom Software",
    description:
      "Six focused services covering AI-powered products, automation and the software your business runs on.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      {services.map((service, index) => (
        <ServiceDetail key={service.slug} service={service} reversed={index % 2 === 1} />
      ))}
      <DigitalProductBand />
      <CTASection
        title={
          <>
            Not sure which service <span className="text-gradient">fits?</span>
          </>
        }
        description="Describe what you're trying to achieve and we'll help you find the right approach — no pressure, no jargon."
        secondary={{ label: "Learn About Us", href: "/about" }}
      />
    </>
  );
}

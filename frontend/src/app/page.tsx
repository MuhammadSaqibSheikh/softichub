import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CapabilitiesSection } from "@/components/sections/home/CapabilitiesSection";
import { Hero } from "@/components/sections/home/Hero";
import { ProductInnovationSection } from "@/components/sections/home/ProductInnovationSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";
import { WhySection } from "@/components/sections/home/WhySection";
import { Marquee } from "@/components/ui/Marquee";
import { marqueeItems } from "@/config/home";

export const metadata: Metadata = {
  title: { absolute: "SofticHub — AI SaaS Product Development & Automation" },
  description:
    "SofticHub builds intelligent SaaS products, AI agents and automation systems. From ambitious idea to scalable digital solution.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SofticHub — AI SaaS Product Development & Automation",
    description:
      "We build intelligent products for a smarter future: AI SaaS, automation, AI agents and custom software.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={marqueeItems} />
      <WhatWeDo />
      <ServicesSection />
      <CapabilitiesSection />
      <ProcessSection />
      <WhySection />
      <ProductInnovationSection />
      <CTASection />
    </>
  );
}

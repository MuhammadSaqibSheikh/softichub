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
  title: {
    absolute: "SofticHub — AI SaaS Development & Automation",
  },
  description:
    "SofticHub builds AI-powered SaaS products, intelligent automation systems, AI agents and custom software solutions to help businesses grow.",
  keywords: [
    "SofticHub",
    "AI SaaS Development",
    "AI Automation",
    "AI Agents",
    "Software Development",
    "Web Development",
    "Mobile App Development",
    "Custom Software Solutions",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SofticHub — AI SaaS Development & Automation",
    description:
      "We build intelligent SaaS products, AI automation systems, AI agents and custom software for businesses.",
    url: "/",
    type: "website",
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

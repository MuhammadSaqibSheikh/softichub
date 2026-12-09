import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { InnovationSection } from "@/components/sections/about/InnovationSection";
import { PhilosophySection } from "@/components/sections/about/PhilosophySection";
import { PrinciplesSection } from "@/components/sections/about/PrinciplesSection";
import { TechnologySection } from "@/components/sections/about/TechnologySection";
import { VisionMission } from "@/components/sections/about/VisionMission";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SofticHub — an AI and technology company building intelligent SaaS products and automation. Our vision, mission, principles and approach to innovation.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About SofticHub — Technology That Thinks Ahead",
    description:
      "An AI and technology company turning ambitious ideas into scalable, intelligent software.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutSection />
      <VisionMission />
      <PrinciplesSection />
      <PhilosophySection />
      <InnovationSection />
      <TechnologySection />
      <CTASection
        title={
          <>
            Let&apos;s build something <span className="text-gradient">intelligent</span> together
          </>
        }
        description="Whether you have a clear roadmap or just a promising idea, we'd love to hear what you're working on."
        secondary={{ label: "See What We Do", href: "/services" }}
      />
    </>
  );
}

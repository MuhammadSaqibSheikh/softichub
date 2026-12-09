"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { allServices } from "@/config/services";

export function ServicesSection() {
  const [activeSlug, setActiveSlug] = useState(allServices[0].slug);
  const active = allServices.find((service) => service.slug === activeSlug) ?? allServices[0];
  const href = active.slug === "digital-product-development" ? "/services" : `/services#${active.slug}`;

  return (
    <section aria-labelledby="core-services-heading" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Core services"
          title={
            <span id="core-services-heading">
              Everything you need to build <span className="text-gradient">intelligent software</span>
            </span>
          }
          description="Seven focused capabilities — from the first product idea to automation that runs your operations."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <Reveal>
            <ul className="space-y-1.5">
              {allServices.map((service) => (
                <li key={service.slug}>
                  <ServiceCard
                    service={service}
                    active={service.slug === activeSlug}
                    onActivate={() => setActiveSlug(service.slug)}
                  />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <div className="surface relative overflow-hidden p-7 sm:p-10">
              <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-brand/25 blur-[90px]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="relative"
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-[0_12px_30px_-10px_rgba(125,51,255,0.9)]">
                      <ServiceIcon name={active.icon} className="size-7" />
                    </span>
                    <span className="font-mono text-sm tracking-widest text-white/30">{active.index}</span>
                  </div>
                  <h3 className="type-h3 mt-8">{active.title}</h3>
                  <p className="type-body mt-4">{active.description}</p>
                  <ul className="mt-7 space-y-3">
                    {active.capabilities.slice(0, 4).map((capability) => (
                      <li key={capability} className="flex items-start gap-3 text-[0.95rem] text-white/75">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" strokeWidth={2.5} />
                        {capability}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href}
                    className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-brand-200 transition-colors hover:text-white"
                  >
                    Explore this service
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { services } from "@/config/services";
import { navLinks, siteConfig } from "@/config/site";

import { CopyrightYear } from "./CopyrightYear";

const linkClass = "text-[0.95rem] text-white/55 transition-colors hover:text-white";

export function Footer() {
  const { contact, socials } = siteConfig;

  return (
    <footer className="relative border-t border-white/[0.08] bg-ink-950">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />

      <div className="container-x grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <Logo width={190} />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/55">
            SofticHub is an AI and technology company building intelligent SaaS products, AI agents
            and automation systems that help businesses simplify operations and grow.
          </p>
          <ul className="mt-7 flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-full border border-white/10 text-white/60 transition-all hover:-translate-y-0.5 hover:border-brand/60 hover:bg-brand/15 hover:text-white"
                >
                  <SocialIcon name={social.icon} className="size-[1.05rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links" className="md:col-span-4 lg:col-span-2">
          <h2 className="type-eyebrow mb-5">Quick links</h2>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-8 lg:col-span-3">
          <h2 className="type-eyebrow mb-5">Services</h2>
          <ul className="space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-12 lg:col-span-3">
          <h2 className="type-eyebrow mb-5">Contact</h2>
          <ul className="space-y-3 text-[0.95rem] text-white/55">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-start gap-2.5 transition-colors hover:text-white">
                <Mail aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
                <span className="break-all">{contact.email}</span>
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5">
              <Phone aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
              {contact.phone}
            </li>
            <li className="inline-flex items-start gap-2.5">
              <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
              {contact.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> SofticHub. All rights reserved.
          </p>
          <p>{siteConfig.brandMessage}</p>
        </div>
      </div>
    </footer>
  );
}

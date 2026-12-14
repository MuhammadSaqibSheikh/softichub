import type { NavLink, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "SofticHub",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Building Intelligent Products. Empowering Businesses.",
  brandMessage: "Building Intelligent Products. Empowering Businesses.",
  description:
    "SofticHub is an AI and technology company building intelligent SaaS products, AI agents, business automation systems and modern digital experiences.",
  // Placeholders — replace with your real details (see README → "Customising content").
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@softichub.com",
    phone: "+92-308-3940742",
    location: "Site Area Kotri, Hyderabad, Pakistan",
  },
  // Placeholders — point these at your real profiles.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
    { label: "X (Twitter)", href: "https://x.com", icon: "x" },
    { label: "GitHub", href: "https://github.com", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  ],
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

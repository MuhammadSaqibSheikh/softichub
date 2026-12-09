export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "x" | "github" | "instagram";
}

export interface SiteConfig {
  name: string;
  url: string;
  tagline: string;
  brandMessage: string;
  description: string;
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  socials: SocialLink[];
}

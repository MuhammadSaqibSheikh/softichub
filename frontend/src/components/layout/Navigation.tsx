"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation with a sliding active indicator. */
export function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
        {navLinks.map((link) => {
          const active = isActivePath(pathname, link.href);
          return (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative z-10 block rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
                  active ? "text-white" : "text-white/60 hover:text-white",
                )}
              >
                {link.label}
              </Link>
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-brand/90 shadow-[0_6px_24px_-8px_rgba(125,51,255,0.9)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

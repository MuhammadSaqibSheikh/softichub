"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import { navLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { isActivePath } from "./Navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  // Lock page scroll while the menu is open and close it with Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-8 pt-28 backdrop-blur-2xl lg:hidden"
          initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
          exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
          <nav aria-label="Mobile navigation" className="relative">
            <ul className="flex flex-col">
              {navLinks.map((link, index) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-white/[0.08]"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between py-5 text-3xl font-bold tracking-tight"
                    >
                      <span className={cn(active ? "text-gradient" : "text-white")}>{link.label}</span>
                      <ArrowUpRight aria-hidden className={cn("size-6", active ? "text-brand-300" : "text-white/30")} />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="relative mt-auto space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <Button href="/contact" size="lg" className="w-full" onClick={onClose}>
              Let&apos;s Talk
            </Button>
            <p className="text-center text-sm text-white/45">{siteConfig.tagline}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

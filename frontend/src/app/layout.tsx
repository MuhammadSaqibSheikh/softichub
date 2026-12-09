import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/config/site";

import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "SofticHub — AI & SaaS Product Development",
    template: "%s | SofticHub",
  },
  description: siteConfig.description,
  applicationName: "SofticHub",
  keywords: [
    "AI SaaS development",
    "AI automation",
    "AI agents",
    "custom software development",
    "web application development",
    "business process automation",
  ],
  openGraph: {
    type: "website",
    siteName: "SofticHub",
    title: "SofticHub — AI & SaaS Product Development",
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "SofticHub — Building Smarter Futures" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SofticHub — AI & SaaS Product Development",
    description: siteConfig.description,
    images: ["/images/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#141223",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body>
        <noscript>
          {/* Without JS, reveal-on-scroll content must still be visible. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-brand px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

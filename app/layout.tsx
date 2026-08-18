/**
 * app/layout.tsx — Root layout
 *
 * Responsibilities:
 * - Load Big Shoulders Display + Public Sans via next/font/google
 * - Apply fonts as CSS variables on <html>
 * - Set base metadata (SEO title, description, OG — noindex for demo)
 * - Render skip-to-main-content link before the nav
 * - <html lang="en"> always present
 */

import type { Metadata } from "next";
import { Big_Shoulders, Public_Sans, Geist } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// ─── Fonts ────────────────────────────────────────────────────────────────────
//
// Big Shoulders — display/headline type (the standard Big Shoulders family,
// which IS the display-weight variant; "Big Shoulders Display" on Google Fonts
// maps to the `Big_Shoulders` export in next/font/google).
// Weights 600 (section headlines) and 700 (hero H1).
// Condensed, athletic — chosen to NOT read as a generic template.
// Per DESIGN_SYSTEM.md §4: "NOT Bebas Neue / Montserrat (generic template tells)."
//
const bigShouldersDisplay = Big_Shoulders({
  variable: "--font-big-shoulders-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  // Next.js cannot generate a CLS fallback for Big Shoulders (no override metrics).
  // Disable to suppress the "Failed to find font override values" warning.
  adjustFontFallback: false,
});

// Public Sans — body, captions, button labels.
// Weights 400 (body), 500 (small/caption), 600 (button label).
// Clean grotesk with more character than Inter (which reads as "default SaaS").
// Per DESIGN_SYSTEM.md §4: "NOT Inter/Poppins (generic SaaS tell)."
//
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// ─── Metadata ─────────────────────────────────────────────────────────────────
//
// robots: noindex for demo deployment — do not index this demo URL accidentally.
// OG image: set to null until hero photography is available (see CONTENT.md §6).
// Update siteMetadata in lib/content.ts when real ogImagePath is confirmed.
//
export const metadata: Metadata = {
  title: "Metroplex Sporting Complex | Indoor Sports Venue in Dhaka",
  description:
    "Football turf, badminton courts, cricket nets, swimming training, and gym — all under one roof in Dhaka.",
  // Demo deployment: do NOT index. Remove noindex when the real site goes live.
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Metroplex Sporting Complex",
    description:
      "Football turf, badminton courts, cricket nets, swimming training, and gym — all under one roof in Dhaka.",
    type: "website",
    locale: "en_BD",
    // OG image: [ASSET NEEDED] — add once hero photography is obtained.
    // images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

// ─── Layout ───────────────────────────────────────────────────────────────────

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      className={cn(bigShouldersDisplay.variable, publicSans.variable, "font-sans", geist.variable)}
    >
      <body>
        {/*
         * Skip-to-main-content link — visually hidden, becomes visible on keyboard focus.
         * Must be the first focusable element on the page.
         * Styled via .skip-link in globals.css.
         */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Nav />

        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}

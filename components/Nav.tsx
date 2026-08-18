"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteMetadata, buildWhatsAppUrl } from "@/lib/content";
import { MobileNavSheet } from "@/components/MobileNavSheet";

export function Nav() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const whatsappUrl = buildWhatsAppUrl() || "#contact";

  React.useEffect(() => {
    // Note: The sentinel will be a 1px div placed at the bottom of the hero section.
    // When the top of the viewport passes the sentinel, it intersects with rootMargin.
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) return;

    // Trigger when sentinel is completely out of view at the top of the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(entry.boundingClientRect.top <= 0);
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0, // trigger as soon as any part is visible/hidden
      }
    );

    observer.observe(sentinel);

    // Fallback onScroll listener in case sentinel is missed or we reload scrolled down
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsScrolled(true);
      } else if (sentinel) {
        const rect = sentinel.getBoundingClientRect();
        setIsScrolled(rect.top <= 0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Background and border transition classes
  const navBgClass = isScrolled
    ? "bg-[var(--bg-elevated-2)] border-b border-[var(--border-default)]"
    : "bg-transparent border-b border-transparent";

  // Resolve logo path dynamically from siteMetadata
  const logoPath = siteMetadata.logoPath || "/images/logo/metroplex-logo-cropped.png";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 ${navBgClass}`}
    >
      <div className="container-site flex items-center justify-between h-[var(--nav-height-mobile)] lg:h-[var(--nav-height-desktop)]">
        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)]"
          aria-label="Metroplex Sporting Complex home"
        >
          <Image
            src={logoPath}
            alt="Metroplex Sporting Complex Logo"
            width={800}
            height={800}
            className="h-10 lg:h-12 w-auto object-contain"
            priority
            quality={100}
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#services" className="text-small text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] px-2 min-h-[44px] inline-flex items-center">Facilities</Link>
          <Link href="#trust-markers" className="text-small text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] px-2 min-h-[44px] inline-flex items-center">Standards</Link>
          <Link href="#contact" className="text-small text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] px-2 min-h-[44px] inline-flex items-center">Contact</Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-5 py-2 text-small inline-flex items-center justify-center font-body font-semibold transition-[filter,border-color,background-color] duration-150 ease-out bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] hover:border-[var(--text-primary)]"
          >
            WhatsApp Inquiry
          </a>
        </div>

        {/* Mobile Nav */}
        <MobileNavSheet />
      </div>
    </nav>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteMetadata, contactInfo, buildWhatsAppUrl } from "@/lib/content";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl() || "#contact";
  const logoPath = siteMetadata.logoPath || "/images/logo/metroplex-logo-cropped.png";

  const navLinks = [
    { href: "#services", label: "Facilities" },
    { href: "#trust-markers", label: "Core Standards" },
    { href: "#contact", label: "Contact & Location" },
  ];

  return (
    <footer className="bg-[var(--bg-default)] border-t border-[var(--border-default)]">
      <div className="container-site pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-12 lg:pb-16 border-b border-[var(--border-default)]">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-6">
            <Link
              href="/"
              aria-label="Metroplex Sporting Complex home"
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)]"
            >
              <Image
                src={logoPath}
                alt="Metroplex Sporting Complex Logo"
                width={800}
                height={800}
                className="h-10 lg:h-12 w-auto object-contain"
                quality={100}
              />
            </Link>
            <p className="font-body text-small text-[var(--text-secondary)] leading-relaxed max-w-[400px]">
              Bangladesh&apos;s first ever indoor multi-sports complex. Featuring premium 6-a-side football turf, indoor badminton courts, cricket nets, swimming training, and gym in Dhaka.
            </p>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-3 flex flex-col items-start space-y-4">
            <span className="text-caption text-[var(--text-muted)] uppercase tracking-wider font-mono mb-2">
              Navigation
            </span>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-small text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] min-h-[44px] inline-flex items-center py-2 px-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-body text-small text-[var(--cta-whatsapp)] hover:brightness-125 transition-[filter] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] min-h-[44px] py-2 px-1 font-semibold"
                >
                  <span className="relative inline-block pb-0.5">
                    WhatsApp Inquiry
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[var(--cta-whatsapp)] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                  >
                    &rarr;
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Contact */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-4">
            <span className="text-caption text-[var(--text-muted)] uppercase tracking-wider font-mono mb-2">
              Venue Contact
            </span>
            <p className="font-body text-small text-[var(--text-secondary)] leading-relaxed">
              {contactInfo.streetAddress}
            </p>
            {contactInfo.phoneDisplay && contactInfo.phoneDialable && (
              <a
                href={`tel:${contactInfo.phoneDialable}`}
                className="font-display text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] min-h-[44px] inline-flex items-center py-2"
              >
                {contactInfo.phoneDisplay}
              </a>
            )}
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-caption text-[var(--text-muted)] text-center sm:text-left">
            &copy; 2026 {siteMetadata.businessName}. All rights reserved.
          </p>
          <p className="font-body text-caption text-[var(--text-muted)] text-center sm:text-right">
            Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}

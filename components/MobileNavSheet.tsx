"use client";

import * as React from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/content";

const links = [
  { href: "#services", label: "Facilities" },
  { href: "#trust-markers", label: "Standards" },
  { href: "#contact", label: "Contact & Location" },
];

export function MobileNavSheet() {
  const [open, setOpen] = React.useState(false);
  const whatsappUrl = buildWhatsAppUrl() || "#contact";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 -mr-2 text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] lg:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      </SheetTrigger>
      {/* 
        Customizing SheetContent to match DESIGN_SYSTEM constraints.
        Using bg-default, no generic borders, overriding close button to be accessible but minimal. 
      */}
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-[var(--bg-default)] border-l border-[var(--border-default)] p-8 flex flex-col"
      >
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <div className="flex-1 mt-12 flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-section-headline text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] py-2"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-auto pt-8 border-t border-[var(--border-default)]">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] px-6 py-3 hover:border-[var(--text-primary)] w-full text-center"
          >
            WhatsApp Inquiry
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}

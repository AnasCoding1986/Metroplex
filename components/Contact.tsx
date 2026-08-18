"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { contactInfo, buildWhatsAppUrl } from "@/lib/content";
import {
  scrollReveal,
  scrollRevealContainer,
  reducedVariant,
} from "@/lib/motion-variants";

export function Contact() {
  const shouldReduce = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();
  const mapsUrl =
    contactInfo.googleMapsUrl ||
    "https://www.google.com/maps?q=23.8356763,90.4494582";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-default)] border-b border-[var(--border-default)]"
    >
      <div className="container-site section-padding">
        <motion.div
          variants={shouldReduce ? reducedVariant : scrollRevealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col items-start"
        >
          <SectionLabel>Location & Contact</SectionLabel>
          <h2
            id="contact-heading"
            className="font-display font-semibold text-[var(--text-primary)] uppercase tracking-tight mb-12 max-w-[640px]"
            style={{
              fontSize: "clamp(1.875rem, 4vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            Visit Metroplex Sporting Complex
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-stretch">
            {/* Contact Details & CTAs */}
            <motion.div
              variants={shouldReduce ? reducedVariant : scrollReveal}
              className="lg:col-span-6 flex flex-col items-start space-y-8"
            >
              {/* Address */}
              <div className="flex flex-col items-start border-t border-[var(--border-default)] pt-6 w-full">
                <span className="text-caption text-[var(--text-muted)] uppercase tracking-wider mb-2 font-mono">
                  Location / Address
                </span>
                <p className="font-body text-body text-[var(--text-primary)] leading-relaxed">
                  {contactInfo.streetAddress}
                </p>
              </div>

              {/* Phone */}
              {contactInfo.phoneDisplay && contactInfo.phoneDialable && (
                <div className="flex flex-col items-start border-t border-[var(--border-default)] pt-6 w-full">
                  <span className="text-caption text-[var(--text-muted)] uppercase tracking-wider mb-2 font-mono">
                    Direct Booking & Inquiry Phone
                  </span>
                  <a
                    href={`tel:${contactInfo.phoneDialable}`}
                    className="font-display text-2xl lg:text-3xl font-semibold text-[var(--text-primary)] hover:text-[var(--accent-court)] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] rounded-[var(--radius-sm)] min-h-[44px] inline-flex items-center py-1"
                  >
                    {contactInfo.phoneDisplay}
                  </a>
                </div>
              )}

              {/* Primary WhatsApp CTA */}
              <div className="pt-4 w-full">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out bg-[var(--cta-whatsapp)] text-[var(--bg-default)] rounded-[var(--radius-sm)] px-8 py-4 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] w-full sm:w-auto text-center"
                  >
                    WhatsApp Inquiry
                  </a>
                )}
              </div>
            </motion.div>

            {/* Direct Google Maps Location Card (No Ratings/Reviews exposed) */}
            <motion.div
              variants={shouldReduce ? reducedVariant : scrollReveal}
              className="lg:col-span-6 w-full p-8 lg:p-10 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-elevated)] flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-caption text-[var(--accent-court)] uppercase tracking-wider font-mono font-semibold">
                    Venue Directions
                  </span>
                  <span className="text-caption text-[var(--text-muted)] font-mono">
                    23.8357° N, 90.4495° E
                  </span>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[var(--text-primary)] uppercase tracking-tight mb-4">
                  Khilkhet, 300 Ft Road
                </h3>
                <p className="font-body text-small text-[var(--text-secondary)] leading-relaxed">
                  Located beside Ashiyan Medical College and near the Dhaka
                  Elevated Expressway access ramp. Convenient access from across
                  Dhaka with dedicated on-site parking.
                </p>
              </div>

              <div className="pt-6 border-t border-[var(--border-default)]">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-1.5 font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] px-6 py-3.5 hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)] w-full text-center"
                >
                  <span className="relative inline-block pb-0.5">
                    View on Google Maps
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[var(--text-primary)] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

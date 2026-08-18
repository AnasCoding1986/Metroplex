"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  scrollReveal,
  scrollRevealContainer,
  reducedVariant,
} from "@/lib/motion-variants";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/content";

/**
 * FeaturedFacility — Milestone 6
 *
 * A standalone deep-dive on the Football Turf (flagship facility).
 * Sits between Services and Gallery in the page flow.
 *
 * Layout: editorial two-moment structure
 *   1. Full-bleed primary image strip (turf-wide-alt-01 — ground-level wide shot)
 *   2. Contained 2-col grid: secondary image (turf-corner-elevated-01, elevated diagonal)
 *      + copy block with CTA
 *
 * CTA choice: secondary/bordered button (not primary WhatsApp green).
 * Rationale: DESIGN_SYSTEM.md §8 — only one primary-style CTA visible per
 * viewport at a time. Hero owns the primary green CTA. This section uses the
 * established secondary treatment, consistent with ServiceTurf.
 *
 * Content: all copy is [VERIFIED] or [VERIFY] from lib/content.ts / CONTENT.md.
 * No new claims invented. "6-a-side", "floodlit", "flagship" are sourced claims.
 *
 * Images: both real Metroplex photos, renamed from .jpg.png → .jpg (Aug 2026).
 */

export function FeaturedFacility() {
  const shouldReduce = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(whatsappMessages.turf) || "#";

  return (
    <section
      id="featured-facility"
      aria-labelledby="featured-facility-heading"
      className="bg-[var(--bg-default)] border-b border-[var(--border-default)]"
    >
      {/* ── Part 1: Full-bleed primary image strip ──────────────────────── */}
      {/*
       * Breaks out of the container to viewport width per DESIGN_SYSTEM.md §6.
       * No text overlay — image speaks for itself here.
       * Aspect ratio locks the image height without CLS.
       */}
      <motion.div
        variants={shouldReduce ? reducedVariant : scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full overflow-hidden"
        style={{ aspectRatio: "21 / 9" }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/turf/turf-wide-alt-01.jpg"
            alt="Metroplex 6-a-side football turf — ground-level wide shot showing the full pitch"
            fill
            sizes="100vw"
            className="object-cover object-center photo-grade"
            priority
          />
          {/* Top gradient fade to blend seamlessly from section above */}
          <div
            className="absolute top-0 left-0 right-0 h-10 md:h-20 lg:h-28 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, var(--bg-default) 0%, rgba(11, 13, 15, 0.75) 35%, transparent 100%)",
            }}
          />
          {/* Bottom gradient fade to blend seamlessly into the section below */}
          <div
            className="absolute bottom-0 left-0 right-0 h-10 md:h-20 lg:h-28 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--bg-default) 0%, rgba(11, 13, 15, 0.75) 35%, transparent 100%)",
            }}
          />
        </div>
      </motion.div>

      {/* ── Part 2: Contained editorial grid — secondary image + copy ───── */}
      <div className="container-site py-16 md:py-24 lg:py-32">
        <motion.div
          variants={shouldReduce ? reducedVariant : scrollRevealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
        >
          {/* Secondary image — elevated diagonal angle showing both goals */}
          {/* Spans 6 of 12 columns at desktop; full-width on mobile */}
          <motion.div
            variants={shouldReduce ? reducedVariant : scrollReveal}
            className="lg:col-span-6 relative overflow-hidden rounded-[var(--radius-md)]"
            style={{ aspectRatio: "4 / 3" }}
          >
            <Image
              src="/images/turf/turf-corner-elevated-01.jpg"
              alt="Metroplex football turf — elevated corner view showing both goals and the full pitch length"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center photo-grade"
            />
          </motion.div>

          {/* Copy block */}
          <motion.div
            variants={shouldReduce ? reducedVariant : scrollReveal}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <SectionLabel>Flagship Facility</SectionLabel>

            <h2
              id="featured-facility-heading"
              className="font-display font-semibold text-[var(--text-primary)] uppercase tracking-tight mb-6"
              style={{
                fontSize: "clamp(1.875rem, 4vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Football Turf
            </h2>

            {/*
             * Copy sources:
             * "6-a-side" — [VERIFIED] from promo graphics
             * "Floodlit" / "weatherproof" / "year-round" — [VERIFY] drafted from FB material
             * "flagship" — visual/photography-based designation, see CONTENT.md §5
             * No new stats or specs invented.
             */}
            <p className="font-body text-body text-[var(--text-secondary)] leading-relaxed mb-4 max-w-[520px]">
              The centrepiece of Metroplex — a full-size, 6-a-side indoor
              football turf purpose-built for competitive and recreational play.
              Floodlit, fully enclosed, and playable year-round regardless of
              Dhaka&apos;s weather.
            </p>

            <p className="font-body text-body text-[var(--text-secondary)] leading-relaxed mb-10 max-w-[520px]">
              Whether it's a regular team session, a training block, or a
              one-off match, the turf is ready. No outdoor pitch cancellations,
              no weather delays.
            </p>

            {/*
             * Feature list — only claims sourced from CONTENT.md / lib/content.ts.
             * "6-a-side" [VERIFIED]. "Floodlit" / "indoor / weatherproof" [VERIFY].
             * "Flagship facility" [designated for this build, see CONTENT.md §5].
             * No pricing, no hours — [CONTENT NEEDED] per CONTENT.md §4.
             */}
            <ul
              aria-label="Key features of the football turf"
              className="flex flex-col gap-3 mb-10 w-full max-w-[440px]"
            >
              {[
                { label: "Format", value: "6-a-side" },
                // "Full floodlit" — [VERIFY] drafted from FB material.
                // "match standard" removed: not sourced in CONTENT.md (Aug 2026).
                { label: "Lighting", value: "Full floodlit" },
                { label: "Environment", value: "Indoor — weatherproof" },
              ].map(({ label, value }) => (
                <li
                  key={label}
                  className="flex items-center justify-between border-b border-[var(--border-default)] pb-3"
                >
                  <span className="font-body text-small text-[var(--text-muted)] uppercase tracking-wider">
                    {label}
                  </span>
                  <span className="font-body text-small font-semibold text-[var(--text-primary)]">
                    {value}
                  </span>
                </li>
              ))}
            </ul>

            {/*
             * CTA: secondary/bordered button.
             * DESIGN_SYSTEM.md §8: "Only one primary-style button visible per
             * viewport at a time." Hero owns the primary WhatsApp CTA.
             * This uses the same secondary treatment as ServiceTurf.
             *
             * Label: "Inquire About the Turf" — avoids implying live booking
             * capability (per PRD.md non-goals: no booking system in Phase 1).
             */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] px-6 py-3 min-h-[44px] hover:border-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)]"
            >
              Inquire About the Turf
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

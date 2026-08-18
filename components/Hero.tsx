"use client";

import * as React from "react";
import Image from "next/image";
import { siteMetadata, buildWhatsAppUrl } from "@/lib/content";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import {
  heroHeadlineContainer,
  heroHeadlineLine,
  heroCtaFade,
  heroZoom,
  heroZoomReduced,
  reducedVariant,
} from "@/lib/motion-variants";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const shouldReduce = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  const hasRealImage =
    siteMetadata.heroImagePath &&
    siteMetadata.heroImageAssetStatus === "verified";

  const headlineLines =
    siteMetadata.heroHeadlineLines ??
    (siteMetadata.heroHeadline ? [siteMetadata.heroHeadline] : []);

  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] min-h-[600px] flex items-end pt-[var(--nav-height-mobile)] lg:pt-[var(--nav-height-desktop)] overflow-hidden"
    >
      {/* Background Image / Placeholder */}
      <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden">
        {hasRealImage && siteMetadata.heroImagePath ? (
          <motion.div
            variants={shouldReduce ? heroZoomReduced : heroZoom}
            initial="initial"
            animate="animate"
            className="w-full h-full"
          >
            <Image
              src={siteMetadata.heroImagePath}
              alt="Metroplex 6-a-side football turf"
              width={2000}
              height={1500}
              priority
              className="w-full h-full object-cover object-[60%_40%] photo-grade"
            />
          </motion.div>
        ) : (
          <ImagePlaceholder
            name="Hero — Floodlit Turf"
            status="asset_needed"
            className="w-full h-full rounded-[var(--radius-none)] border-none"
          />
        )}
        {/* Overlay Scrim */}
        <div className="absolute inset-0 bg-[var(--overlay-scrim)]" />

        {/* Bottom gradient fade into Services section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 md:h-48 lg:h-56 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, var(--bg-default) 0%, rgba(11, 13, 15, 0.75) 35%, transparent 100%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="container-site w-full pb-24 md:pb-24 lg:pb-32 flex flex-col items-start text-left z-10">
        <div className="flex flex-col items-start text-left">
          {/* Headline with Line-by-Line Mask Reveal */}
          <h1 className="text-hero text-[var(--text-primary)] mb-8 font-display max-w-[860px]">
            <motion.span
              variants={shouldReduce ? reducedVariant : heroHeadlineContainer}
              initial="hidden"
              animate="visible"
              className="block"
            >
              {headlineLines.map((line, index) => (
                <span
                  key={index}
                  className="block overflow-hidden pb-1 -mb-1"
                >
                  <motion.span
                    variants={
                      shouldReduce ? reducedVariant : heroHeadlineLine
                    }
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </h1>

          {/* Optional Subcopy */}
          {siteMetadata.heroSubcopy && (
            <motion.p
              variants={shouldReduce ? reducedVariant : heroCtaFade}
              initial="hidden"
              animate="visible"
              className="text-body text-[var(--text-secondary)] mb-8 max-w-[500px] lg:max-w-[600px] font-body"
            >
              {siteMetadata.heroSubcopy}
            </motion.p>
          )}

          {/* WhatsApp CTA Button */}
          {whatsappUrl && (
            <motion.div
              variants={shouldReduce ? reducedVariant : heroCtaFade}
              initial="hidden"
              animate="visible"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out bg-[var(--cta-whatsapp)] text-[var(--bg-default)] rounded-[var(--radius-sm)] px-6 py-3 min-h-[44px] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)]"
              >
                WhatsApp Inquiry
              </a>
            </motion.div>
          )}
        </div>
      </div>

      {/* Sentinel at the very bottom of the hero area for Nav scrolled state detection */}
      <div
        id="hero-sentinel"
        className="absolute bottom-0 w-full h-px opacity-0 pointer-events-none"
      />
    </section>
  );
}

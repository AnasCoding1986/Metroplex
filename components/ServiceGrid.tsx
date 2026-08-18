"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { scrollReveal, reducedVariant } from "@/lib/motion-variants";
import { Service } from "@/lib/types";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/content";

interface ServiceGridProps {
  services: Service[];
}

const overlayClassMap: Record<string, string> = {
  swimming: "bg-[#0B0D0F] opacity-30 mix-blend-multiply",
  badminton: "bg-[#0B0D0F] opacity-25 mix-blend-multiply",
  gym: "bg-[#0B0D0F] opacity-20 mix-blend-multiply",
};

export function ServiceGrid({ services }: ServiceGridProps) {
  const shouldReduce = useReducedMotion();
  // Filter out turf since it is handled by ServiceTurf
  const gridServices = services.filter((s) => s.id !== "turf");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12">
      {gridServices.map((service) => {
        const whatsappUrl = buildWhatsAppUrl(whatsappMessages[service.id]) || "#";
        const hasRealImage = service.imagePath && service.imageStatus === "verified";
        const overlayClass = overlayClassMap[service.id];

        return (
          <motion.div
            key={service.id}
            variants={shouldReduce ? reducedVariant : scrollReveal}
            className="h-full"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col h-full p-5 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-left transition-all duration-150 ease-out hover:-translate-y-1 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)]"
              style={{
                transition: "transform 150ms cubic-bezier(0.16, 1, 0.3, 1), filter 150ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {/* Image / Placeholder Container */}
              <div className="relative w-full h-[200px] overflow-hidden rounded-[var(--radius-md)] mb-5">
                {hasRealImage && service.imagePath ? (
                  <>
                    <Image
                      src={service.imagePath}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className={`object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-[1.02] photo-grade photo-grade-${service.id}`}
                    />
                    {overlayClass && (
                      <div
                        className={`absolute inset-0 pointer-events-none ${overlayClass}`}
                        aria-hidden="true"
                      />
                    )}
                  </>
                ) : (
                  <ImagePlaceholder
                    name={service.name}
                    status={service.imageStatus}
                    className="w-full h-full border-none"
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h4 className="font-display font-semibold text-xl lg:text-2xl text-[var(--text-primary)] mb-2 tracking-tight">
                  {service.name}
                </h4>
                <p className="font-body text-small text-[var(--text-secondary)] leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Subtle Inline WhatsApp Link with Signature Hover */}
                <span className="mt-auto inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors duration-150 ease-out">
                  <span className="relative inline-block pb-0.5">
                    Inquire via WhatsApp
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[var(--text-primary)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </a>
          </motion.div>
        );
      })}
    </div>
  );
}


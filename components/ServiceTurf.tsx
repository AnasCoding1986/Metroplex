"use client";

import * as React from "react";
import Image from "next/image";
import { Service } from "@/lib/types";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/content";

interface ServiceTurfProps {
  service: Service;
}

export function ServiceTurf({ service }: ServiceTurfProps) {
  const whatsappUrl = buildWhatsAppUrl(whatsappMessages.turf) || "#";

  return (
    <div 
      className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center p-6 lg:p-8 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-[var(--radius-md)] transition-all duration-150 ease-out hover:-translate-y-1 hover:brightness-110"
      style={{
        transition: "transform 150ms cubic-bezier(0.16, 1, 0.3, 1), filter 150ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Turf Image Column */}
      <div className="lg:col-span-7 relative w-full h-[240px] md:h-[350px] lg:h-[400px] overflow-hidden rounded-[var(--radius-md)]">
        {service.imagePath ? (
          <Image
            src={service.imagePath}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-[1.02] photo-grade"
            priority
          />
        ) : (
          <div className="w-full h-full bg-[var(--bg-elevated-2)] flex items-center justify-center">
            <span className="text-[var(--text-muted)] text-small uppercase tracking-wider">[Image Pending]</span>
          </div>
        )}
      </div>

      {/* Turf Text Column */}
      <div className="lg:col-span-5 flex flex-col items-start justify-center">
        {/* Sparing category badge/label */}
        <span className="text-[var(--accent-turf)] font-display font-semibold tracking-wider text-xs uppercase mb-3 px-2 py-0.5 border border-[var(--accent-turf)]/20 bg-[var(--accent-turf)]/5 rounded-[var(--radius-sm)]">
          Flagship Facility
        </span>
        
        {/* Title */}
        <h3 className="font-display font-semibold text-2xl lg:text-3xl text-[var(--text-primary)] mb-4 tracking-tight">
          {service.name}
        </h3>
        
        {/* Description */}
        <p className="font-body text-body text-[var(--text-secondary)] mb-8 leading-relaxed max-w-[450px]">
          {service.description}
        </p>

        {/* WhatsApp Deep Link CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 text-button inline-flex items-center justify-center font-body font-semibold transition-[filter,border-color,background-color] duration-150 ease-out bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] min-h-[44px] hover:border-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-court)]"
        >
          Book Turf via WhatsApp
        </a>
      </div>
    </div>
  );
}

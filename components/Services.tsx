"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  scrollReveal,
  scrollRevealContainer,
  reducedVariant,
} from "@/lib/motion-variants";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/lib/content";
import { ServiceTurf } from "@/components/ServiceTurf";
import { ServiceGrid } from "@/components/ServiceGrid";

export function Services() {
  const shouldReduce = useReducedMotion();
  const turfService = services.find((s) => s.id === "turf");

  return (
    <section
      id="services"
      className="py-16 md:py-24 lg:py-32 bg-[var(--bg-default)] border-b border-[var(--border-default)]"
    >
      <div className="container-site">
        <motion.div
          variants={shouldReduce ? reducedVariant : scrollRevealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col"
        >
          {/* Header */}
          <motion.div
            variants={shouldReduce ? reducedVariant : scrollReveal}
            className="max-w-[600px] mb-12 text-left"
          >
            <SectionLabel>Facilities</SectionLabel>
            <h2
              className="font-display font-semibold text-[var(--text-primary)] uppercase tracking-tight"
              style={{
                fontSize: "clamp(1.875rem, 4vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Sports &amp; Training Facilities
            </h2>
          </motion.div>

          {/* Asymmetric Flagship Layout (Turf) */}
          {turfService && (
            <motion.div variants={shouldReduce ? reducedVariant : scrollReveal}>
              <ServiceTurf service={turfService} />
            </motion.div>
          )}

          {/* Remaining 4 Services (Grid Layout) */}
          <ServiceGrid services={services} />
        </motion.div>
      </div>
    </section>
  );
}


"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion, animate } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  scrollReveal,
  scrollRevealContainer,
  reducedVariant,
  EASE_OUT,
  DURATION_BASE,
} from "@/lib/motion-variants";

interface TrustStatProps {
  stat: string;
  isInView: boolean;
  shouldReduce: boolean | null;
  delay?: number;
}

function parseStat(stat: string): {
  isNumeric: boolean;
  targetNumber: number;
  suffix: string;
} {
  const match = stat.match(/^(\d+)(.*)$/);
  if (match) {
    return {
      isNumeric: true,
      targetNumber: parseInt(match[1], 10),
      suffix: match[2],
    };
  }
  return {
    isNumeric: false,
    targetNumber: 0,
    suffix: "",
  };
}

function TrustStat({
  stat,
  isInView,
  shouldReduce,
  delay = 0,
}: TrustStatProps) {
  const { isNumeric, targetNumber, suffix } = React.useMemo(
    () => parseStat(stat),
    [stat]
  );
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (shouldReduce || !isNumeric) {
      return;
    }

    if (!isInView) return;

    const controls = animate(0, targetNumber, {
      duration: 1.3,
      ease: EASE_OUT,
      delay: delay,
      onUpdate: (value) => {
        setCount(Math.round(value));
      },
    });

    return () => controls.stop();
  }, [isInView, shouldReduce, isNumeric, targetNumber, delay]);

  if (!isNumeric) {
    if (shouldReduce) {
      return <span>{stat}</span>;
    }
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.95 }}
        animate={
          isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
        }
        transition={{
          duration: DURATION_BASE,
          ease: EASE_OUT,
          delay: delay,
        }}
        className="inline-block"
      >
        {stat}
      </motion.span>
    );
  }

  const displayValue = shouldReduce ? targetNumber : count;

  return (
    <span className="tabular-nums inline-block">
      {displayValue}
      {suffix && <span className="font-display">{suffix}</span>}
    </span>
  );
}

export function TrustMarkers() {
  const shouldReduce = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  const markers = [
    {
      stat: "1st",
      heading: "Dhaka's Pioneer",
      description:
        "Bangladesh's first ever indoor multi-sports complex — setting the standard for year-round sports facility access.",
    },
    {
      stat: "5",
      heading: "Facilities in One",
      description:
        "Under one roof: premium football turf, indoor badminton courts, cricket nets, swimming training, and gym facilities.",
    },
    {
      stat: "365",
      heading: "Year-Round Venue",
      description:
        "Fully indoor and floodlit — arenas built for high-performance training and recreation, regardless of the weather outside.",
    },
    {
      stat: "Direct",
      heading: "WhatsApp Booking",
      description:
        "No complex forms or login flows. Instant booking inquiries and support directly through WhatsApp.",
    },
  ];

  return (
    <section
      id="trust-markers"
      aria-labelledby="trust-markers-heading"
      className="bg-[var(--bg-default)] border-b border-[var(--border-default)]"
    >
      <div className="container-site section-padding">
        <motion.div
          ref={containerRef}
          variants={shouldReduce ? reducedVariant : scrollRevealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col items-start"
        >
          <SectionLabel>Core Standards</SectionLabel>
          <h2
            id="trust-markers-heading"
            className="font-display font-semibold text-[var(--text-primary)] uppercase tracking-tight mb-12 max-w-[600px]"
            style={{
              fontSize: "clamp(1.875rem, 4vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            Built for Sports. Designed for Performance.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 w-full">
            {markers.map((item, index) => (
              <motion.div
                key={index}
                variants={shouldReduce ? reducedVariant : scrollReveal}
                className="flex flex-col items-start border-t border-[var(--border-default)] pt-6"
              >
                <span className="font-display text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-4 tracking-tight leading-none">
                  <TrustStat
                    stat={item.stat}
                    isInView={isInView}
                    shouldReduce={shouldReduce}
                    delay={index * 0.1}
                  />
                </span>
                <h3 className="font-body text-small font-medium text-[var(--text-primary)] uppercase tracking-wider mb-2">
                  {item.heading}
                </h3>
                <p className="font-body text-small text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


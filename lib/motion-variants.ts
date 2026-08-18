/**
 * lib/motion-variants.ts — Shared Framer Motion animation variants.
 *
 * All values sourced from DESIGN_SYSTEM.md §14.
 * One motion vocabulary reused everywhere — do not introduce new patterns per section.
 *
 * Usage pattern:
 *   import { fadeUp, scrollReveal } from "@/lib/motion-variants";
 *   import { motion, useReducedMotion } from "motion/react";
 *
 *   function MyComponent() {
 *     const shouldReduce = useReducedMotion();
 *     return (
 *       <motion.div
 *         variants={shouldReduce ? reducedVariant : fadeUp}
 *         initial="hidden"
 *         animate="visible"
 *       />
 *     );
 *   }
 *
 * Motion principles (DESIGN_SYSTEM.md §14 — locked):
 * - --duration-fast:  150ms  → hover states, lightbox
 * - --duration-base:  350ms  → page load reveals, scroll reveals
 * - --duration-slow:  600ms  → (reserved, not currently used)
 * - --ease-out: cubic-bezier(0.16, 1, 0.3, 1)  → all reveals
 * - prefers-reduced-motion: all non-essential motion disabled (final state shown immediately)
 * - No scroll-jacking, no multi-step timelines, no cursor-follow effects.
 */

import type { Variants, Transition } from "motion/react";

// ─── Shared easing / durations ────────────────────────────────────────────────
// Mirror of CSS custom properties in globals.css — kept in sync manually.

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const DURATION_FAST = 0.15; // 150ms
export const DURATION_BASE = 0.35; // 350ms
export const DURATION_SLOW = 0.6; // 600ms

const baseTransition: Transition = {
  duration: DURATION_BASE,
  ease: EASE_OUT,
};

const fastTransition: Transition = {
  duration: DURATION_FAST,
  ease: EASE_OUT,
};

// ─── Reduced-motion fallback ──────────────────────────────────────────────────
//
// When prefers-reduced-motion: reduce is active, pass this as the `variants` prop
// instead of the standard variant. Content appears immediately in its final state.
// Used alongside Framer Motion's `useReducedMotion()` hook.

export const reducedVariant: Variants = {
  hidden: { opacity: 1, y: 0, scale: 1 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

// ─── Hero Headline & CTA Page-Load Reveals ──────────────────────────────────
//
// Use case: Hero headline line-by-line mask reveal + sequential CTA fade on page load.
// Per Milestone 10.5:
// - Lines reveal via translateY inside overflow:hidden containers.
// - Staggered by 100ms with a 700ms duration per line using --ease-out.
// - CTA fades in shortly as the headline finishes (~0.65s delay).
// - Disabled under prefers-reduced-motion (reducedVariant used instead).

export const heroHeadlineLine: Variants = {
  hidden: {
    y: "110%",
  },
  visible: {
    y: "0%",
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
    },
  },
};

export const heroHeadlineContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1, // 100ms stagger between lines
      delayChildren: 0.1,   // 100ms initial delay
    },
  },
};

export const heroCtaFade: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_BASE,
      ease: EASE_OUT,
      delay: 0.65, // starts right as headline completes (~0.65s), settles by ~1.0s
    },
  },
};

// ─── fadeUp ───────────────────────────────────────────────────────────────────
//
// Use case: Generic page load / section element fade-up.
// Stagger between elements: 80ms delay increment on each child.
// Per DESIGN_SYSTEM.md §14: "16px translate, staggered ~80ms, --duration-base"

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

// Container variant for staggered children (hero elements stagger at 80ms).
export const staggerContainer: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // 80ms stagger per DESIGN_SYSTEM.md §14
      delayChildren: 0.1,    // slight initial delay before first child
    },
  },
};

// ─── scrollReveal ─────────────────────────────────────────────────────────────
//
// Use case: Section content fades/translates up on scroll entry.
// Per DESIGN_SYSTEM.md §14: "fades/translates up 24px on ~15–20% viewport entry"
// Applied via whileInView with viewport={{ once: true, amount: 0.15 }}

export const scrollReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

// Container for staggered scroll reveals (section children stagger at 100ms).
export const scrollRevealContainer: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// ─── heroZoom ─────────────────────────────────────────────────────────────────
//
// Use case: Hero background image — slow continuous scale from 1 → 1.05.
// Per DESIGN_SYSTEM.md §14: "scale 1 → 1.05 over 8–10s, no easing (linear/continuous)"
// Applied to the motion.div wrapping the next/image in the Hero component.
// NOTE: Disable on mobile if it causes perceived jank — verified at Milestone 11.
// NOTE: prefers-reduced-motion disables this entirely (heroZoomReduced below).

export const heroZoom: Variants = {
  initial: {
    scale: 1,
  },
  animate: {
    scale: 1.05,
    transition: {
      duration: 9,       // 9 seconds — midpoint of the 8–10s spec
      ease: "linear",    // continuous, no easing — per spec ("no easing")
      repeat: Infinity,  // continues indefinitely
      repeatType: "reverse", // scales back down, then up again (subtle pulse)
    },
  },
};

// Reduced-motion version of heroZoom: no animation, image appears at rest.
export const heroZoomReduced: Variants = {
  initial: { scale: 1 },
  animate: { scale: 1 },
};

// ─── lightboxReveal ───────────────────────────────────────────────────────────
//
// Use case: Gallery lightbox (shadcn Dialog) fade + scale open/close.
// Per DESIGN_SYSTEM.md §14: "Scale + fade in/out, --duration-fast"
// Applied inside GalleryLightbox.tsx with AnimatePresence.

export const lightboxReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: fastTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: fastTransition,
  },
};

// ─── cardHover ────────────────────────────────────────────────────────────────
//
// Use case: Service cards — hover lift effect.
// Per DESIGN_SYSTEM.md §14: "translateY(-4px) + slight brightness increase, --duration-fast"
// NOTE: Implemented via CSS transitions for simple hover states, not Framer Motion.
// This is exported as a reference for the CSS values used; actual implementation
// is a Tailwind transition class in the component.
//
// Equivalent CSS:
//   transition: transform 150ms cubic-bezier(0.16, 1, 0.3, 1), filter 150ms;
//   &:hover { transform: translateY(-4px); filter: brightness(1.08); }

export const CARD_HOVER_CSS = {
  transition: `transform ${DURATION_FAST * 1000}ms cubic-bezier(${EASE_OUT.join(", ")}), filter ${DURATION_FAST * 1000}ms`,
  hoverTransform: "translateY(-4px)",
  hoverFilter: "brightness(1.08)",
} as const;

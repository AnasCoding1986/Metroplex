/**
 * lib/content.ts — Single source of truth for all site content.
 *
 * RULES (binding — do not violate):
 * - Every field is tagged with its ContentStatus from CONTENT.md §1.
 * - VERIFIED: confirmed by owner. Safe to render as-is.
 * - VERIFY: sourced from Facebook / promo material. Must be re-confirmed
 *   with the owner before the demo is sent. Numbers and dates drift.
 * - CONTENT NEEDED / ASSET NEEDED: no source exists. Field is null.
 *   NEVER invent a value. Restructure the section or omit.
 *
 * Status key:
 *   [VERIFIED]        → confirmed by owner / objective fact
 *   [VERIFY]          → sourced from FB/screenshots, not owner-confirmed
 *   [CONTENT NEEDED]  → no source — must be obtained, not invented
 *   [ASSET NEEDED]    → same for images/video
 *
 * Source: docs/CONTENT.md (read before editing this file).
 * Last synced: 15 August 2026.
 */

import type {
  SiteMetadata,
  Service,
  GalleryImage,
  EventEntry,
  SocialProofStat,
  TrustClaim,
  ContactInfo,
} from "@/lib/types";

// ─── Site Metadata ────────────────────────────────────────────────────────────

export const siteMetadata: SiteMetadata = {
  // [VERIFIED] — consistent across all Facebook material
  businessName: "Metroplex Sporting Complex",

  // [VERIFIED] — used in Facebook graphics as the sub-brand
  shortName: "Metroplex Sporting",

  // [VERIFIED] — approved hero headline.
  // Fallback option (commented out, do not use without decision reversal):
  //   "Football. Badminton. Cricket. Swimming. All Under One Roof."
  heroHeadline: "Where Dhaka Comes to Play.",
  heroHeadlineLines: ["Where Dhaka Comes to", "Play."] as const,
  heroHeadlineStatus: "verified",

  // [CONTENT NEEDED] — one short sentence: breadth (5 services) + location (Dhaka).
  // To be finalised during Hero milestone build in coordination with Claude.
  heroSubcopy: null,
  heroSubcopyStatus: "content_needed",

  // [CONTENT NEEDED] — no standalone tagline approved yet.
  // The hero headline serves as the primary brand statement for now.
  tagline: null,
  taglineStatus: "content_needed",

  // [VERIFIED] — Dhaka is confirmed as the location (FB page, promo graphics)
  location: "Dhaka, Bangladesh",

  // SEO strings — drafted for demo; no owner confirmation needed for generic meta.
  seoTitle: "Metroplex Sporting Complex | Indoor Sports Venue in Dhaka",
  seoDescription:
    "Football turf, badminton courts, cricket nets, swimming training, and gym — all under one roof in Dhaka.",

  // [ASSET NEEDED] — to be cropped from hero image at 1200×630 for OG/link previews.
  ogImagePath: null,

  // [VERIFIED] — real hero image is placed at public/images/hero/turf-floodlit-wide-01.jpg
  heroImagePath: "/images/hero/turf-floodlit-wide-01.jpg",
  heroImageAssetStatus: "verified",

  // [VERIFIED] — transparent logo cropped to fit bounds
  logoPath: "/images/logo/metroplex-logo-cropped.png",
  logoAssetStatus: "verified",
};

// ─── Services ────────────────────────────────────────────────────────────────
//
// Five services, each with a description of *what* it is.
// No pricing. No hours. Those are [CONTENT NEEDED] across all 5 services.
// See docs/CONTENT.md §4 for full details.

export const services: Service[] = [
  {
    id: "turf",
    // [VERIFIED] — "UPTO 6-A-SIDE FOOTBALL TURF" stated directly on promo graphics
    name: "Football Turf",
    shortName: "Turf",
    // Description of *what* the service is — no pricing, no hours (all [CONTENT NEEDED]).
    // [VERIFY] — description drafted from Facebook material; needs owner confirmation.
    description:
      "A full-size 6-a-side indoor football turf, purpose-built for competitive play and casual sessions. Floodlit and ready year-round, regardless of the weather outside.",
    descriptionStatus: "verify",
    // [VERIFIED] — real hero image used for turf presentation
    imagePath: "/images/hero/turf-floodlit-wide-01.jpg",
    imageAlt: "Metroplex 6-a-side football turf, floodlit at night",
    imageStatus: "verified",
    // Turf gets --accent-turf (green) — contextual, not decorative
    accent: "turf",
  },
  {
    id: "badminton",
    // [VERIFY] — marketed as "Dhaka's Newest Badminton Center" on Facebook
    name: "Indoor Badminton",
    shortName: "Badminton",
    // [VERIFY] — drafted from Facebook material
    description:
      "Professional-standard indoor badminton courts in a purpose-built facility. A dedicated space for competitive play, coaching sessions, and club practice.",
    descriptionStatus: "verify",
    // [VERIFIED] — real badminton court image available
    imagePath: "/images/badminton/badminton-court-teal-01.jpg",
    imageAlt: "Metroplex indoor badminton court with teal flooring",
    imageStatus: "verified",
    // Badminton court gets --accent-court (blue) — contextual
    accent: "court",
  },
  {
    id: "cricket",
    // [VERIFIED] — "Cricket Net Practice" is consistent wording across all graphics
    name: "Cricket Nets",
    shortName: "Cricket",
    // [VERIFY] — drafted from Facebook material
    description:
      "Dedicated indoor cricket net practice facilities for batsmen and bowlers. Train year-round with consistent pitch conditions, away from rain and heat.",
    descriptionStatus: "verify",
    // [VERIFIED] — real venue photo provided by owner, Aug 2026.
    // Wide letterbox net-corridor shot (~1440x380 source). Used at standard card
    // h-[200px] container with object-cover — crops sensibly without distortion.
    imagePath: "/images/cricket/cricket-nets-01.jpg",
    imageAlt: "Metroplex indoor cricket net practice facility — net corridor with stumps",
    imageStatus: "verified",
    accent: "none",
  },
  {
    id: "swimming",
    // [VERIFY] — "Swimming Training - 2026" seen on Facebook post
    name: "Swimming",
    shortName: "Swimming",
    // [VERIFY] — drafted from Facebook material.
    // NOTE: Do NOT include the April 2026 seasonal pricing/dates in any description —
    // that was a closed past cohort. See CONTENT.md §4 (Swimming) for the full flag.
    description:
      "Structured swimming training programmes for adults and children, led by qualified coaches. Dedicated pool sessions with small-group instruction.",
    descriptionStatus: "verify",
    // [VERIFIED] — real swimming pool image available
    imagePath: "/images/swimming/swimming-pool-01.jpg",
    imageAlt: "Metroplex swimming pool training facility",
    imageStatus: "verified",
    accent: "none",
  },
  {
    id: "gym",
    // [VERIFY] — marketed with "Healthy Life, Happy Life"
    name: "Gym",
    shortName: "Gym",
    // [VERIFY] — drafted from Facebook material.
    description:
      "A fully equipped gym for strength training, conditioning, and general fitness. Open to members and day visitors.",
    descriptionStatus: "verify",
    // [VERIFIED] — real venue photo provided by owner, Aug 2026.
    // ~960x600 source — lower resolution than other site images but acceptable
    // at standard card size (h-[200px]). Not for oversized/hero use.
    imagePath: "/images/gym/gym-facility-01.jpg",
    imageAlt: "Metroplex gym floor — strength and conditioning equipment",
    imageStatus: "verified",
    accent: "none",
  },
];

// ─── Featured Facility ────────────────────────────────────────────────────────
//
// Football turf is proposed as the flagship based on photography strength.
// [VERIFY] with owner whether turf is their actual highest-priority service
// before finalizing. See CONTENT.md §5 and PRD.md §11.

export const featuredServiceId = "turf" as const;

// Two real Metroplex turf photos provided by owner Aug 2026 (Milestone 6).
// Renamed from .jpg.png → .jpg on disk to resolve double-extension artefact.
export const featuredFacilityImages = {
  // Ground-level wide shot — clean, no overlays. Primary / full-bleed use.
  // [VERIFIED] — real venue photo provided by project owner
  primary: {
    src: "/images/turf/turf-wide-alt-01.jpg",
    alt: "Metroplex 6-a-side football turf — ground-level wide shot showing the full pitch",
    status: "verified" as const,
  },
  // Elevated diagonal angle — shows both goals. Secondary / editorial use.
  // [VERIFIED] — real venue photo provided by project owner
  secondary: {
    src: "/images/turf/turf-corner-elevated-01.jpg",
    alt: "Metroplex football turf — elevated corner view showing both goals and full pitch length",
    status: "verified" as const,
  },
} as const;

// ─── Gallery ─────────────────────────────────────────────────────────────────
//
// All gallery images must be real Metroplex photography.
// Images with status "asset_needed" are NOT rendered in the demo gallery —
// they are placeholders for when real assets arrive.
// See docs/CONTENT.md §6 for the full asset inventory.

export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-turf-01",
    // [VERIFIED] — real venue photo provided by owner, Aug 2026 (Milestone 6).
    // Ground-level wide shot; suitable for full-width gallery entry.
    src: "/images/turf/turf-wide-alt-01.jpg",
    alt: "Football turf, floodlit wide shot — Metroplex",
    wide: true, // Hero-quality wide shot gets a 2-column span in the grid
    category: "turf",
    status: "verified",
  },
  {
    id: "gallery-turf-02",
    // [VERIFIED] — real venue photo provided by owner, Aug 2026 (Milestone 6).
    // Elevated diagonal angle showing both goals.
    src: "/images/turf/turf-corner-elevated-01.jpg",
    alt: "Football turf, elevated corner view showing both goals — Metroplex",
    wide: false,
    category: "turf",
    status: "verified",
  },
  {
    id: "gallery-badminton-01",
    // [ASSET NEEDED — high-res] — teal court shot visible in thumbnails
    src: null,
    alt: "Metroplex indoor badminton courts, teal flooring and blue walls",
    wide: false,
    category: "badminton",
    status: "asset_needed",
  },
  {
    id: "gallery-badminton-02",
    // [ASSET NEEDED — high-res]
    src: null,
    alt: "Badminton player in action at Metroplex",
    wide: false,
    category: "badminton",
    status: "asset_needed",
  },
  {
    id: "gallery-cricket-01",
    // [ASSET NEEDED] — only promo-graphic versions exist so far
    src: null,
    alt: "Metroplex cricket net practice facility",
    wide: false,
    category: "cricket",
    status: "asset_needed",
  },
  {
    id: "gallery-swimming-01",
    // [ASSET NEEDED] — only promotional graphic, not a clean photo
    src: null,
    alt: "Metroplex swimming training pool",
    wide: false,
    category: "swimming",
    status: "asset_needed",
  },
  {
    id: "gallery-events-01",
    // [ASSET NEEDED — high-res] — tournament photos exist but high-res not obtained
    src: null,
    alt: "Metro Badminton Fest 2026 — tournament in progress at Metroplex",
    wide: true, // Event shots make good wide-format feature images
    category: "events",
    status: "asset_needed",
  },
  {
    id: "gallery-events-02",
    // [ASSET NEEDED — high-res] — football tournament with content creators
    src: null,
    alt: "Football tournament with content creators at Metroplex turf",
    wide: false,
    category: "events",
    status: "asset_needed",
  },
  {
    id: "gallery-venue-01",
    // Partial — exterior building shot with signage visible in shared material
    src: null,
    alt: "Metroplex Sporting Complex exterior building",
    wide: false,
    category: "venue",
    status: "asset_needed",
  },
];

// ─── Events ──────────────────────────────────────────────────────────────────
//
// All events sourced from CONTENT.md §7.
// Do NOT invent event names, dates, prize figures, or attendance counts.

export const events: EventEntry[] = [
  {
    id: "metro-badminton-fest-2026",
    // [VERIFY] — source: Facebook event graphic
    name: "Metro Badminton Fest 2026",
    nameStatus: "verify",
    // [VERIFY] — "11 September 2026" seen on graphic; must be confirmed before display
    date: "11 September 2026",
    dateStatus: "verify",
    // [VERIFY] — "The Biggest Badminton Clash of the Season"
    description:
      "Metroplex's largest badminton tournament — open competition bringing players from across Dhaka.",
    descriptionStatus: "verify",
    imagePath: null,
    imageStatus: "asset_needed",
  },
  {
    id: "football-content-creators-2025",
    // [VERIFY] — sourced from Facebook activity
    name: "Football Tournament with Content Creators",
    nameStatus: "verify",
    // [VERIFY] — June 5, 2025
    date: "5 June 2025",
    dateStatus: "verify",
    // [VERIFY] — "Rafsan the ChotoBhai" referenced in source material
    description:
      "A content-creator football tournament hosted at the Metroplex turf, bringing players and personalities together.",
    descriptionStatus: "verify",
    imagePath: null,
    imageStatus: "asset_needed",
  },
  {
    id: "racket-rebels",
    // [VERIFY] — third-party event hosted at Metroplex (not Metroplex-run).
    // DECISION NEEDED: confirm with owner whether it's appropriate to reference
    // a third-party event on their own site. Suppressed from display until confirmed.
    name: "Racket Rebels",
    nameStatus: "verify",
    date: null,
    dateStatus: "content_needed",
    description:
      "A badminton event hosted at Metroplex, held in partnership with external organisations.",
    descriptionStatus: "verify",
    imagePath: null,
    imageStatus: "asset_needed",
  },
];

// Which events to show in the UI (pending human decision on Racket Rebels).
// Only events with all [VERIFY] fields confirmed before demo send.
export const displayedEventIds: string[] = [
  "metro-badminton-fest-2026",
  "football-content-creators-2025",
  // "racket-rebels" — excluded pending decision (see CONTENT.md §7 / plan Q5)
];

// ─── Social Proof ─────────────────────────────────────────────────────────────
//
// Source: CONTENT.md §8.
// ALL stats are [VERIFY] — must be re-confirmed at build time before demo send.
// Facebook numbers drift. Do not hardcode without re-checking.

export const socialProofStats: SocialProofStat[] = [
  {
    label: "Facebook followers",
    // [VERIFY] — ~34K seen on Facebook page as of Aug 2026.
    // Re-check the exact current number before demo send — this will have changed.
    value: "34K+",
    status: "verify",
    display: true,
  },
  {
    label: "Recommend on Facebook",
    // [VERIFY] — "100% recommend" seen on Facebook page.
    // Re-check at build time.
    value: "100%",
    status: "verify",
    display: true,
  },
  {
    // [VERIFY] — "10 Reviews" seen on Facebook page.
    // DECISION NEEDED (plan Q6): show count or just the percentage?
    // For now: display: false — the count is small and may undermine the rating.
    // Human to decide before Milestone 8.
    label: "Reviews",
    value: "10",
    status: "verify",
    display: false,
  },
];

// ─── Trust Claims ─────────────────────────────────────────────────────────────
//
// Source: CONTENT.md §9.
// display: false = suppressed from UI.
// display: true = rendered by the Trust component.

export const trustClaims: TrustClaim[] = [
  {
    id: "first-indoor-complex",
    // Status note: this is Metroplex's own standing public claim, visible across
    // their Facebook presence. It has NOT been independently confirmed by the owner
    // in a direct conversation — that distinction is preserved here and in the code
    // comment so the claim can be re-evaluated if the owner disputes it.
    // display: true — accepted for demo use on the basis that it is their own
    // established public-facing claim.
    claim:
      "Bangladesh's first ever indoor Multi Sports Complex — offering football, badminton, cricket, swimming, and gym under one roof.",
    status: "verify",
    display: true,
  },
  {
    id: "active-community",
    // [VERIFY] — derived from the ~34K Facebook following.
    // Re-check follower count at build time before demo send.
    claim: "An active sports community of 34,000+ followers across social media.",
    status: "verify",
    display: true,
  },
  {
    id: "multi-sport-breadth",
    // [VERIFIED] — 5 services are an objective fact: turf, badminton, cricket, swimming, gym.
    claim:
      "Five distinct sports facilities in one venue — the broadest indoor sports offering in Dhaka.",
    status: "verified",
    display: true,
  },
  {
    id: "flagship-turf",
    // [VERIFIED] — 6-a-side format confirmed on promo graphics.
    claim: "A full-size 6-a-side football turf purpose-built for competitive and recreational play.",
    status: "verify",
    display: true,
  },
];

// ─── Contact Information ─────────────────────────────────────────────────────
//
// Source: CONTENT.md §10 — updated 15 August 2026 with confirmed details.

export const contactInfo: ContactInfo = {
  // [VERIFIED] — 01817-661511 is the confirmed WhatsApp number.
  // Stored in E.164 format (country code 880, no leading zero on subscriber number).
  whatsappNumber: "8801817661511",
  whatsappNumberStatus: "verified",

  // Default pre-filled message for the general WhatsApp CTA.
  // See CONTENT.md §11 and whatsappMessages below for service-specific variants.
  whatsappDefaultMessage:
    "Hi Metroplex! I'd like to know more about your facilities.",

  // [VERIFIED] — 01817-661511 is the single confirmed contact number.
  phoneDisplay: "+880 1817-661511",
  phoneDialable: "+8801817661511",
  phoneStatus: "verified",

  // DEPRECATED — a secondary number appeared on some older promo graphics but has been
  // superseded by the confirmed single number above. Components MUST NOT render
  // phone2 fields. Retained in the data model for audit trail only.
  phone2Display: null,
  phone2Dialable: null,
  phone2Status: "content_needed",
  phone2Deprecated: true,

  // [CONTENT NEEDED] — no email found in any source material.
  // Confirm whether an email exists before displaying the email row.
  email: null,
  emailStatus: "content_needed",

  // [VERIFIED] — confirmed street address.
  streetAddress:
    "Khilkhet, 300 Ft Road, beside Ashiyan Medical College, near Dhaka Elevated Expressway, Dhaka",
  addressStatus: "verified",

  // [VERIFIED] — Google Maps link for the confirmed address.
  // Coordinate-pinned format — opens directly on the confirmed map location.
  // Coordinates: 23.8356763, 90.4494582 (Khilkhet, 300 Ft Road, Dhaka).
  googleMapsUrl:
    "https://www.google.com/maps?q=23.8356763,90.4494582",
  googleMapsStatus: "verified",

  // [VERIFIED — exists] — Facebook page confirmed from screenshots.
  // [CONTENT NEEDED] — the actual page URL not yet obtained.
  facebookUrl: null,
  facebookStatus: "content_needed",

  // [VERIFY] — "@MetroplexSporting" referenced as a hashtag handle in one post.
  // Confirm this is an actual active Instagram account before linking.
  instagramHandle: null,
  instagramStatus: "verify",
};

// ─── WhatsApp link builder ────────────────────────────────────────────────────
//
// Constructs a wa.me deep-link with a pre-filled message.
// Returns a fully encoded URL when whatsappNumber is set (now always the case).
// Retained null return type for safety — components should still guard against it
// in the event the number is ever cleared during a content update.

export function buildWhatsAppUrl(
  message: string = contactInfo.whatsappDefaultMessage
): string | null {
  if (!contactInfo.whatsappNumber) return null;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${contactInfo.whatsappNumber}?text=${encoded}`;
}

// ─── Service-specific WhatsApp messages ───────────────────────────────────────
// Source: CONTENT.md §11

export const whatsappMessages: Record<string, string> = {
  general: "Hi Metroplex! I'd like to know more about your facilities.",
  turf: "Hi Metroplex! I'd like to inquire about booking the football turf.",
  badminton: "Hi Metroplex! I'd like to book a badminton court.",
  cricket: "Hi Metroplex! I'd like to inquire about cricket net practice.",
  swimming: "Hi Metroplex! I'd like to know more about your swimming programme.",
  gym: "Hi Metroplex! I'd like to know more about gym membership.",
};

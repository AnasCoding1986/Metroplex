/**
 * lib/types.ts — Shared TypeScript interfaces for Metroplex site content.
 * All content values are sourced from lib/content.ts.
 * Do not hardcode any business data in components — reference content.ts instead.
 */

// ─── Content status tags (mirrors CONTENT.md §1) ────────────────────────────

/** VERIFIED: Confirmed directly by the owner/business. Safe to ship. */
export type ContentVerified = "verified";

/** VERIFY: Sourced from Facebook / promo material. Plausible but NOT owner-confirmed.
 *  Must be re-confirmed before demo is sent. Do NOT treat as final. */
export type ContentVerify = "verify";

/** CONTENT NEEDED: No source exists yet. Section must be restructured or
 *  field omitted until real content is available. NEVER invent a value here. */
export type ContentNeeded = "content_needed";

/** ASSET NEEDED: Same as CONTENT_NEEDED but for images/video. */
export type AssetNeeded = "asset_needed";

export type ContentStatus =
  | ContentVerified
  | ContentVerify
  | ContentNeeded
  | AssetNeeded;

// ─── Services ────────────────────────────────────────────────────────────────

export type ServiceId =
  | "turf"
  | "badminton"
  | "cricket"
  | "swimming"
  | "gym";

/** Maps to CSS custom property: --accent-turf or --accent-court.
 *  Only contextual accent usage — not decorative. */
export type ServiceAccent = "turf" | "court" | "none";

export interface Service {
  id: ServiceId;
  name: string;
  /** Short name for compact display contexts (e.g., nav, labels) */
  shortName: string;
  /** One-sentence description of what the service is. No pricing, no hours. */
  description: string;
  descriptionStatus: ContentStatus;
  /** Path relative to /public. Null = [ASSET NEEDED], renders ImagePlaceholder. */
  imagePath: string | null;
  imageAlt: string;
  imageStatus: ContentStatus;
  /** The contextual accent color for this service, if any. */
  accent: ServiceAccent;
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

export interface GalleryImage {
  id: string;
  /** Path relative to /public. Null = omit from gallery (not shown in demo). */
  src: string | null;
  alt: string;
  /** Whether this image should span wider in the mixed-size grid. */
  wide: boolean;
  category: ServiceId | "venue" | "events";
  status: ContentStatus;
}

// ─── Events ──────────────────────────────────────────────────────────────────

export interface EventEntry {
  id: string;
  name: string;
  nameStatus: ContentStatus;
  /** Human-readable date string. Null if unconfirmed. */
  date: string | null;
  dateStatus: ContentStatus;
  description: string;
  descriptionStatus: ContentStatus;
  /** Image for this event (optional). */
  imagePath: string | null;
  imageStatus: ContentStatus;
}

// ─── Social Proof ────────────────────────────────────────────────────────────

export interface SocialProofStat {
  label: string;
  value: string;
  status: ContentStatus;
  /** If true, this stat should be displayed. If false (e.g., too uncertain),
   *  it is suppressed from the UI regardless of the value. */
  display: boolean;
}

// ─── Trust Claims ─────────────────────────────────────────────────────────────

export interface TrustClaim {
  id: string;
  claim: string;
  status: ContentStatus;
  /** If false, do NOT render this claim — unverified and too risky. */
  display: boolean;
}

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface ContactInfo {
  /** Confirmed WhatsApp number in E.164 format (e.g., "8801XXXXXXXXX").
   *  Null = [CONTENT NEEDED]. CTA is disabled / flagged in dev until confirmed. */
  whatsappNumber: string | null;
  whatsappNumberStatus: ContentStatus;

  /** Pre-filled default WhatsApp message text (URL-encode before use). */
  whatsappDefaultMessage: string;

  /** Primary display phone number (formatted for display). */
  phoneDisplay: string | null;
  phoneDialable: string | null; // E.164 for tel: links
  phoneStatus: ContentStatus;

  /** Secondary phone number — deprecated: true means components must NOT render it.
   *  Retained in the data model for audit purposes only. */
  phone2Display: string | null;
  phone2Dialable: string | null;
  phone2Status: ContentStatus;
  /** If true, this number is deprecated and must not be rendered anywhere. */
  phone2Deprecated: boolean;

  email: string | null;
  emailStatus: ContentStatus;

  /** Full street address. Null = show "Dhaka, Bangladesh" fallback only. */
  streetAddress: string | null;
  addressStatus: ContentStatus;

  googleMapsUrl: string | null;
  googleMapsStatus: ContentStatus;

  facebookUrl: string | null;
  facebookStatus: ContentStatus;

  instagramHandle: string | null;
  instagramStatus: ContentStatus;
}

// ─── Site Metadata ────────────────────────────────────────────────────────────

export interface SiteMetadata {
  businessName: string;
  shortName: string;
  /** Hero headline. [CONTENT NEEDED] until approved copy is confirmed. */
  heroHeadline: string | null;
  /** Hero headline lines for line-by-line editorial reveal animation. */
  heroHeadlineLines?: readonly string[];
  heroHeadlineStatus: ContentStatus;
  /** One-sentence supporting copy below headline. */
  heroSubcopy: string | null;
  heroSubcopyStatus: ContentStatus;
  /** Tagline / brand descriptor. */
  tagline: string | null;
  taglineStatus: ContentStatus;
  /** Location descriptor for meta/display. */
  location: string;
  /** SEO page title */
  seoTitle: string;
  /** SEO meta description */
  seoDescription: string;
  /** OG image path (relative to /public). Null = hero image used. */
  ogImagePath: string | null;
  /** Hero image path (relative to /public). */
  heroImagePath: string | null;
  /** Hero image asset status. */
  heroImageAssetStatus: ContentStatus;
  /** Path to the logo image (relative to /public).
   *  File may not be placed yet — check logoAssetStatus before rendering.
   *  "pending_file_drop": path is known, file needs to be placed by the human. */
  logoPath: string | null;
  logoAssetStatus: ContentStatus | "pending_file_drop";
}

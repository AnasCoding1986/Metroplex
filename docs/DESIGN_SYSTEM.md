# DESIGN_SYSTEM.md — Metroplex Sporting Complex

The single visual source of truth. If code and this file disagree, this file wins. Product requirements → `PRD.md`. Rules/workflow → `AGENTS.md`. Copy/assets → `CONTENT.md`.

**Status key used throughout:** 🔒 LOCKED (do not deviate without approval) · 🔧 REFINABLE (direction is fixed, exact value may be tuned during build)

---

## 1. Creative Concept & Visual Intent

**"Arena at Dusk."** The site should feel like walking into Metroplex at night: dark structure and ceiling, bright floodlit field. Real photography carries the emotional weight — the UI exists to frame it, not compete with it. Every visual decision should be tested against: *does this let the photography and the space speak, or does it add decoration on top of it?* If it's decoration, cut it.

## 2. Brand Personality → Visual Rules

| Personality trait | Visual rule |
|---|---|
| Disciplined / athletic | Condensed, confident display type; sharp geometry, not soft/rounded |
| Sophisticated / premium | Dark canvas, high restraint, generous negative space |
| Confident / calm | One accent color used sparingly, not a rainbow of service colors |
| Editorial | Asymmetric layout breaks between symmetric grids, magazine-style image/text pairing |
| Real-world / trustworthy | Photography-led, never illustration-led; no cartoon icons standing in for real facilities |

## 3. Color System 🔒

```css
--bg-default: #0B0D0F;      /* primary canvas */
--bg-elevated: #15181B;      /* cards, raised surfaces */
--bg-elevated-2: #1C2024;    /* nav-on-scroll, modals */

--text-primary: #F5F3EE;     /* headlines, primary copy — warm off-white, not pure white */
--text-secondary: #9CA3AA;   /* supporting copy, captions */
--text-muted: #6B7178;       /* least emphasis: fine print, timestamps */

--accent-turf: #3FA34D;      /* pulled from real turf green — sparing use */
--accent-court: #3B82C4;     /* pulled from real court blue — sparing use */
--cta-whatsapp: #25D366;     /* WhatsApp brand green — CTA only, nowhere else */

--border-default: #262B30;
--overlay-scrim: rgba(11,13,15,0.55); /* text-over-image legibility scrim */
```

**Usage rules:**
- `--bg-default` is the canvas for ~90% of the page. Do not introduce additional background colors beyond the palette above.
- `--accent-turf` / `--accent-court` are used to differentiate content *categories* (e.g., turf-related content vs. court-related content) — not decoratively, not as a rotating rainbow across all 5 services. If a use of accent color doesn't communicate meaning, remove the color.
- `--cta-whatsapp` is reserved exclusively for the WhatsApp CTA. Using it anywhere else weakens its signal.
- Text on photography always sits on `--overlay-scrim` or a solid `--bg-elevated` block — never directly on unmodified image with no legibility treatment.
- No gradients between these colors. Flat fills only.

## 4. Typography 🔒 (family choices) / 🔧 (exact scale)

**Display/headline: Big Shoulders Display** (Google Fonts, via `next/font/google`). Condensed, athletic, industrial character without being the overused Bebas-Neue-on-every-gym-site default. Weights used: 600, 700.

**Body: Public Sans** (Google Fonts, via `next/font/google`). Clean, neutral grotesk with more character than Inter (which reads as "default SaaS" and is explicitly something we're avoiding). Weights used: 400, 500, 600.

*Why not Bebas Neue / Montserrat / Inter/Poppins:* these are the specific fonts that make a site read as a generic template — they're the path of least resistance, which is exactly what "Arena at Dusk" needs to avoid.

**Hierarchy:**

| Role | Font | Weight | Desktop size | Mobile size |
|---|---|---|---|---|
| Hero headline | Big Shoulders Display | 700 | clamp(2.75rem, 6vw, 5.5rem) | ~2.25rem |
| Section headline (H2) | Big Shoulders Display | 600 | clamp(2rem, 4vw, 3rem) | ~1.75rem |
| Subhead / card title (H3) | Big Shoulders Display | 600 | 1.5rem | 1.25rem |
| Body | Public Sans | 400 | 1rem, line-height 1.6 | 0.9375rem |
| Small/caption | Public Sans | 500 | 0.8125rem | 0.75rem |
| Button label | Public Sans | 600, tracked +0.02em | 0.9375rem | 0.875rem |

Letter-spacing on display type: slightly tight (-0.01em to -0.02em) at large sizes to reinforce the condensed/confident feel; do not tighten body text.

## 5. Spacing System 🔒

8px base unit: `4, 8, 16, 24, 32, 48, 64, 96, 128, 160` (px).

- Section vertical padding (desktop): 128–160px top/bottom.
- Section vertical padding (mobile): 64–96px.
- Element-level gaps (within a card, between a label and value): 8–16px.
- Never use an arbitrary value outside this scale. If a component seems to need one, that's a signal to reconsider the component, not add a one-off value.

## 6. Container / Grid System 🔧

- Max content width: 1440px, centered, with fluid outer padding (`clamp(24px, 5vw, 96px)`).
- 12-column grid at desktop (≥1024px), 4-column at mobile (<640px), 8-column tablet transition.
- Full-bleed image sections (hero, featured facility) break out of the container to viewport width; text content within them stays aligned to the grid.
- Exact breakpoints refinable during build (standard Tailwind breakpoints — 640/768/1024/1280 — are an acceptable default unless a section demands otherwise).

## 7. Border / Radius Philosophy 🔒

```css
--radius-sm: 2px;   /* buttons, tags, small chips */
--radius-md: 4px;   /* cards, images, inputs */
--radius-none: 0;    /* full-bleed sections, dividers */
```

No `radius-full`/pill shapes anywhere except a single small circular element if genuinely needed (e.g., a play-button icon on a video). No large rounded-corner "bubble cards." This is one of the clearest visual tells separating this direction from a generic template — treat it as a hard rule, not a preference.

## 8. Button System 🔒 (style) / 🔧 (exact hover values)

**Primary (WhatsApp CTA):** solid `--cta-whatsapp` fill, `--bg-default` text, `--radius-sm`, no shadow. Hover: brightness +8%, 150ms.

**Secondary (e.g., "View Services," "Call Us"):** transparent/outline, 1px `--border-default` or `--text-primary` border depending on background, text in `--text-primary`. Hover: border brightens, no fill change.

**Ghost (nav links, in-text links):** no border/background, underline-on-hover only.

Rules: no drop shadows on buttons, no gradient fills, no rounded-pill shape, button label always uppercase-tracked OR sentence case — pick one and apply consistently (recommend: sentence case, tracked +0.02em, less "loud template" than all-caps). Only one primary-style button visible per viewport at a time — competing primary CTAs dilute the WhatsApp action.

## 9. Navigation Visual System 🔧

- Fixed top nav. Transparent background over the hero, transitions to `--bg-elevated-2` with a 1px bottom border once scrolled past hero height.
- Logo left, section links center/right, WhatsApp CTA (secondary-button style, not primary-filled, to avoid competing with in-page CTAs) always visible right-most.
- Mobile: logo + hamburger, collapses to a full-height `--bg-default` overlay menu (shadcn `Sheet` primitive is appropriate here per `AGENTS.md`).
- Nav height: 72px desktop / 64px mobile. No shadow; a 1px border is enough separation once solid.

## 10. Service Presentation Principles 🔧

- 5 services must read as *distinct*, not as 5 identical card templates with swapped icons — vary at least one of: image treatment, size/emphasis, or layout position, per the anti-generic rule in `AGENTS.md`.
- No icon-in-a-circle per service. Use real photography for each service instead of iconography wherever a photo exists (per `CONTENT.md` asset status).
- Football turf (the featured/flagship service — pending `[VERIFY]` per `PRD.md` §11) gets a materially larger, standalone treatment distinct from the other 4, which can share a more compact presentation.

## 11. Photography / Image Treatment 🔒

- All hero and full-bleed imagery: subtle darkening via `--overlay-scrim` where text overlays, otherwise imagery is presented at natural contrast/saturation — **do not** apply heavy color-grading, duotone, or filter effects that would make real photography look artificial. Truth of the venue matters more than stylization.
- No image ever gets a rounded-pill mask or circular crop for a "friendly" feel — this reads as off-brand for the athletic/editorial tone. Rectangular crops with `--radius-md` at most.
- Consistent aspect ratios within any given grid (e.g., all gallery thumbnails share one ratio) — mismatched crops read as unpolished.

## 12. Gallery Visual Language 🔧

- Grid-based (not a carousel/slider as the primary pattern — carousels hide content and read as templated). A carousel is acceptable only as a secondary, optional interaction (e.g., "see more" within a lightbox), never as the default gallery presentation.
- Click/tap opens a lightbox (shadcn `Dialog`), simple fade/scale transition, no page navigation required.
- Grid should mix at least two image sizes/spans (not a uniform grid of identical squares) to avoid a flat, generated-gallery feel.

## 13. Section Composition Principles 🔒

- Alternate rhythm: a full-bleed image moment, then a contained/grid content moment, repeating — this asymmetry is what prevents the page from reading as a stack of identical template sections.
- Every section needs one clear focal point. If a section has two competing focal points, split it into two sections or cut one.
- Avoid symmetric 3-up/4-up icon-card rows as a default pattern — acceptable only where content genuinely is a flat list (e.g., contact methods), not for anything meant to feel premium (services, gallery).

## 14. Motion System 🔒 (principles/durations) / 🔧 (exact easing per-component)

```css
--duration-fast: 150ms;
--duration-base: 350ms;
--duration-slow: 600ms;
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
```

| Moment | Behavior |
|---|---|
| Page load | Hero headline + CTA fade-up, 16px translate, staggered ~80ms, `--duration-base` |
| Scroll reveal | Content fades/translates up 24px on ~15–20% viewport entry, `--duration-base`, `--ease-out` |
| Hero background | Slow continuous zoom, scale 1 → 1.05 over 8–10s, no easing (linear/continuous) |
| Hover (cards) | translateY(-4px) + slight brightness increase, `--duration-fast` |
| Hover (buttons) | Brightness/border shift only, `--duration-fast`, CSS transition — no JS needed |
| Gallery lightbox | Scale + fade in/out, `--duration-fast` |
| `prefers-reduced-motion: reduce` | All of the above disabled — content appears in final state immediately, hero zoom stops |

No scroll-jacking, no pinned/sticky storytelling sections, no cursor-follow effects, no character-by-character text reveals. One motion vocabulary reused everywhere — do not introduce a new animation pattern per section.

## 15. Responsive / Mobile Design Principles 🔒

- Design and build mobile-first — mobile is the primary audience per `PRD.md` §16, not an adapted afterthought.
- WhatsApp CTA must remain reachable within one interaction at any scroll position on mobile (a persistent nav CTA satisfies this — no separate floating action button needed unless nav CTA proves insufficient during QA).
- Tap targets ≥ 44px.
- Full-bleed hero imagery must have a mobile-appropriate crop/focal point, not simply a scaled-down desktop image.
- Hero background zoom motion may be reduced or disabled on mobile if it risks perceived jank on lower-powered devices — verify during build.

## 16. Accessibility Visual Requirements 🔒

- All text/background combinations must meet WCAG AA contrast — the dark theme with `--text-secondary` on `--bg-elevated` needs explicit verification, don't assume it passes.
- Focus-visible states required on every interactive element, styled consistently (e.g., 2px `--accent-court` outline), never removed via `outline: none` without a replacement.
- Never convey information (e.g., "featured" service) through color alone — pair with text/position.
- Alt text required on every content-meaningful image; decorative images marked appropriately.

## 17. Explicit Visual Anti-Patterns 🔒

Do not use, under any circumstance, without a documentation change first:

- Glassmorphism / frosted-glass panels
- Decorative gradients (color-to-color background fills, gradient text, gradient buttons)
- Floating abstract blobs/shapes
- Rounded-pill cards or bubble containers
- 3D or WebGL elements of any kind
- GSAP, Aceternity UI, Magic UI, or any component/effect library beyond what's approved in `AGENTS.md` §7
- Stock "AI-generated person" imagery
- Icon-in-circle service grids
- Auto-playing carousels as a primary content pattern
- Drop shadows as a default card treatment (a 1px border communicates elevation better in this dark theme)

## 18. Approved Direction vs. Avoid

| Approved | Avoid |
|---|---|
| Full-bleed night photography with a confident headline overlay | Stock gym photo with a gradient overlay and generic bold sans headline |
| Sharp-cornered, bordered cards on a dark surface | Rounded, drop-shadowed white cards floating on dark background |
| One accent color per contextual use (turf vs. court) | Each service given its own bright icon color, rainbow effect |
| Condensed athletic display type for headlines | Generic rounded sans (Poppins/Montserrat) at heavy weight for "impact" |
| Asymmetric full-bleed/contained rhythm between sections | Uniform centered container + heading + 3-icon-grid, repeated per section |
| WhatsApp green used once, meaningfully, as the CTA | WhatsApp green (or any bright color) scattered across multiple UI elements |

## 19. Design QA Checklist

Before any section is considered visually complete:

- [ ] Uses only tokens defined in this file — no arbitrary hex/px values
- [ ] No item from Section 17's anti-pattern list present
- [ ] Passes WCAG AA contrast on all text
- [ ] Focus-visible state present and consistent
- [ ] Motion respects `prefers-reduced-motion`
- [ ] Section has one clear focal point, not competing elements
- [ ] Reads as distinct from adjacent sections (not a repeated template block)
- [ ] Correct on mobile without being a naive scaled-down desktop layout

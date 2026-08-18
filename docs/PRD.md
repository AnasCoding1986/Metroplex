# PRD — Metroplex Sporting Complex Website (Phase 1: Demo)

Defines *what* this website must accomplish and *why*. Visual system → `DESIGN_SYSTEM.md`. Implementation rules → `AGENTS.md`. Copy/assets → `CONTENT.md`.

---

## 1. Project Overview

A single-page website for Metroplex Sporting Complex, an indoor multi-sports venue in Dhaka offering 6-a-side football turf, indoor badminton, cricket net practice, swimming training, and gym facilities. Metroplex currently has no website — their online presence is Facebook only.

## 2. Business / Demo Objective

This site is built speculatively, before any commission, to persuade the owner to purchase a real website engagement. It is not itself a commercial deliverable yet — it is a sales asset. Its single job is to make the owner conclude their business deserves (and can afford to pay for) a website this good.

## 3. Problem / Opportunity

- Metroplex has no website; all discovery and contact currently happens through Facebook posts and comments, which is high-friction for a new visitor and doesn't represent the venue's actual quality.
- Their existing marketing graphics (Canva-made event/promo posts) are cluttered and inconsistent, undercutting how good the physical venue and real photography actually are.
- Opportunity: real venue photography (floodlit turf, courts) is a genuine asset competitors likely don't have — a website can turn that into a premium first impression that Facebook cannot.

## 4. Target Audiences

**Primary — website visitor/customer:** A prospective player or parent in Dhaka researching where to play football, badminton, cricket, swim, or train, likely arriving via a shared link or social media, primarily on mobile. Wants to quickly understand: what's offered, what it looks like, is it legitimate/well-run, how to contact/book.

**Secondary — the demo evaluator:** The owner (business decision-maker), viewing this specifically to judge whether it's worth commissioning a real project. She is comparing this implicitly against "nothing" (current state) and against what a paid agency could deliver. Her success criteria are about perceived quality and professionalism, not conversion metrics — there's no real traffic yet.

## 5. Primary Conversion Goal

A visitor makes contact via WhatsApp (the primary CTA) with clear intent (e.g., asking about the turf or badminton court).

## 6. Secondary Goals

- Visitor calls or visits the location directly
- Visitor follows/engages with Metroplex's social channels
- Owner (secondary audience) reaches out to commission the full V2 build

## 7. Phase 1 Scope

- One single-page site, all sections on one scrollable route
- Fully responsive, mobile-first
- Static content only — no backend, no CMS, no booking system (see `AGENTS.md` Section 2 for the authoritative scope boundary)
- WhatsApp, phone, email, social, and map/location as the only contact mechanisms

## 8. Explicit Non-Goals

- Not a booking or scheduling system
- Not a payment/e-commerce flow
- Not a multi-page site (no separate `/services`, `/contact`, etc. routes in Phase 1)
- Not a CMS or admin-editable system
- Not bilingual in Phase 1 (English only — confirmed decision, not a placeholder)
- Not attempting to represent real-time availability or pricing accuracy beyond what's verified

## 9. Page / Section Requirements

| Section | Must include | Must NOT include |
|---|---|---|
| Nav | Logo, links to on-page sections, one persistent CTA | Multi-level dropdowns, unrelated pages |
| Hero | One strong image/headline communicating what Metroplex is, one primary CTA | Multiple competing CTAs, auto-playing sound |
| Services | All 5 services represented distinctly (not identical repeated cards) | Invented service details not in `CONTENT.md` |
| Featured facility | One flagship service (football turf) given deeper visual treatment | Duplicating the full services section |
| Gallery | Curated real photography across services | Stock photography standing in for the venue |
| Events/Tournaments | At least one real past event as proof of activity | Fabricated event details |
| Social proof | Real, verifiable numbers/claims only | Invented testimonials or review counts |
| Trust/Why Metroplex | Short credibility statement | Generic unverifiable claims |
| Contact | WhatsApp deep-link, phone, email (if available), location/map | A server-handled contact form (out of scope) |
| Footer | Socials, minimal legal/copyright line | New content not established elsewhere |

## 10. User Journey

1. **Arrive** (via shared link, likely mobile) → hero communicates "this is a real, premium sports venue" within seconds.
2. **Orient** → services section shows breadth (5 offerings) without overwhelming.
3. **Believe** → featured facility + gallery + social proof establish the venue is real, active, and well-regarded.
4. **Decide** → trust section answers "why here over elsewhere."
5. **Act** → contact section makes WhatsApp/call/location immediately accessible, ideally with minimal scrolling required to reach it from any point (persistent CTA in nav covers this).

## 11. Service Presentation Requirements

- All 5 services (football turf, badminton, cricket nets, swimming, gym) must be presented, each distinguishable by name and a short description of what it offers.
- Service-specific details (hours, pricing, package structure) are `[CONTENT NEEDED]` — do not display specifics not confirmed in `CONTENT.md`.
- Football turf is the flagship/featured service per the approved creative direction, based on photography strength — `[VERIFY]` with owner that this is also their actual flagship revenue service before finalizing.

## 12. Gallery Requirements

- Real Metroplex photography only, sourced from what's been shared or newly provided.
- Should represent multiple services, not just one, to reinforce breadth.
- Image selection/curation happens in `CONTENT.md`; this PRD only requires that the gallery exists and is real.

## 13. Events / Tournament Requirements

- At least one real, named past event should be referenced as proof of an active venue (e.g., a badminton tournament, football event with content creators — exact names/dates are `[VERIFY]`, sourced from their Facebook activity).
- Do not present future/upcoming events as confirmed unless a real date is provided — avoid implying live event booking capability, which is out of scope.

## 14. Social Proof / Trust Requirements

- Any follower count, review score, or "first in Bangladesh"-type claim must be sourced from real, current data, not assumed. Mark as `[VERIFY]` until confirmed against their current Facebook page at build time (numbers shift).
- "Trust" content should be a short, confident statement of differentiation — not a generic "why choose us" icon list.

## 15. Contact Requirements

- WhatsApp must be the primary CTA, using a deep link (`wa.me`) — ideally with a pre-filled message reflecting intent (e.g., inquiry about turf booking). Exact number: `[VERIFY]`.
- Phone number and any email must be sourced from verified real contact info — `[VERIFY]`.
- Location should be presented clearly (address text at minimum; map embed is a nice-to-have, not a hard requirement for Phase 1).

## 16. Mobile-First Requirements

- Given the primary audience arrives via a shared social link on mobile, the site must be designed mobile-first, not adapted from desktop after the fact.
- Primary CTA (WhatsApp) must remain easily reachable throughout the scroll on mobile (implementation detail lives in `DESIGN_SYSTEM.md`/`AGENTS.md`, but the requirement — CTA must always be one tap away — belongs here).
- Tap targets, image weight, and load time on mobile networks are hard requirements, not nice-to-haves.

## 17. Content / Asset Requirements

- All copy, service details, contact information, and photography are tracked with status (confirmed / needs verification / needed) in `CONTENT.md` — this PRD does not restate them.
- No section should ship with invented facts standing in for real ones. Where real content isn't yet available, `CONTENT.md` must flag it and a placeholder must be visually/structurally marked as such internally (not presented to the demo viewer as if final).

## 18. Success Criteria for the Demo

The demo is successful if:

- The owner's reaction is materially "this looks better than what we have" — a subjective but primary bar.
- The site loads fast and looks correct on her phone specifically (the most likely device she'll view it on).
- Every contact method actually works when tested (WhatsApp opens with correct number, phone link dials correctly, location is accurate).
- Nothing on the site is visibly wrong, broken, or obviously placeholder (lorem ipsum, missing images, broken links) at time of sending.
- No real business fact presented is inaccurate — better to omit a claim than get it wrong in front of the owner.

## 19. Future V2 Opportunities (NOT Phase 1 — reference only)

Real booking/availability system, package/pricing purchase flow, Bangla/English toggle, admin-editable content (light CMS), tournament registration, membership accounts. Not to be designed toward or scaffolded in Phase 1 — listed here only so the demo's framing to the owner can gesture at what's next without committing to building it now.

# AGENTS.md — Metroplex Sporting Complex Website

Persistent rules for any agent (Antigravity, Claude Code) working on this repo. Read this before every session. Update it when the same mistake gets corrected twice.

---

## 1. Project Context

- **Client:** Metroplex Sporting Complex (Dhaka, Bangladesh) — indoor multi-sports venue (football turf, badminton, cricket nets, swimming, gym).
- **This build:** A premium static demo website, built speculatively to persuade the owner to commission the real project. There is no existing signed contract — the site must be good enough on its own to close the deal.
- **Roles:** Antigravity = implementation engineer. Claude = strategic/creative director and reviewer. The human runs both and approves all decisions.
- **Do not treat this as a generic client website build.** Every decision should be filtered through: *would this make the owner more likely to pay for it?*

## 2. Product Scope — Phase 1 (THIS BUILD)

Single-page landing site. Nothing else.

**In scope:**
- One scrollable page, all sections on one route
- WhatsApp, phone, email, social, and location as the only "conversion" mechanisms
- Real Metroplex photography as primary visual content

**Explicitly OUT of scope — do not build, scaffold, or stub these:**
- No backend, no database, no CMS
- No authentication / accounts
- No booking or scheduling system
- No payment/checkout flow
- No contact form requiring server handling (WhatsApp deep-links substitute for this)

**V2 (future, not now):** booking calendar, package purchases, Bangla/English toggle, admin-editable content, tournament registration. Do not build toward these preemptively — no speculative abstraction "in case we need it later."

## 3. Design Direction — "Arena at Dusk"

Approved creative concept: the venue's real floodlit-at-night photography (saturated turf green / court blue against dark structure) is the brand. The site should feel like walking into the venue at night — dark canvas, bright focal moments.

Target feeling: **premium, athletic, sophisticated, confident, calm, editorial, real-world, eye-catching without being noisy.**

Full token values live in `docs/DESIGN_SYSTEM.md` — that file is authoritative for every color/spacing/type/motion value. This section is the *intent*, not the spec.

## 4. Anti-Generic Rules (hard constraints)

Do not do any of the following, even if it's the fastest default:

- AI-generated-looking layouts or generic SaaS marketing-template structure
- Glassmorphism, decorative gradients, floating blobs
- Rounded-everything (pills, bubble cards) — this project uses sharp-to-minimal radii
- 3D or WebGL of any kind
- Animation without a UX purpose ("because it looks cool")
- Generic icon-in-a-circle service grids
- Repeating the same card/section pattern 5x in a row (services must feel distinct, not templated)

If a proposed solution resembles a default Tailwind/shadcn template out of the box, it needs more art direction before it's acceptable.

## 5. Photography Rules

- Real Metroplex photography is the primary and preferred visual asset. Use it wherever available.
- **Never generate or invent business imagery** (no AI-generated "gym photos," no stock photos standing in for the actual venue) when real photography exists or can be requested.
- Never present unverified/placeholder imagery as if it depicts the actual venue. If a real asset isn't available yet, use a clearly-marked placeholder and flag it — see `docs/CONTENT.md` for asset status tracking.

## 6. Motion Rules

Restrained, intentional, smooth, performance-conscious, accessible.

- Respect `prefers-reduced-motion` — all non-essential motion must have a disabled state.
- No scroll-jacking, no complex multi-step timelines, no cursor-follow effects.
- If unsure whether an animation earns its place, default to leaving it out.

Full motion spec (durations, easing, per-element behavior) lives in `docs/DESIGN_SYSTEM.md`.

## 7. Technical Architecture

**Approved stack — do not add to this without explicit approval:**
- Next.js 15, App Router
- TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) — the only animation library
- shadcn/ui — only for genuinely needed accessible primitives (mobile nav sheet, gallery lightbox), not as a visual foundation

**Explicitly not approved:** GSAP, Aceternity UI, Magic UI, React Three Fiber/Spline, Lottie, any state management library (Zustand etc. — this site has no client state complex enough to need one). Do not add a library because it's trendy or convenient — flag the need and ask first.

**Suggested structure:**
```
/app/page.tsx, layout.tsx
/components/  (nav, hero, services, featured-facility, gallery, events, social-proof, trust, contact, footer, /ui)
/lib/content.ts        ← structured content, typed
/lib/motion-variants.ts ← shared animation variants
/public/images/
/design-tokens.json
```

## 8. Architecture Principles

- Reusable components, one responsibility each
- Strict separation of content (data) from presentation (components) — no hardcoded copy inside JSX where `lib/content.ts` should hold it
- All images through `next/image`, optimized, explicit dimensions (no CLS)
- Mobile-first responsive implementation
- Accessible by default (semantic HTML, keyboard nav, focus states, alt text)
- Performance-conscious (avoid unnecessary JS, prefer CSS transitions for simple states)

## 9. Implementation Workflow (mandatory)

**Do not build the entire website in one pass.** The process is:

1. Inspect the repo and all files in `/docs` + this file.
2. Produce an implementation plan (milestones, order, what each touches).
3. **Stop. Report the plan. Wait for approval.**
4. Implement one milestone at a time.
5. Verify that milestone (visually, responsively, no errors) before moving on.
6. Report what changed, in plain terms.
7. Wait for the next instruction before starting the next milestone.

No large, unrelated, or speculative changes bundled into a milestone. If a milestone reveals a need outside its scope, flag it — don't silently expand scope.

## 10. Decision Hierarchy

When a decision isn't obvious, resolve it in this order:

1. Approved project requirements (this file + explicit human instruction)
2. `docs/DESIGN_SYSTEM.md`
3. `docs/PRD.md`
4. `docs/CONTENT.md`
5. Existing conventions already established elsewhere in this codebase
6. Performance/accessibility best practice
7. Developer convenience (lowest priority — never trades off against 1–6)

**Never invent business facts** (prices, phone numbers, service details, testimonials, stats). If information is missing, ambiguous, or marked unverified in `CONTENT.md`, flag it clearly and ask — do not fill the gap with a plausible-sounding guess.

## 11. Quality Bar — Definition of Done

Before marking any task complete, verify:

- [ ] Visual quality matches the approved creative direction (not a generic template)
- [ ] Responsive at mobile/tablet/desktop, no overlap or horizontal scroll
- [ ] Accessible (contrast, focus states, alt text, keyboard nav)
- [ ] Performant (no obvious bloat, images optimized)
- [ ] No console errors or warnings
- [ ] No broken links or missing assets
- [ ] No invented business information anywhere
- [ ] No dependency added outside Section 7's approved list
- [ ] No placeholder content standing in for real content without an explicit flag

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Metroplex Sporting Complex

> **Where Dhaka Comes to Play.**  
> A concept website for Metroplex Sporting Complex, an indoor multi-sports arena in Khilkhet, Dhaka. This is a demo project, not the venue's official site.

---

## 🏟️ About the Project

Metroplex Sporting Complex is a dedicated indoor sports and athletic training venue featuring competitive-grade facilities:

- **6-a-Side Indoor Football Turf** (Flagship Arena — floodlit, enclosed, playable year-round)
- **Indoor Badminton Courts** (Dedicated high-contrast teal playing surface)
- **Cricket Practice Net Corridors** (Indoor run-up lanes and batting strips)
- **Swimming Training Facility** (Dedicated lanes for technique and fitness)
- **Strength & Conditioning Gym** (Power racks, free weights, and athletic conditioning floor)

---

## 🎨 Design Direction: *"Arena at Dusk"*

Built with a bespoke dark-canvas editorial design language inspired by walking into a floodlit stadium at night:

- **Deep Athletic Palette:** Saturated Pitch Green (`#00C853`) and Electric Court Blue (`#00B4D8`) focal moments against a deep obsidian backdrop (`#0A0D0F`).
- **Fluid Typography:** Scale-clamped typography powered by `Bebas Neue` for high-impact headlines, `Inter` for crisp body copy, and `Geist Mono` for geo-coordinates and metadata.
- **Intentional Motion:** Smooth Framer Motion viewport-triggered reveals, micro-interactions (underline-draw & arrow-shift), and full support for `prefers-reduced-motion`.
- **Accessible & Responsive:** Audited and optimized across mobile (`375px`, `390px`), tablet (`768px`), and desktop (`1024px`, `1440px`) viewports with $\ge 44\text{px}$ touch targets.

---

## ⚡ Tech Stack

- **Framework:** [Next.js 15+ (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Motion (Framer Motion)](https://motion.dev/)
- **UI Primitives:** Radix UI Dialog / Sheet (Accessible Mobile Nav)
- **Typography:** `next/font/google` (`Bebas Neue`, `Inter`, `Geist Mono`)
- **Optimization:** `next/image` with explicit aspect ratios, priority LCP hero image, and responsive srcset generation.

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout, metadata, SEO open-graph, fonts
│   ├── page.tsx           # Single-page landing assembly
│   └── globals.css        # Tailwind v4 theme, design tokens, fluid clamp scales
├── components/
│   ├── Nav.tsx            # Sticky header with scrolled threshold blur
│   ├── MobileNavSheet.tsx # Radix-powered accessible slide-out navigation
│   ├── Hero.tsx           # Full-bleed floodlit hero with headline & primary CTA
│   ├── Services.tsx       # Services container & section header
│   ├── ServiceTurf.tsx    # 12-col flagship turf presentation card
│   ├── ServiceGrid.tsx    # 2x2 grid for Badminton, Cricket, Pool, and Gym
│   ├── FeaturedFacility.tsx # Panoramic full-bleed strip with facility specs
│   ├── TrustMarkers.tsx   # Core standard statistics & trust metrics
│   ├── Contact.tsx        # Venue address, dialers, WhatsApp booking & maps
│   ├── Footer.tsx         # Brand info, quick links, and venue metadata
│   └── ui/                # Accessible primitives (Sheet, Dialog)
├── lib/
│   ├── content.ts         # Centralized, strictly typed content schema
│   ├── motion-variants.ts # Shared Framer Motion transitions & easing curves
│   └── utils.ts           # Class merging utilities
├── docs/                  # Product Requirements (PRD), Design System, Content specs
├── design-tokens.json     # Machine-readable token reference
└── public/
    └── images/            # High-resolution optimized venue photography & branding
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- npm, yarn, or pnpm

### Installation

```bash
# Clone repository
git clone https://github.com/AnasCoding1986/Metroplex.git

# Navigate to project directory
cd Metroplex

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

```bash
# Generate production bundle
npm run build

# Start production server
npm start
```

---

## 📍 Location & Contact

- **Address:** Khilkhet, 300 Ft Road, beside Ashiyan Medical College, near Dhaka Elevated Expressway, Dhaka, Bangladesh
- **Direct Line:** +880 1817-661511
- **Coordinates:** 23.8357° N, 90.4495° E

---

## 📄 License

Private Speculative Demo & Proprietary Assets © 2026 Metroplex Sporting Complex. All rights reserved.

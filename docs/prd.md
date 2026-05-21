# Product Requirements

> Fill this file with **what** you are building, **for whom**, and the **Figma URLs** that act as the source of truth. The agent reads this on every session via `AGENTS.md`.

## What

Implement a responsive marketing landing page for **UIFry**, a project-management SaaS. The page follows the community Figma template *SaaS Landing Page* and includes navigation, hero with product UI mockups, social proof, a product showcase carousel, testimonials, integrations, a closing CTA, and a large dashboard preview.

## For Whom

Teams evaluating a modern project-management / fintech-style SaaS platform — product managers, founders, and ops leads who want a polished, high-trust landing experience before signing up for a demo.

## Page Sections (top → bottom)

Match section order and copy to the Figma frame **SaaS Landing Page** (`node-id=1-35`). Desktop artboard is **1440×5370px**; content gutters are ~80px.

| # | Section | Figma layer | Key content |
|---|---------|-------------|-------------|
| 1 | **Navigation** | `navigation` | Logo, dropdowns (About UIFry?, Features, Resources, Company), Get Demo, Contact Sales, search |
| 2 | **Hero** | `heading` + mockups | Star rating + “Based on 10,000+ reviews”, headline, subcopy, email-style CTA row, fintech UI decorations (card, charts, transfers) |
| 3 | **Trust logos** | `rating - logos` / `Frame 26` | Partner / brand logo strip below hero |
| 4 | **Products** | `heading` + carousel | “Choose from over 10+ cutting—edge products”, See all products, horizontal product cards with hover chart state, prev/next arrows |
| 5 | **Testimonials** | `heading` + `testimonials` | “Here's what our customer has to says”, short description, Read customer stories, 2×2 testimonial cards |
| 6 | **Integrations** | `SaaS Landing Page` (integrations block) | Caption pill, “Most popular integration apps”, app icon row (active/hover states), See all apps |
| 7 | **Closing CTA** | `heading - description` + `form - CTA` | “The best in the class product for you today!”, body copy, Get a Free Demo (mirrored layout vs hero CTA) |
| 8 | **Dashboard preview** | `Desktop - 1` | Full-width product dashboard screenshot / composition |

## Functional Requirements

- **Navigation**: Sticky header on scroll; dropdown affordance on menu items (chevron); primary outline CTA + secondary text CTA; search icon (can link to `#` or noop until search exists).
- **Hero CTA**: Composite control — supporting caption (“Start work efficiently with UIFry SaaS product”) + primary button **Get a Free Demo**; treat as one focused conversion block.
- **Product carousel**: Horizontally scrollable cards (~300×380px); one card shows enriched “hover” UI (line chart); carousel prev/next controls.
- **Testimonials**: Four cards in a 2×2 grid on desktop; stack to single column on mobile.
- **Integrations**: Row of app tiles with a clear active/hover state (Figma: `app - hover/active`).
- **Assets**: Export illustrations, icons, logos, and dashboard imagery from Figma; do not recreate complex mock UIs purely in CSS unless necessary.

## Constraints

- Mobile-first responsive (**375px → 1440px+**)
- Accessibility: **WCAG 2.2 AA**, visible focus rings, keyboard navigation, skip link for main content
- **Zero hardcoded hex** in components — use tokens from `app/globals.css` (see `docs/DESIGN.md`)
- Server Components by default; `"use client"` only for carousel, mobile nav, or other interactive islands
- Bundle: do not add charting / animation libraries unless mandatory (hero/carousel visuals are static images or lightweight CSS)
- Copy: use Figma placeholder text verbatim unless product owner supplies final copy

## Out of Scope (v1)

- Working auth, billing, or app dashboard (preview is visual only)
- Real dropdown menu content / CMS
- Functional search
- Integration OAuth or live app connections

## Figma Source of Truth

| Resource | URL |
|----------|-----|
| **Main frame** (full page) | [SaaS Landing Page — node 1:35](https://www.figma.com/design/1csjeNkcaXfOH40LGuR7H8/SaaS-Landing-Page--Community-?node-id=1-35&t=VUdJH9U9VQh1wzB5-4) |
| File key | `1csjeNkcaXfOH40LGuR7H8` |
| Page | Page 1 (`0:1`) |

### Key Figma node IDs

| Section | Node ID |
|---------|---------|
| Full page | `1:35` |
| Navigation | `1:829` |
| Hero copy + CTA | `1:752` |
| Products heading | `2:944` |
| Product carousel | `2:882` |
| Testimonials heading | `2:1059` |
| Testimonials grid | `2:988` |
| Integrations block | `2:1087` |
| Closing CTA | `2:1200`, `3:161` |
| Dashboard preview | `1:899` |

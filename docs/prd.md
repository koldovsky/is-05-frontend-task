# Product Requirements

This document defines the product intent and implementation scope for the Figmaland landing page. The Figma links below are the source of truth for layout, copy, and visual details.

## What

A responsive marketing landing page for **Figmaland**, a design-collaboration SaaS positioned around fast prototyping and pricing transparency. The page implements the Figmaland community template as a production-ready Next.js 16 experience using Server Components by default, Tailwind v4 tokens from `app/globals.css`, and reusable primitives from `components/ui/`.

## For Whom

Product designers and small product teams evaluating a Figma-style collaboration tool after arriving from a marketing channel. They should be able to understand the offer from the hero, compare pricing tiers, and either open navigation items or contact the team from a responsive layout.

## Constraints

- Mobile-first responsive (375px to 1440px+)
- Accessibility: WCAG 2.2 AA, visible focus rings, keyboard navigation
- Zero hardcoded hex colors in components; use tokens from `app/globals.css`
- Server Components by default; `"use client"` only where strictly needed
- Bundle: do not add charting / animation libraries unless mandatory
- Token contract lives in `docs/DESIGN.md` and is mirrored 1:1 in `app/globals.css` under `:root` and `@theme inline`
- Primary navigation must be reachable by keyboard at every breakpoint, including the mobile burger sheet

## Figma Source of Truth

Main Figma file:
<https://www.figma.com/design/FIgNBwpXGLaGPFLyE0Jc3c/Figmaland--Business-Landing-page--Community-?node-id=65-0>

Mobile layout (frame URL with `node-id`):
<https://www.figma.com/design/FIgNBwpXGLaGPFLyE0Jc3c/Figmaland--Business-Landing-page--Community-?node-id=65-94&t=zbzuMb83QKh4ebgf-4>

Desktop layout (frame URL with `node-id`):
<https://www.figma.com/design/FIgNBwpXGLaGPFLyE0Jc3c/Figmaland--Business-Landing-page--Community-?node-id=65-122&t=zbzuMb83QKh4ebgf-4>

## Sections to Implement

- [x] **Navbar** — logo, 5 text links (Home, Product, Pricing, About, Contact), social icons, and responsive collapse to burger menu below the `md` breakpoint
- [x] **Hero** — headline, supporting copy, primary CTA, and the gradient/dark backdrop from Figma frame `65:334`
- [x] **Pricing** — 3 tiers (FREE / STANDARD / BUSINESS) at $0 / $10 / $99, 5 feature rows each, CTA buttons, and contrast treatment on the middle card from Figma frame `67:6753`
- [x] **Contact** — name, email, and message form; address, phone, and email blocks; map placeholder; and social row from Figma frame `67:7902`
- [x] **Footer** — dark footer with 3 link columns, address/phone block, and social row from Figma frame `67:9508`

Out of scope for this PR: Features 3-up section, "Fastest way to organize" promo, Newsletter CTA, Partners logo grid, and Testimonials.

## Interaction Requirements

- [x] **Mobile burger menu** — lives inside the Navbar; `"use client"` only on the disclosure component. Requirements: focus trap when open, `Esc` to close, `aria-expanded` on the trigger, `aria-controls` pointing at the panel, visible focus rings, and focus restored to the trigger on close. The mobile menu is hidden at and above the `md` breakpoint.

## Success Criteria

- `npm run lint`, `npx tsc --noEmit`, and `npm run build` all pass
- WCAG 2.2 AA: visible focus rings on every interactive element; keyboard-only walkthrough of nav, hero CTA, pricing CTA, and contact form submit works
- Zero hardcoded hex colors in `components/sections/**` and `components/ui/**`
- Burger menu passes a screen-reader pass with VoiceOver or NVDA announcing state changes

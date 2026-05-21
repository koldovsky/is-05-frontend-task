# DESIGN.md

> Agent-readable style guide. Keep in sync with `app/globals.css` — the agent reads both.

Synced from [SaaS Landing Page (Community)](https://www.figma.com/design/1csjeNkcaXfOH40LGuR7H8/SaaS-Landing-Page--Community-?node-id=1-35&t=VUdJH9U9VQh1wzB5-4) — frame `1:35`, May 2026.

## Product

- **Product type:** Dark-theme SaaS marketing landing page (fintech / project-management aesthetic)
- **Brand:** UIFry
- **Audience:** Teams evaluating project-management software; expects premium, data-rich UI previews
- **Tone:** Confident, modern, high-contrast — dark canvas with vivid green accents and large display type

## Visual Direction

- **Style:** Dark hero-first layout, decorative gradient blobs, embedded product UI mockups (cards, charts, transfers), card-based sections with generous radius
- **Motifs:** Green flame logo, star ratings, caption pills, horizontal carousels, 2×2 testimonial grid
- **Avoid:** Generic purple-gradient SaaS clichés, glassmorphism overload, light-gray-on-white low-contrast body text on dark sections

## Color Tokens

Map these to CSS variables in `app/globals.css`. Do not use raw hex in components.

| Token | Hex | Usage |
|-------|-----|--------|
| `color.primary` | `#28A263` | Primary buttons, links, caption accent, logo green |
| `color.primary.muted` | `#C0F497` | Outline button border/text (nav “Get Demo”) |
| `color.text.default` | `#F7F7F7` | Headlines and body on dark backgrounds |
| `color.text.secondary` | `#F7F7F7` at ~80% opacity | Supporting lines (use token + opacity utility) |
| `color.text.inverse` | `#FFFFFF` | Button labels, nav links on dark header |
| `color.background` | `#000000` | Page and section backgrounds |
| `color.background.elevated` | `#111111` | Cards, testimonial surfaces (approximate from mock cards) |
| `color.border` | `#C0F497` | Outline buttons, subtle dividers |
| `color.border.subtle` | `#1A1A1A` | Hairline separators (nav bottom rule) |

> Decorative ellipses/vectors in Figma use soft greens and neutrals — export as images/SVGs rather than tokenizing every gradient stop.

## Typography

| Role | Family | Weight | Size | Line height | Letter spacing | Figma reference |
|------|--------|--------|------|-------------|----------------|-----------------|
| `type.display` | KyivType Sans | 700 (Bold) | 72px | 72px | -2.16px | Hero: “Seamless solution with our magic!” |
| `type.h2` | General Sans | 600 (Semibold) | 48px | 48px | -2px | Section headings (`Heading/H4` variable) |
| `type.h3` | Inter | 600 | 24px | 32px | 0 | Product card titles |
| `type.body` | Inter | 500 (Medium) | 16px | 24px | 0 | Nav, hero subcopy, descriptions |
| `type.caption` | Inter | 500 (Medium) | 12px | 16px | 0 | CTA helper text, labels |
| `type.button` | Inter | 600 (Semi Bold) | 18px | 32px | -0.36px | “Get a Free Demo” |
| `type.button.sm` | Inter | 500 (Medium) | 16px | 24px | 0 | “Get Demo”, “See all products” |

**Font loading**

- **Inter** — body, UI, buttons (align with project `next/font` or Google Fonts)
- **KyivType Sans** — display headline only; license/load per workshop instructions
- **General Sans** — section headings; verify availability (Figma variable: `General Sans Semibold`)

Fallback until custom fonts load: `var(--font-geist-sans), system-ui, sans-serif`.

## Spacing And Radius

| Token | Value | Usage |
|-------|-------|--------|
| `space.page.x` | 80px | Desktop horizontal section padding (Figma content starts at x≈80) |
| `space.section.y` | 120–160px | Vertical rhythm between major sections (derive from y-positions in frame) |
| `space.control.x` | 24px | Primary button horizontal padding |
| `space.control.y` | 12px | Primary button vertical padding |
| `space.nav.button.x` | 14px | Nav outline button padding |
| `space.nav.button.y` | 8px | Nav outline button padding |
| `radius.button` | 12px | Hero / section primary CTAs |
| `radius.button.sm` | 8px | Nav “Get Demo” |
| `radius.card` | 16px | Product and testimonial cards |
| `radius.pill` | 9999px | Caption badges (“CAPTION”) |

## Layout

| Breakpoint | Behavior |
|------------|----------|
| **Desktop (1440px)** | Match Figma artboard: side-by-side hero (copy left, mockups right), 2×2 testimonials, full nav |
| **Tablet (~768px)** | Reduce display type; stack hero mockups below copy; 2-column testimonials |
| **Mobile (375px)** | Single column; hamburger / sheet nav; horizontal scroll for products & integrations; hero `type.display` ≈ 40px |

**Max content width:** 1280px for testimonial grid (Figma `testimonials` width); center within page gutters.

## Components

Prefer composition from `components/ui` primitives where they exist; otherwise add section-level components:

| Component | Notes |
|-----------|--------|
| `SiteHeader` | Logo, nav menus with chevrons, Get Demo (outline), Contact Sales, search |
| `HeroSection` | Rating row, display headline, body, CTA composite, decorative mockup cluster |
| `LogoStrip` | Grayscale partner logos |
| `ProductCarousel` | Client island — scroll-snap or buttons, card + hover variant |
| `TestimonialsSection` | Section header + 4 `TestimonialCard` |
| `IntegrationsSection` | Caption, heading, app icon grid, CTA |
| `ClosingCta` | Inverted CTA layout vs hero |
| `DashboardPreview` | Large static dashboard image |

**Buttons**

- **Primary:** `color.primary` fill, `color.text.inverse` label, `radius.button`
- **Outline:** `color.primary.muted` border + text, transparent fill, `radius.button.sm`
- **Ghost:** white text, no border (Contact Sales)

## Interaction States

- Every interactive element: `hover`, `focus-visible`, `disabled`, `active`
- Product cards: hover elevates to chart-preview variant (Figma `product - hover`)
- Integration tiles: `app - hover/active` scale or ring treatment
- Carousel arrows: 48×48 circular controls with icon
- Nav dropdowns: chevron rotation on `aria-expanded` (menus can be stubbed)

## Accessibility

- Target **WCAG 2.2 AA**
- Dark theme: ensure `#F7F7F7` on `#000000` for primary text; green buttons must meet contrast for white label text
- Visible `focus-visible` rings (use `color.primary.muted` or white 2px outline)
- Carousel: keyboard-operable prev/next; `aria-label` on icon-only controls
- Decorative mockups: `alt=""` if purely decorative; meaningful previews get descriptive `alt`

## Responsive Behavior

- Mobile-first implementation
- **Hero typography:** `type.display` 40px → 72px (`text-[40px]` → `text-[72px]` pattern)
- **Product + integration rows:** horizontal scroll with snap; fade edge optional
- **Testimonials:** grid → single column
- **Navigation:** collapse to sheet/drawer below `md`
- **Dashboard preview:** full-bleed image, scale down with `object-fit` / `sizes`

## Assets

Export from Figma MCP asset URLs or Figma export:

- Logo mark (green flame)
- Hero dashboard fragments (card, chart, avatars)
- Product card illustrations
- Integration app icons
- `Desktop - 1` dashboard composite
- Star rating icons, chevrons, search icon

Store under `public/` with stable paths referenced from section components.

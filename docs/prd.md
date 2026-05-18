Figma Source: https://www.figma.com/design/LcyXECRmbc26e3nsHYtdwR/MNTN---Landing-Page--Community-?node-id=1-2&t=ddat09IGW9L4l0sv-0

# Product Requirements Document (PRD)

## Product Overview

The product is a cinematic, long-scroll landing page inspired by the MNTN outdoor concept. It combines layered mountain visuals, editorial typography, and narrative content blocks to guide users through a story-first browsing experience.

Primary purpose:

- communicate a premium outdoor brand identity
- engage visitors through immersive visual storytelling
- present curated hiking content in a structured, readable format

## Audience

Target users:

- hikers
- travelers
- outdoor enthusiasts

## Goals

- deliver a visually immersive experience
- enable storytelling through scrolling
- establish a premium outdoor brand feel
- provide a responsive implementation across device sizes

## Page Structure

The page is a single-scroll experience composed of:

1. Header/Navbar
2. Hero section with layered imagery
3. Three content story sections
4. Vertical scroll/progress indicators
5. Footer with brand and link groups

## Sections

### 1. Header/Navbar

- Contains brand logo, primary navigation links, and account action.
- Sits over the hero visual layer with absolute positioning.
- Emphasizes minimal chrome so imagery and headline remain dominant.
- On smaller viewports, primary nav links collapse/hide to preserve space.

### 2. Hero Section

- Full-viewport opening scene with layered mountain images and atmospheric gradient overlays.
- Includes:
  - pre-title/tagline row with line accent
  - large editorial headline
  - scroll-down action
  - optional social rail and right-side progress rail
- Visual hierarchy prioritizes headline and image depth over UI density.

### 3. Content Story Sections

- Three alternating two-column story blocks (text + image).
- Each block includes:
  - oversized numeric index (`01`, `02`, `03`) as background motif
  - section label/tagline
  - heading
  - body copy
  - read-more link with directional icon
- Alternating layout reinforces rhythm and editorial pacing.

### 4. Scroll Indicators

- Vertical progress/anchor system labeled `Start`, `01`, `02`, `03`.
- Includes a subtle line track and active indicator segment.
- Communicates narrative progress and encourages deeper scroll engagement.

### 5. Footer

- Split layout with brand summary/copyright on the left and link groups on the right.
- Continues the dark, premium visual style with restrained accent use.
- Retains strong typographic hierarchy for quick scanning.

## Reusable Components

- `Navbar`
- `NavLink`
- `SectionTag` (line + uppercase label)
- `StoryBlock`
- `StoryNumber`
- `ReadMoreLink`
- `ScrollProgressRail`
- `FooterColumn`

## Typography Scale

- Display Serif:
  - `H1`: 75px desktop, scales down on tablet/mobile
  - `H2`: 64px desktop, responsive reduction on smaller screens
- Sans body/interface:
  - base body: 16px, generous line height for readability
  - label/tagline: 14px uppercase with letter-spacing
  - footer heading: 24px

## Spacing System

Key spacing patterns:

- container horizontal padding: 80px desktop, 32px tablet, 24px mobile
- large section spacing between story blocks
- consistent internal spacing in text blocks (tagline -> heading -> paragraph -> link)
- elevated footer spacing to create a strong page ending

## Color Palette Summary

Core palette:

- deep blue-green background (`#0B1D26`)
- white text (`#FFFFFF`)
- warm gold accent (`#FBD784`)
- layered translucent overlays for depth and atmospheric transitions

## Functional Requirements

- responsive layout for desktop, tablet, and mobile
- optimized image rendering and delivery
- semantic HTML structure (`header`, `main`, `section`, `footer`)
- accessibility support for focus, labels, and content structure
- keyboard navigation for all interactive controls
- smooth scroll behavior for in-page navigation
- reusable UI architecture with isolated section components

## Technical Stack

- Next.js App Router
- TypeScript
- TailwindCSS
- responsive design patterns
- component-based architecture

## Performance Requirements

- optimized image assets (responsive sizes, compression, modern formats where possible)
- lazy loading of below-the-fold imagery
- Lighthouse-friendly implementation
- minimal cumulative layout shift (CLS) via reserved dimensions and stable typography

## Accessibility Requirements

- `aria-label` on non-obvious interactive controls
- visible `focus-visible` states for keyboard users
- sufficient contrast for text and controls against dark backgrounds
- semantic heading structure with one `h1` and ordered subsection headings
- decorative imagery marked appropriately to reduce screen reader noise

## Responsive Layout Behavior

- Desktop: layered hero parallax feel, alternating two-column story rows.
- Tablet: hero typography scales down; story content stacks to single column.
- Mobile: tighter spacing, reduced headline sizes, simplified nav, and preserved reading flow.

## Acceptance Criteria

- Documentation clearly maps to all major Figma page regions.
- Component boundaries and reuse strategy are explicit.
- Color, typography, spacing, and responsiveness are defined for implementation.
- Accessibility and performance expectations are testable at build/review time.

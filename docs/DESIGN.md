Figma Source: https://www.figma.com/design/LcyXECRmbc26e3nsHYtdwR/MNTN---Landing-Page--Community-?node-id=1-2&t=ddat09IGW9L4l0sv-0

# Design System Documentation

## Design Principles

Visual direction:

- cinematic: layered scenery, atmospheric overlays, dramatic depth
- immersive: full-screen hero and narrative scrolling progression
- editorial: strong typographic hierarchy and long-form content rhythm
- premium outdoor aesthetic: restrained palette, textured imagery, refined accents

## Color Palette

### Background Colors

| Token | Value | Usage |
|---|---|---|
| `--color-bg-primary` | `#0B1D26` | Main page background |
| `--color-bg-shell` | `rgba(3, 18, 26, 0.8)` | Outer body/background shell |

### Text Colors

| Token | Value | Usage |
|---|---|---|
| `--color-text-primary` | `#FFFFFF` | Main body and heading text |
| `--color-text-muted` | `rgba(255, 255, 255, 0.5)` | Secondary/supporting text (copyright) |

### Accent Colors

| Token | Value | Usage |
|---|---|---|
| `--color-accent` | `#FBD784` | Section tags, link accents, hover states |

### Overlay / Utility Colors

| Token | Value | Usage |
|---|---|---|
| `--color-indicator-track` | `rgba(255, 255, 255, 0.4)` | Scroll indicator rail |
| `--color-shadow-hero` | `rgba(11, 29, 38, 0.4)` | Site wrapper depth/shadow |
| `--color-count-ghost` | `rgba(255, 255, 255, 0.1)` | Large background section numbers |

## Typography

### Font Families

- Display Serif: `"Serif Display"`, fallback `sans-serif`
- Body/Interface Sans: `"Sans Serif"`, fallback `Arial, sans-serif`

### Scale

| Style | Font | Weight | Size | Line Height | Notes |
|---|---|---|---|---|---|
| `h1` | Display Serif | 600 | 75px | 120% | Main hero headline |
| `h2` | Display Serif | 600 | 64px | 110% | Story section heading |
| `h4` | Sans | 700 | 24px | 32px | Footer column title |
| `h5` | Sans | 800 | 14px | 24px | Section label/tagline |
| `body` | Sans | 500 | 16px | 32px | Primary paragraph text |

### Type Behavior

- Display type carries narrative emphasis.
- Body copy uses wide line-height to keep readability over dark backgrounds.
- Tagline/label text uses uppercase tracking to reinforce editorial style.

## Spacing System

### Core Spacing Tokens (recommended)

| Token | Value |
|---|---|
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-30` | 120px |

### Applied Layout Spacing

- horizontal container padding:
  - desktop: 80px
  - tablet: 32px
  - mobile: 24px
- story section bottom spacing:
  - desktop: 280px
  - tablet: 200px
  - small mobile: 120px
- tagline spacing:
  - default: 32px
  - mobile: 16px
- paragraph bottom spacing:
  - default: 32px
  - mobile: 24px

## Layout System

### Desktop Width and Containers

- site shell max width: `1920px`
- content section max width: `1440px`
- hero content max width: `790px`
- text column max width in stories: `550px`

### Grid Structure

- primary content grid:
  - desktop: two columns (`1fr 1fr`) with `81px` column gap
  - tablet/mobile: single column stack
- footer grid:
  - desktop: `0.75fr 1fr`
  - mobile: single column

### Responsive Breakpoints

- `<= 991px`: type scales down, story rows stack, spacing reduces
- `<= 767px`: nav simplified, hero and content padding tightened
- `<= 479px`: compact typography/spacing and shorter imagery

## Components

### Buttons / Links

- No heavy filled CTA button in base design.
- Main interactive style is text-link plus arrow icon.
- Hover behaviors:
  - nav/links shift slightly and move to accent color
  - read-more arrow rotates to indicate forward movement

### Navbar

- Left: logo
- Center: primary nav links (`Equipment`, `About us`, `Blog`)
- Right: account action with icon

### Section Labels

- Composed of:
  - short horizontal accent rule
  - uppercase label text with increased letter spacing

### Content Blocks (Story Cards)

- Alternating media/text placement
- Background ghost number (`01`, `02`, `03`)
- Heading + supporting paragraph + link

### Indicators

- Right-side vertical index (`Start`, `01`, `02`, `03`)
- Rail + active segment indicator

## Effects

### Overlays and Gradients

- Hero overlay gradient:
  - `linear-gradient(135deg, #0B1D26, transparent 87%)` with opacity
- Section transition gradient:
  - top fade from transparent into background to blend hero -> content

### Shadows

- Wrapper shadow:
  - `28px 28px 80px rgba(11, 29, 38, 0.4)`

### Image Treatment

- Hero uses three layered mountain assets (foreground/mid/background).
- Story images use `object-fit: cover`.
- Mobile adjusts crop position to preserve key visual focus.

## Accessibility Considerations

- Keep color contrast high for body copy and links against dark layers.
- Ensure all links are keyboard focusable with visible focus states.
- Use semantic landmarks and strict heading order.
- Mark decorative hero background layers with empty alt text.

## Suggested Tailwind Design Tokens (Optional Improvement)

Recommended semantic token mapping:

- `bg-page` -> `#0B1D26`
- `text-primary` -> `#FFFFFF`
- `text-muted` -> `rgba(255,255,255,0.5)`
- `accent` -> `#FBD784`
- `overlay-strong` -> `rgba(3,18,26,0.8)`
- `indicator-track` -> `rgba(255,255,255,0.4)`

## Suggested Reusable Component Architecture (Optional Improvement)

- `components/layout/PageShell.tsx`
- `components/layout/Container.tsx`
- `components/sections/HeroSection.tsx`
- `components/sections/StorySection.tsx`
- `components/sections/FooterSection.tsx`
- `components/ui/SectionTag.tsx`
- `components/ui/ReadMoreLink.tsx`
- `components/ui/ScrollIndicator.tsx`

## Suggested Animation Strategy (Optional Improvement)

- Keep movement subtle and premium:
  - slow parallax offsets for layered hero images
  - small hover translations for text links
  - fade/slide-in for story sections on scroll
- Respect reduced-motion preferences:
  - disable parallax and heavy transforms when `prefers-reduced-motion` is active

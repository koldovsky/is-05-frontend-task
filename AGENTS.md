<!-- BEGIN:nextjs-agent-rules -->
# This Is Not the Next.js You Remember

This project uses modern Next.js App Router conventions and may differ from older examples. Check the local Next.js docs in `node_modules/next/dist/docs/` before making framework-level assumptions.
<!-- END:nextjs-agent-rules -->

# AI Workflow

Codex should support implementation with a documentation-first, component-first approach:

1. Read `docs/prd.md` and `docs/DESIGN.md` before writing code.
2. Break UI into reusable sections and shared UI primitives.
3. Build layout mobile-first, then extend to tablet and desktop breakpoints.
4. Apply Tailwind classes from design tokens (colors, spacing, type scale) instead of one-off values.
5. Add accessibility semantics and keyboard behavior as part of initial implementation, not as cleanup.
6. Refactor duplicated patterns into reusable components early.
7. Keep files focused and easy to review, with clear naming and section boundaries.

# Project Rules

- Use TypeScript everywhere.
- Use Next.js App Router (`app/` directory).
- Keep components reusable and composable.
- Use semantic HTML structure (`header`, `main`, `section`, `footer`, lists, headings).
- Use accessible interactions and visible focus treatment.
- Prefer Server Components unless interactivity is required.
- Add `"use client"` only when state, effects, browser APIs, or event-driven behavior is needed.

# Folder Structure

Recommended structure:

```text
app/
components/
components/ui/
components/sections/
lib/
public/
docs/
```

Guidance:

- `components/ui/`: Small reusable primitives (labels, links, wrappers, indicators).
- `components/sections/`: Page-level sections (hero, story row, footer columns).
- `lib/`: Helpers, constants, token maps, and typed config.
- `docs/`: Product/design documentation and architecture notes.

# Styling Rules

- TailwindCSS only.
- Use design tokens from `docs/DESIGN.md` for color, spacing, type, and elevation.
- Avoid inline styles except for rare dynamic values that cannot be expressed with Tailwind utilities.
- Keep styling mobile-first (`base -> sm -> md -> lg`).
- Prefer class reuse via component composition over repeated long class strings.

# Accessibility Rules

- Ensure keyboard navigation for all interactive elements.
- Use `focus-visible` states with clear contrast.
- Add `aria-label` where text is not explicit (icon-only links/buttons).
- Preserve semantic heading order (`h1` once, then descending hierarchy).
- Mark decorative media as non-essential (`alt=""` and `aria-hidden` when appropriate).

# Performance Rules

- Optimize images and serve responsive sizes.
- Use `next/image` for content and layered backgrounds when feasible.
- Avoid unnecessary Client Components and JavaScript-heavy effects.
- Defer non-critical assets and interactions.
- Minimize layout shift (stable dimensions, reserved image space, predictable typography).

## Available Codex Skills

This project includes local Codex skills in `.codex/skills`.

- figma-design-analysis
- design-tokens-extraction
- nextjs-landing-implementation
- responsive-tailwind-layout
- accessibility-review

Usage examples:

Use figma-design-analysis when analyzing the Figma landing page.
Use design-tokens-extraction before editing globals.css.
Use nextjs-landing-implementation when building sections.
Use responsive-tailwind-layout before final build.
Use accessibility-review before opening the PR.

## Final Checklist

Before PR:

- npm run lint
- npx tsc --noEmit
- npm run build
- verify responsive layout
- verify accessibility
- update docs/prd.md
- update docs/DESIGN.md

## Implementation status

- Landing page implemented
- Design tokens added
- Responsive layout added
- Accessible mobile navigation added

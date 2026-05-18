name: figma-design-analysis

description:
Analyze a Figma landing page design before implementation and produce clear implementation-ready documentation notes.

when to use:
- When starting a new landing page implementation from Figma.
- Before writing or refactoring UI code.
- When updating `docs/prd.md` and `docs/DESIGN.md`.

step-by-step instructions:
1. Open the Figma file and identify the main page frames to be implemented.
2. Inspect overall layout structure, section order, and visual hierarchy.
3. Document each section:
- purpose
- key elements
- content structure
- expected behavior
4. Inspect typography:
- font families
- heading/body scales
- font weights
- line heights
- letter spacing
5. Inspect color and effects:
- primary/background/text/accent colors
- gradients
- overlays
- shadows
6. Inspect spacing and layout rules:
- container widths
- paddings and margins
- gaps between elements
- section spacing rhythm
7. Inspect components and reusable patterns:
- navbar
- buttons/links
- labels
- cards/content rows
- footer link groups
8. Inspect imagery usage:
- hero layering
- content image crops
- decorative vs informative images
9. Describe responsive behavior for desktop, tablet, and mobile:
- layout changes
- typography scaling
- spacing adjustments
- visibility changes (for example nav simplification)
10. Extract candidate design tokens and reusable UI primitives.
11. Write concise analysis notes suitable for `docs/DESIGN.md` and `docs/prd.md`.
12. Do not implement or modify application code in this skill.

checklist:
- Layout and section flow documented.
- Typography scale documented.
- Color palette and effects documented.
- Spacing and container system documented.
- Reusable component patterns identified.
- Responsive behavior documented.
- Accessibility-relevant observations noted.
- Notes are ready to copy into docs.
- No implementation code written.

expected outputs:
- A structured analysis summary of the Figma design.
- A reusable component inventory.
- A draft token list (colors, type, spacing, radius, effects).
- Clear desktop/mobile behavior notes.
- Documentation-ready content for `docs/prd.md` and `docs/DESIGN.md`.

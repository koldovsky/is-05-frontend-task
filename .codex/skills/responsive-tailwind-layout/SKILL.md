name: responsive-tailwind-layout

description:
Improve responsive layout quality using mobile-first Tailwind classes while preserving Figma proportions and readability across target viewports.

when to use:
- During layout implementation and after major UI changes.
- Before final QA and production build checks.
- When resolving overflow, spacing, or breakpoint issues.

step-by-step instructions:
1. Start from mobile-first base styles.
2. Add responsive adjustments progressively using:
- `sm`
- `md`
- `lg`
- `xl`
3. Preserve desktop composition and proportions from Figma.
4. Ensure text remains readable and comfortably spaced on mobile.
5. Standardize container widths and horizontal padding across sections.
6. Standardize vertical section spacing and internal gaps.
7. Verify image behavior:
- aspect ratio
- crop focus
- scaling
8. Eliminate horizontal overflow caused by fixed widths, transforms, or oversized media.
9. Ensure navigation and footer patterns degrade cleanly on smaller viewports.
10. Test and compare layout at:
- 375px
- 768px
- 1024px
- 1440px
11. Document any intentional responsive deviations from Figma.

checklist:
- Mobile-first classes are the baseline.
- `sm`, `md`, `lg`, `xl` breakpoints are used intentionally.
- Desktop proportions remain aligned with Figma.
- Content is readable at all target widths.
- No horizontal overflow at tested breakpoints.
- Containers, gaps, and section padding are consistent.
- Key sections render correctly at 375/768/1024/1440.

expected outputs:
- A stable responsive layout across the defined breakpoints.
- Consistent Tailwind structure for containers and spacing.
- A short responsive QA summary with any follow-up fixes.

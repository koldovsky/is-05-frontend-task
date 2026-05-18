name: nextjs-landing-implementation

description:
Implement a Figma-based landing page in a Next.js App Router project using TypeScript, reusable components, semantic HTML, and accessible patterns.

when to use:
- After design analysis and token extraction are complete.
- When building or refactoring landing page sections.
- When converting approved docs into production-ready components.

step-by-step instructions:
1. Confirm design requirements from `docs/prd.md` and `docs/DESIGN.md`.
2. Use TypeScript for all component and page files.
3. Build with Next.js App Router conventions.
4. Prefer Server Components for static and content-first sections.
5. Use Client Components only when interactivity is required.
6. Split the page into section components under `components/sections`.
7. Build reusable primitives under `components/ui`.
8. Keep visual implementation close to Figma hierarchy, spacing, and typography.
9. Use `next/image` for content imagery and performance-friendly rendering.
10. Use semantic HTML:
- `header`
- `main`
- `section`
- `footer`
- proper heading order
11. Add accessibility support:
- descriptive labels
- keyboard-friendly interactions
- visible focus states
12. Keep code modular and avoid one-off duplicated markup/styles.
13. Validate build and lint status before final review.

checklist:
- TypeScript used everywhere.
- App Router structure respected.
- Server components preferred by default.
- Client components only for interaction.
- Sections split into `components/sections`.
- Reusable primitives created in `components/ui`.
- `next/image` used for images where applicable.
- Semantic HTML and accessibility applied.
- Layout and styling remain faithful to Figma.

expected outputs:
- An implemented landing page in App Router.
- Reusable section and UI component architecture.
- Accessible and maintainable TypeScript code.
- Required structure represented with these files:
- `app/page.tsx`
- `components/sections/Hero.tsx`
- `components/sections/ContentSection.tsx`
- `components/sections/Footer.tsx`
- `components/ui/Button.tsx`
- `components/ui/Container.tsx`
- `components/ui/SectionLabel.tsx`

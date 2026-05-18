name: design-tokens-extraction

description:
Convert Figma design values into reusable project tokens and map them to CSS variables and Tailwind-compatible naming.

when to use:
- After design analysis and before component implementation.
- Before editing `app/globals.css`.
- When aligning UI styles across sections and components.

step-by-step instructions:
1. Gather design values from Figma:
- colors
- typography
- spacing
- radius
- shadows
- gradients
2. Normalize values and remove duplicates.
3. Group values into token categories:
- foundation tokens (raw values)
- semantic tokens (role-based usage)
4. Prefer semantic variable names such as:
- `--background`
- `--foreground`
- `--accent`
- `--muted`
- `--surface`
5. Define additional semantic tokens as needed:
- `--border`
- `--ring`
- `--heading`
- `--overlay`
- `--shadow-soft`
6. Map typography into tokens:
- font families
- type scale sizes
- line heights
- font weights
- letter spacing
7. Map spacing into consistent steps for paddings, margins, gaps, and section rhythm.
8. Map radius and shadow values into reusable tiers (`sm`, `md`, `lg`, `xl` style tiers).
9. Map gradients into named tokens based on purpose (hero overlay, section transition, etc.).
10. Apply the token map to `app/globals.css` as CSS variables (do not hardcode one-off values in components).
11. Provide Tailwind-compatible naming guidance that aligns with semantic token roles.
12. Validate that tokens are consistent, reusable, and implementation-friendly.

checklist:
- Colors extracted and de-duplicated.
- Typography tokens defined.
- Spacing scale defined.
- Radius, shadows, and gradients tokenized.
- Semantic CSS variables proposed for `app/globals.css`.
- Tailwind-compatible naming suggested.
- Token names reflect usage intent, not raw values.
- Values are consistent across sections and components.

expected outputs:
- A structured design token table.
- A semantic CSS variable map for `app/globals.css`.
- Tailwind naming recommendations based on token roles.
- A clear list of token usage rules for implementation.

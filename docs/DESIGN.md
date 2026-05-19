# DESIGN.md

Agent-readable style guide for the Figmaland landing page. Keep this file in sync with `app/globals.css`: every token named here should have a matching CSS variable and Tailwind v4 `@theme inline` alias before UI implementation starts.

## Product

- Product type: responsive marketing landing page for a design-collaboration SaaS.
- Audience: product designers, freelancers, and small product teams comparing a Figma-style prototyping tool.
- Tone: polished, confident, approachable, and conversion-focused.

## Visual Direction

- Style: spacious marketing layout with centered hero copy, high-contrast dark sections, rounded pill CTAs, white pricing/contact cards, and simple icon-driven navigation.
- Source frames: desktop `65:122`, mobile `65:94`.
- Implemented PRD scope: Navbar, Hero, Pricing, Contact, and Footer.
- Avoid: heavy gradients beyond the hero image overlay, glassmorphism, neumorphism, dense dashboards, decorative animations, and unscoped one-off styles.

## Color Tokens

| Token                       | Hex       | Usage                                           |
| --------------------------- | --------- | ----------------------------------------------- |
| `color.primary`             | `#2091F9` | Primary buttons, pricing highlight card, icons  |
| `color.text.default`        | `#252B42` | Main headings, pricing text, dark brand text    |
| `color.text.secondary`      | `#374754` | Section subtitles, paragraph copy, contact info |
| `color.text.inverse`        | `#FFFFFF` | Text on hero image, primary buttons, dark areas |
| `color.text.form`           | `#18171D` | Contact form placeholders and compact labels    |
| `color.background`          | `#FFFFFF` | Default page background and card surfaces       |
| `color.background.dark`     | `#252B42` | Pricing section and footer background           |
| `color.background.muted`    | `#F5F5F5` | Contact form fields                             |
| `color.background.inputAlt` | `#F4F4F4` | Newsletter-style input surfaces if reused       |
| `color.border`              | `#E8E8E8` | Input borders and subtle dividers               |
| `color.border.card`         | `#DEDEDE` | Pricing card borders                            |
| `color.border.form`         | `#DDDDDD` | Contact form card border                        |

## Typography

Primary font family from Figma: Graphik.
Implementation fallback: project default (`var(--font-geist-sans)`) unless Graphik is explicitly added as a font asset.

| Style         | Family  | Weight | Size | Line Height | Letter Spacing | Usage                          |
| ------------- | ------- | ------ | ---- | ----------- | -------------- | ------------------------------ |
| `type.h1`     | Graphik | 700    | 74px | 84px        | 0.2px          | Desktop hero headline          |
| `type.h2`     | Graphik | 400    | 48px | 55px        | 0.2px          | Section headings               |
| `type.h3`     | Graphik | 700    | 20px | 28px        | 0.1px          | Card titles, form heading      |
| `type.h4`     | Graphik | 400    | 28px | 40px        | 0.2px          | Hero and section subtitles     |
| `type.body`   | Graphik | 400    | 18px | 25px        | 0.2px          | Paragraph copy                 |
| `type.small`  | Graphik | 400    | 16px | 23px        | 0.1px          | Pricing and contact info       |
| `type.link`   | Roboto  | 400    | 15px | 27px        | 0.2px          | Header/footer navigation       |
| `type.input`  | Roboto  | 400    | 15px | 16px        | 0.1px          | Contact form placeholders      |
| `type.button` | Graphik | 400    | 20px | 20px        | 0.2px          | CTA labels                     |

Mobile type scale:

- Hero headline scales down from `type.h1` to a compact mobile display size while preserving bold weight and tight center alignment.
- Section headings keep the `48px / 55px` Figma scale where space allows, then reduce only enough to prevent overflow on 375px screens.
- Body and subtitle copy stays readable at 18px+ except compact labels and nav items.

## Spacing And Radius

| Token                | Value                     | Usage                                      |
| -------------------- | ------------------------- | ------------------------------------------ |
| `radius.button`      | 35px                      | Pill CTAs and nav action buttons           |
| `radius.input`       | 39px                      | Single-line form fields                    |
| `radius.card`        | 10px                      | Pricing cards                              |
| `radius.formCard`    | 20px                      | Contact form container                     |
| `radius.media`       | 22px                      | Screenshot/video surfaces if needed        |
| `space.control.x`    | 38px                      | Horizontal button padding                  |
| `space.control.y`    | 16px to 18px              | Vertical button padding                    |
| `space.section.y`    | 100px to 150px            | Desktop section vertical rhythm            |
| `space.card.padding` | 40px                      | Pricing card internal padding              |
| `space.form.padding` | 50px horizontal, 52px top | Contact form card padding on desktop       |
| `shadow.card`        | `0 13px 19px #00000012`   | Pricing cards and contact form elevation   |

## Components

- Prefer composition from `components/ui` primitives.
- Build the page from scoped section components in `components/sections/`: `Navbar`, `Hero`, `Pricing`, `Contact`, and `Footer`.
- Use reusable primitives in `components/ui/` for Button, Input, Textarea, Card, Logo, IconLink, and MobileNavSheet.
- Primary CTA: blue pill button, white text, Graphik 20px, radius 35px, 38px horizontal padding, 16px to 18px vertical padding.
- Secondary/inverted CTA: white pill button on the blue pricing card, primary-blue text.
- Pricing card: 335px desktop width target, 10px radius, card border, card shadow, centered content, middle card uses primary-blue contrast treatment.
- Contact form: white elevated card, 20px radius, muted inputs with 39px radius for name/email and square textarea body per Figma.
- Footer: dark background, three link columns, contact row, and social icons. Keep link text white with Graphik/Roboto sizing from the design.
- Do not create one-off components if an existing primitive fits.

## Interaction States

- Every interactive element must define hover, focus-visible, disabled, loading, and error states.
- Keyboard navigation is required end-to-end.
- Navbar desktop links and social links must expose clear hover and focus-visible states without shifting layout.
- Mobile burger trigger must expose `aria-expanded`, `aria-controls`, `Esc` close behavior, focus trapping while open, and focus restoration to the trigger on close.
- Form inputs must define empty, focus, invalid, disabled, and submitted/loading states.
- Buttons should darken or lift subtly on hover, show an accessible focus ring, and preserve contrast on both blue and white variants.

## Accessibility

- Target WCAG 2.2 AA.
- Preserve visible focus rings on every interactive element.
- Avoid low-contrast muted text for primary content.
- Use semantic landmarks: `header`, `main`, `section`, `nav`, `form`, and `footer`.
- Use one page-level `h1`; all following section headings should follow a logical heading order.
- Social icons need accessible labels such as "Twitter", "Facebook", and "LinkedIn".
- Contact form fields need persistent programmatic labels, not placeholder-only labeling.
- Decorative Figma imagery should use empty alt text; meaningful map/contact imagery needs descriptive alt text or an accessible text alternative.

## Responsive Behavior

- Mobile-first.
- Use the mobile Figma frame `65:94` as the 375px reference and desktop frame `65:122` as the 1440px+ reference.
- Header collapses from desktop links/social icons into a burger menu below `md`.
- Hero stays centered, keeps the image/dark overlay treatment, and reduces headline size enough to avoid clipping on 375px screens.
- Pricing cards stack vertically on mobile, with the highlighted Standard card remaining visually distinct.
- Contact section stacks on mobile: heading, contact details/map/social content, then the form block, matching the narrow frame flow.
- Footer columns stack vertically on mobile and return to a multi-column desktop layout at larger breakpoints.

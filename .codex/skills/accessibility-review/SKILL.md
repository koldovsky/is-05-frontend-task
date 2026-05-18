name: accessibility-review

description:
Review and improve accessibility of the landing page implementation with focus on semantics, keyboard support, contrast, and labeling.

when to use:
- Before opening a PR.
- After major UI or interaction updates.
- During final QA for production readiness.

step-by-step instructions:
1. Verify semantic page structure and heading order:
- single `h1`
- logical `h2`/`h3` progression
- proper landmark elements
2. Identify interactive elements and ensure they use semantic controls (`button`, `a`, form controls).
3. Add `aria-label` where visible text is missing or unclear.
4. Check keyboard navigation:
- tab order
- reachable controls
- operable interactions without mouse
5. Add and validate `focus-visible` styles on all interactive elements.
6. Check color contrast for text, links, controls, and focus indicators.
7. Ensure buttons and links have clear, meaningful labels.
8. Replace div-only interactive patterns with semantic alternatives.
9. Review image alt strategy:
- meaningful `alt` text for informative images
- empty `alt` for decorative images
10. Re-run accessibility checks after changes and confirm no regressions.

checklist:
- Semantic headings and landmarks validated.
- Required `aria-label` attributes added.
- Keyboard navigation works end-to-end.
- `focus-visible` states are present and visible.
- Contrast is acceptable for key content and controls.
- Buttons/links have clear labels.
- No div-only interactive elements remain.
- Images use correct alt text strategy.

expected outputs:
- A prioritized accessibility findings summary.
- A list of applied fixes and remaining risks (if any).
- A final pass/fail readiness statement for PR submission.

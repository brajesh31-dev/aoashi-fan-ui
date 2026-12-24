# Bib Colors: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#a` (input, Team A)
- `#b` (input, Team B)
- `#swap` (button, Swap colors)

## Feedback to verify

- `#summary` (span)
- `#bibs` (div)
- `#home` (div)
- `#away` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose MATCHING COLORS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native color controls, text summary and status independently of color. Verify accessible visual contrast manually after overriding colors; no ratio calculation.

Try the actual sequence: Set first #365183 to match second: MATCHING COLORS. Set second #ffdb62, Swap first becomes #ffdb62. Equal hex detection is not visual contrast analysis. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

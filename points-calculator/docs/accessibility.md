# Points Calculator: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#wins` (input, Wins)
- `#draws` (input, Draws)
- `#losses` (input, Losses)

## Feedback to verify

- `#summary` (span)
- `#points` (div)
- `#played` (div)
- `#status` (p, role=status)

In the sample, `#points` must expose 14 points. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labeled number fields, visible validation summary and arithmetic output. Distinguish invalid from valid zero.

Try the actual sequence: Initial 3 wins, 2 draws, 1 loss gives 11 points and 6 matches. Four wins gives 14 and 7. Losses -1 or blank invalid. Set all zero valid zero. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

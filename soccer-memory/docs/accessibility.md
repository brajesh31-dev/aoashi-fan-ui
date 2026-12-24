# Soccer Memory: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#reset` (button, Restart game)

## Feedback to verify

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 PAIRS · 1 MOVES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Numbered native buttons gain revealed symbol in aria-label. Matched buttons disabled; attempted focus restoration may fail on disabled element, use Tab onward.

Try the actual sequence: Click Card 1 and Card 6: Ball pair 1/4, one move. Click mismatched cards and observe increment then next selection clears mismatch. Restart returns zero; deck not randomized. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

# Highlight Arrangement: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#undo` (button, Undo order)

## Feedback to verify

- `#summary` (span)
- `#highlights` (div)
- `#status` (p, role=status)

In the sample, `#highlights .row:first-child` must expose 1. Team passUp Team passDown Team pass. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named direction buttons, boundary disabled and ordered visible text. Redraw replaces nodes; check next Tab. Count always four.

Try the actual sequence: Up Team pass moves to first and whistle second. Down Team pass moves back. Undo restores Team pass first, another Undo restores original. No delete or add. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

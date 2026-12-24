# Passing Grid: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#undo` (button, Undo last point)
- `#reset` (button, Clear route)

## Feedback to verify

- `#summary` (span)
- `#pitch` (svg)
- `#nodes` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1 LINKS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Six native Point buttons supplement SVG; count is textual and Undo disabled only when route empty. Do not infer which point chosen from color alone.

Try the actual sequence: Click Point 1 and 4: one link. Click 4 again: unchanged. Return Point 1: two links (revisit accepted). Undo to one then Reset to zero and Undo disabled. Single selected point still reports zero links. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

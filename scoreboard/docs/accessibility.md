# Scoreboard: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#home` (button, Home goal)
- `#away` (button, Away goal)
- `#undo` (button, Undo goal)
- `#reset` (button, Reset score)

## Feedback to verify

- `#summary` (span)
- `#score` (div)
- `#history` (div)
- `#status` (p, role=status)

In the sample, `#score` must expose 1 : 0. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named event buttons, visible score and ordered textual history. No arbitrary score editing, undo only last event.

Try the actual sequence: Home then Away gives 1 : 1. Home again gives 2 : 1. Undo leaves 1 : 1 with two rows, Reset clears both score and history and disables Undo. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

# Station Schedule: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#station` (select, Station); options: Passing cones, Board discussion, Kit pickup
- `#slot` (select, Slot); options: 09:00, 09:15, 09:30
- `#assign` (button, Assign station)

## Feedback to verify

- `#summary` (span)
- `#slots` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2/3 BOOKED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native selects, named Remove by slot and conflict status; summary counts booked times. This is not a synced calendar.

Try the actual sequence: Assign initial Passing cones at 09:00. Choose 09:15, repeat same station: rejected. Choose Kit pickup and assign, two booked. Remove 09:00, then original station can be assigned elsewhere. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

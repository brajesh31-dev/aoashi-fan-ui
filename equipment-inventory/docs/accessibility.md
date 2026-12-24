# Equipment Inventory: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#item` (select, Equipment); options: Ball, Cone, Bib
- `#issue` (button, Reserve one)
- `#return` (button, Return one)

## Feedback to verify

- `#summary` (span)
- `#stock` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 16 AVAILABLE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native selector, named action buttons, each row count/maximum and total. Disabled controls enforce stock bounds; do not bypass programmatically.

Try the actual sequence: Issue Ball once: 16 available, Return enabled. Return: 17; Return disabled. Issue Ball four times: Ball zero and Issue disabled; select Cone still enabled. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

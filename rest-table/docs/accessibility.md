# Rest Table: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#table` (select, Table); options: Gate, Bench, Clubhouse
- `#count` (input, Bottles to place)
- `#place` (button, Set quantity)

## Feedback to verify

- `#summary` (span)
- `#tables` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 8 BOTTLES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native table select and number field, visible count by location and total; status on invalid. No duplicate row because object key unique.

Try the actual sequence: Place default four at Gate, select Bench Place ⇒ eight. Set Gate two Place ⇒ six total. Invalid 31 or blank leaves six. Zero clears selected table count. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

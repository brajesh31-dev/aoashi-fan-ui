# League Table: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#sort` (select, Sort by); options: Points, Goals, Goal difference, Club name

## Feedback to verify

- `#summary` (span)
- `#table` (table)
- `#status` (p, role=status)

In the sample, `#summary` must expose SORTED BY GF. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native sort and actual HTML table; summary uses metric keys. Table ordering is visible regardless of colors; test narrow width.

Try the actual sequence: Initial PTS North first. GF West first, GD East first, name East first. Each sort preserves three original records. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

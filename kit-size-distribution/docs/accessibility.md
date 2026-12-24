# Kit Size Distribution: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#s` (input, Small)
- `#m` (input, Medium)
- `#l` (input, Large)

## Feedback to verify

- `#summary` (span)
- `#sizes` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 14 KITS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native range fields support arrows; each bar has textual size/count. Read count rather than color or visual length alone.

Try the actual sequence: Initial 3,5,2 total ten. L six total fourteen, L bar 42.857% approximately. Set all zero total zero and all bars width zero. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

# Club Budget: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#budget` (input, Budget tokens)
- `#gear` (input, Equipment)
- `#travel` (input, Travel)
- `#print` (input, Printing)

## Feedback to verify

- `#summary` (span)
- `#balance` (div)
- `#allocation` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose OVER BUDGET. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native numeric fields, visible warning and signed balance. Fictional tokens not actual currency; do not infer purchasing power.

Try the actual sequence: Initial budget 100 with 25,30,15 allocated yields 30 tokens. Gear 80 gives spend125 and −25 balance; OVER BUDGET. Invalid gear 501 shows dash. Budget 0 and allocations 0 valid. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

# Substitution Queue: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#reserve` (select, Reserve); options: Ren, Hiro, Jin
- `#add` (button, Queue player)
- `#complete` (button, Complete first)

## Feedback to verify

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

In the sample, `#status` must expose Hiro completed. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native reserve selection and named Move up controls; first disabled. Rebuilt dynamic buttons may lose focus; inspect next Tab. Status text identifies completed name.

Try the actual sequence: Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

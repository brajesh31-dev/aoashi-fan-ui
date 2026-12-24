# Role Tally: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#clear` (button, Clear slots)

## Feedback to verify

- `#summary` (span)
- `#roles` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 5/5 SLOTS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named plus/minus buttons show role and disabled boundary. Redraw replaces buttons; verify Tab after activation. Summary counts occupied slots, not people.

Try the actual sequence: Reduce Defence to one then increase Attack to two. Full count is five and all plus controls disabled. Clear then attempt Minus at zero. Add Keeper twice, count two; this widget does not enforce a keeper-specific cap. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

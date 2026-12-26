# Role Tally: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Transfer a fictional Defence slot to Attack.

Expected result: `#summary` contains `5/5 SLOTS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/role-tally.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=role-tally node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named plus/minus buttons show role and disabled boundary. Redraw replaces buttons; verify Tab after activation. Summary counts occupied slots, not people.

A reliable reproduction uses this sequence: Reduce Defence to one then increase Attack to two. Full count is five and all plus controls disabled. Clear then attempt Minus at zero. Add Keeper twice, count two; this widget does not enforce a keeper-specific cap.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No identities, tactical or real selection service, or export.

**Model-specific diagnosis:** The shared five-slot cap and nonnegative counts are implemented by disabled native plus/minus buttons. A consumer must preserve actual disabled semantics and not manually invoke handlers or synthetic dispatch that defeats disabled actions. Clear is not undoable.

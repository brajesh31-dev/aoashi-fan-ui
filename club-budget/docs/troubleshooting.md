# Club Budget: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Increase sample gear allocation beyond available fictional tokens.

Expected result: `#summary` contains `OVER BUDGET`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/club-budget.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=club-budget node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native numeric fields, visible warning and signed balance. Fictional tokens not actual currency; do not infer purchasing power.

A reliable reproduction uses this sequence: Initial budget 100 with 25,30,15 allocated yields 30 tokens. Gear 80 gives spend125 and −25 balance; OVER BUDGET. Invalid gear 501 shows dash. Budget 0 and allocations 0 valid.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No financial transactions, advice, real budget or export.

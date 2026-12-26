# Soccer Memory: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Reveal fixed matching Ball pair.

Expected result: `#summary` contains `1/4 PAIRS · 1 MOVES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/soccer-memory.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=soccer-memory node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Numbered native buttons gain revealed symbol in aria-label. Matched buttons disabled; attempted focus restoration may fail on disabled element, use Tab onward.

A reliable reproduction uses this sequence: Click Card 1 and Card 6: Ball pair 1/4, one move. Click mismatched cards and observe increment then next selection clears mismatch. Restart returns zero; deck not randomized.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No audio, score service, timing or export.

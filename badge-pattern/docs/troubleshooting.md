# Badge Pattern: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Apply two colors to first two stitches.

Expected result: `#summary` contains `2/25 STITCHES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/badge-pattern.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=badge-pattern node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named stitch buttons include slot and color; focus restored after redraw. Color supplemented by position and accessible label. This is visual pixel art.

A reliable reproduction uses this sequence: Click Stitch 1 empty with default gold (one). Choose indigo and Stitch 2 empty (two). Replace stitch 1 with indigo, still two. Choose empty and clear one, then Clear all.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No official badge, embroidery production, or export.

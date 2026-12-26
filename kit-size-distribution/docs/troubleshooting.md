# Kit Size Distribution: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Increase imaginary large jersey count to six.

Expected result: `#summary` contains `14 KITS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/kit-size-distribution.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=kit-size-distribution node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native range fields support arrows; each bar has textual size/count. Read count rather than color or visual length alone.

A reliable reproduction uses this sequence: Initial 3,5,2 total ten. L six total fourteen, L bar 42.857% approximately. Set all zero total zero and all bars width zero.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No sizing advice, apparel ordering or export.

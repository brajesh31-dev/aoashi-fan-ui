# Bib Colors: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set home color equal to away color and inspect warning.

Expected result: `#summary` contains `MATCHING COLORS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/bib-colors.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=bib-colors node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color controls, text summary and status independently of color. Verify accessible visual contrast manually after overriding colors; no ratio calculation.

A reliable reproduction uses this sequence: Set first #365183 to match second: MATCHING COLORS. Set second #ffdb62, Swap first becomes #ffdb62. Equal hex detection is not visual contrast analysis.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, official equipment, or color accessibility certification.

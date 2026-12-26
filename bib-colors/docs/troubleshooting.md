# Bib Colors: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set home color equal to away color and inspect warning.

Expected result: `#summary` contains `MATCHING COLORS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/bib-colors.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=bib-colors node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color controls, text summary and status independently of color. Verify accessible visual contrast manually after overriding colors; no ratio calculation.

A reliable reproduction uses this sequence: Set first #365183 to match second: MATCHING COLORS. Set second #ffdb62, Swap first becomes #ffdb62. Equal hex detection is not visual contrast analysis.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, official equipment, or color accessibility certification.

**Model-specific diagnosis:** Equality is exact current native hex string equality, not perceived difference, luminance/contrast ratio or safety certification. Swap exchanges the two values, and matching remains selected; no rejection or automatic replacement is imposed.

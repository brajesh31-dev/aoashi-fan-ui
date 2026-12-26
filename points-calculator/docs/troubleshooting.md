# Points Calculator: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Change wins to four while retaining two draws.

Expected result: `#points` contains `14 points`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/points-calculator.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=points-calculator node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native labeled number fields, visible validation summary and arithmetic output. Distinguish invalid from valid zero.

A reliable reproduction uses this sequence: Initial 3 wins, 2 draws, 1 loss gives 11 points and 6 matches. Four wins gives 14 and 7. Losses -1 or blank invalid. Set all zero valid zero.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real standings or rules certification, external data or export.

**Model-specific diagnosis:** All three native fields must be nonblank integers 0–90 independently. A valid total can exceed 90 matches because there is no aggregate cap. The visible #summary becomes INVALID and #played empty on invalid, while #points is —; #status is not updated by this model.

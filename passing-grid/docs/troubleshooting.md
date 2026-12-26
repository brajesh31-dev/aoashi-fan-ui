# Passing Grid: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Join two decorative field points.

Expected result: `#summary` contains `1 LINKS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/passing-grid.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=passing-grid node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Six native Point buttons supplement SVG; count is textual and Undo disabled only when route empty. Do not infer which point chosen from color alone.

A reliable reproduction uses this sequence: Click Point 1 and 4: one link. Click 4 again: unchanged. Return Point 1: two links (revisit accepted). Undo to one then Reset to zero and Undo disabled. Single selected point still reports zero links.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export or tactical navigation, only a fictional SVG diagram.

**Model-specific diagnosis:** A first point has zero links but enables Undo because one route point exists. Immediate duplicate suppressed, later revisit allowed; reset clears all route points. The SVG includes its fixed center line as well as generated route segments, so count actual highlighted route links rather than every SVG line.

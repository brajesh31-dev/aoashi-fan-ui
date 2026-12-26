# League Table: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Sort fictional clubs descending by goals for.

Expected result: `#summary` contains `SORTED BY GF`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/league-table.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=league-table node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native sort and actual HTML table; summary uses metric keys. Table ordering is visible regardless of colors; test narrow width.

A reliable reproduction uses this sequence: Initial PTS North first. GF West first, GD East first, name East first. Each sort preserves three original records.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No actual league data, results submission, export or live standings.

**Model-specific diagnosis:** Sorting numeric columns uses descending values then alphabetical name; the source array remains intact because it sorts a cloned array. The visible summary reports sort key, not actual first team: assert table row contents as well. No refreshed league feed.

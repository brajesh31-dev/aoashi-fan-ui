# Scoreboard: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add both teams’ goals and undo the most recent away entry.

Expected result: `#score` contains `1 : 0`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/scoreboard.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=scoreboard node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named event buttons, visible score and ordered textual history. No arbitrary score editing, undo only last event.

A reliable reproduction uses this sequence: Home then Away gives 1 : 1. Home again gives 2 : 1. Undo leaves 1 : 1 with two rows, Reset clears both score and history and disables Undo.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No match feed, actual results, betting, export or persistence.

**Model-specific diagnosis:** The score is derived from actual event history, not independently editable numeric totals; no cap is enforced in current source. Reset clears the entire event list and disables Undo, without restore-history. No actual sporting result is created.

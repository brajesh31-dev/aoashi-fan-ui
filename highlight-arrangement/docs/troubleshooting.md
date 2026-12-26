# Highlight Arrangement: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Promote Team pass to first fictional highlight.

Expected result: `#highlights .row:first-child` contains `1. Team passUp Team passDown Team pass`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/highlight-arrangement.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=highlight-arrangement node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named direction buttons, boundary disabled and ordered visible text. Redraw replaces nodes; check next Tab. Count always four.

A reliable reproduction uses this sequence: Up Team pass moves to first and whistle second. Down Team pass moves back. Undo restores Team pass first, another Undo restores original. No delete or add.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real video, highlights footage, match data or export.

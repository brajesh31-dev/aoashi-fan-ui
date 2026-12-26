# Five-a-side Board: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Swap Yuma into Keeper and choose box formation while retaining five unique identities.

Expected result: `#summary` contains `5/5 UNIQUE · BOX`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/five-a-side-board.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The chapter is held source-only for v0.1.1; no replacement art or new code-only package is expected.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=five-a-side-board node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named squad buttons carry aria-pressed and focus is restored after redraw. Field buttons include role/name and allow direct swap. Native select positions are zero-based values with descriptive labels. Undo disabled on empty history.

A reliable reproduction uses this sequence: Select Yuma, assign to Keeper. Keeper is Yuma, Front is Ashito, uniqueness 5/5. Switch Box, undo shape, undo swap; Diamond and original Keeper return. Selecting the current position then assigning reports Already in this position and saves no snapshot.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, real tactical advice or persistence.

**Model-specific diagnosis:** A card selection does not snapshot the edit; a native shape change snapshots even if the UI is programmatically set to the same shape and a change event is dispatched. Reset snapshots shape/order, but not the currently selected identity, and Undo does not restore selection. The existing old source version remains historical.

# Five-a-side Board: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `five-a-side-board/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Swap Yuma into Keeper and choose box formation while retaining five unique identities.

Expected: `5/5 UNIQUE · BOX` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Yuma, assign to Keeper. Keeper is Yuma, Front is Ashito, uniqueness 5/5. Switch Box, undo shape, undo swap; Diamond and original Keeper return. Selecting the current position then assigning reports Already in this position and saves no snapshot.

Named squad buttons carry aria-pressed and focus is restored after redraw. Field buttons include role/name and allow direct swap. Native select positions are zero-based values with descriptive labels. Undo disabled on empty history.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, real tactical advice or persistence.

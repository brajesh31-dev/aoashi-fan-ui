# Five-a-side Board: embedding

After cloning the collection, serve its root over local HTTP and open `five-a-side-board/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="five-a-side-board/index.html" title="Five-a-side Board interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./five-a-side-board --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-five-a-side-board-0.1.0.tgz
```

## Separate software-only v0.1.1 candidate

The exact source JS contains named franchise character identities and CSS hardcodes fan-inspired portrait artwork. Both the graphical source and model data are preserved, but this component is excluded from the new v0.1.1 original-code-only distribution. Historical v0.1.0 source/registry records are unchanged; the new code-only candidate has independent versioning and reviewed exact contents. No v0.1.1 install command is provided for this held chapter. Historical artifacts, where they exist, are not this new software-only candidate.

For the illustrated source, HTML, CSS and JS are sibling files; keep relative paths and original asset directory intact. A software-only package is not this source layout. The script uses its companion DOM; it is not a framework package, custom element or imported runtime class, and dispatches no custom component events. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

Serve the repository via loopback HTTP; open `five-a-side-board/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 UNIQUE · BOX`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-five-a-side-board`. Keep existing illustrations in the same source paths. This held chapter is not eligible for the new code-only edition. No export, real tactical advice or persistence.

**Integration check:** A card selection does not snapshot the edit; a native shape change snapshots even if the UI is programmatically set to the same shape and a change event is dispatched. Reset snapshots shape/order, but not the currently selected identity, and Undo does not restore selection. The existing old source version remains historical.

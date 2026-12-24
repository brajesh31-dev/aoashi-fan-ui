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

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-five-a-side-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

Serve the repository via loopback HTTP; open `five-a-side-board/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 UNIQUE · BOX`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-five-a-side-board`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No export, real tactical advice or persistence.

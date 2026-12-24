# Rest Table: embedding

After cloning the collection, serve its root over local HTTP and open `rest-table/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="rest-table/index.html" title="Rest Table interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./rest-table --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-rest-table-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-rest-table@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Object maps Gate, Bench, Clubhouse to integer 0–30 bottle counts. Place replaces selected table value rather than adding. Blank/fraction/out-of-range rejected.

Serve the repository via loopback HTTP; open `rest-table/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `8 BOTTLES`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-rest-table`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No health/hydration prescription, physical planning or export.

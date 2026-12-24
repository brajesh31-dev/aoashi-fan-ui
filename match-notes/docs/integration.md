# Match Notes: embedding

After cloning the collection, serve its root over local HTTP and open `match-notes/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="match-notes/index.html" title="Match Notes interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./match-notes --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-match-notes-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-match-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Title/highlights/next strings projected via textContent into note preview. Only nonempty trimmed title gates Export; exported strings retain input whitespace. No saved record list.

Serve the repository via loopback HTTP; open `match-notes/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `ADD TITLE`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-match-notes`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. match-notes.json object {title,highlights,next}; no upload or import.

# Role Tally: embedding

After cloning the collection, serve its root over local HTTP and open `role-tally/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="role-tally/index.html" title="Role Tally interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./role-tally --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-role-tally-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-role-tally@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four name/count pairs, initial Keeper 1 Defence 2 Midfield 1 Attack 1. Sum capped at five via disabled plus controls. Minus disabled for zero. Clear resets counts to zero.

Serve the repository via loopback HTTP; open `role-tally/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 SLOTS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-role-tally`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No identities, tactical or real selection service, or export.

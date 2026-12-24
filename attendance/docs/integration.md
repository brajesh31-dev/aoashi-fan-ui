# Attendance: embedding

After cloning the collection, serve its root over local HTTP and open `attendance/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="attendance/index.html" title="Attendance interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./attendance --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-attendance-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-attendance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five named checkboxes, checked DOM flags as model; derived meter counts selected. Mark all and Clear explicitly toggle every checkbox.

Serve the repository via loopback HTTP; open `attendance/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 PRESENT`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-attendance`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No records, personal data processing or export.

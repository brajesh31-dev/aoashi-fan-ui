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

For the historical v0.1.0 GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). This is a historical reference, not a new v0.1.1 package instruction; verify actual availability before using:

```sh
npm install @brajesh31-dev/aoashi-attendance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and asset directory; do not alter its relative paths. The original Attendance runtime itself contains five existing character-name labels; excluding gallery artwork does not remove those references from executable bytes. The historical illustrated v0.1.0 source and archive remain unchanged. Exact JS/CSS v0.1.1 distribution requires separate rights-scope review for these embedded labels; no new package is asserted here. MIT does not grant rights to anime IP, names or artwork. No public npm submission or registry publication is claimed. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five named checkboxes, checked DOM flags as model; derived meter counts selected. Mark all and Clear explicitly toggle every checkbox.

Serve the repository via loopback HTTP; open `attendance/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 PRESENT`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves its complete sibling file layout and artwork. No new exact runtime archive with embedded name labels is described as approved by this guide. No records, personal data processing or export.

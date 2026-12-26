# Field Stripes: embedding

After cloning the collection, serve its root over local HTTP and open `field-stripes/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="field-stripes/index.html" title="Field Stripes interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./field-stripes --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-field-stripes-0.1.0.tgz
```

For the proposed v0.1.1 exact JS/CSS-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md). Only once the exact approved artifact is verified published, authenticate and run:

```sh
npm install @brajesh31-dev/aoashi-field-stripes@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and asset directory; do not alter its relative paths. The historical illustrated source and its v0.1.0 local archive retain the original fan-inspired art and rights notice. The separate verified v0.1.1 code-only edition preserves the exact original JS/CSS, audited original type-only declarations and required metadata/license/notices; it excludes HTML, gallery artwork, examples and other source presentation assets. Supply your own compatible DOM skeleton (matching the documented control/output selectors) and independently authorized decoration. The component archive exposes the original DOM script at `.` or `./script.js`, stylesheet at `./style.css`, and type-only selector declarations at `./types`. In the collection archive, the corresponding subpaths are `./field-stripes`, `./field-stripes/style.css` and `./field-stripes/types`. Resolve or serve the script and style in a browser with matching host markup; the type declarations are not a runtime class, constructor, framework export or auto-mount API. This GitHub Packages version was verified. No public npm submission is claimed. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Native range stripe count and direction h/v; render SVG alternating filled rectangles across 300×180 plus boundary rectangle, center line and circle.

Serve the repository via loopback HTTP; open `field-stripes/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `8 STRIPES · VERTICAL`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated v0.1.0 archive uses the complete sibling source layout. For the proposed v0.1.1 code-only archive, resolve the installed original `field-stripes.js` and `field-stripes.css` from the verified package and serve them with your own same-origin standalone host DOM; its HTML/art/example are not part of that code-only plan. Existing examples remain source documentation; the exact audited type-only selector declaration is exposed through `./types` (or `./field-stripes/types` in the umbrella package), not an auto-mount or runtime module. No actual pitch geometry or construction advice, export or physical dimensions.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-field-stripes@0.1.1`. See the [verified release inventory](../../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

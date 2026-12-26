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

## Separate software-only v0.1.1 preview

Historical v0.1.0 source/registry records are unchanged; the verified code-only preview has independent versioning and reviewed exact contents. The verified v0.1.1 payload is exact eligible original JS and CSS, vetted type-only DOM declarations and necessary package metadata and software license/notices. It contains no HTML, source illustrations, neutral artwork, named example fixtures or unrelated assets. Types are structural declarations, not runtime exports; use the published package’s documented `./types` subpath (umbrella by slug) after verifying artifact contents. The consumer supplies compatible authorized DOM markup; do not assume standalone HTML or an importable class. The source and Pages keep their existing illustrations.

The exact v0.1.1 GitHub Packages version has been verified as public; use the normal GitHub Packages authentication and this explicit version:

```sh
npm install @brajesh31-dev/aoashi-role-tally@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Public npm preparation is a separate artifact/evidence step; it is not a submission to npmjs.org. Verify actual registry availability and exact artifact integrity; no current publication is asserted.

For the illustrated source, HTML, CSS and JS are sibling files; keep relative paths and original asset directory intact. A software-only package is not this source layout. The script uses its companion DOM; it is not a framework package, custom element or imported runtime class, and dispatches no custom component events. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four name/count pairs, initial Keeper 1 Defence 2 Midfield 1 Attack 1. Sum capped at five via disabled plus controls. Minus disabled for zero. Clear resets counts to zero.

Serve the repository via loopback HTTP; open `role-tally/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 SLOTS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-role-tally`. Keep existing illustrations in the same source paths. The v0.1.1 software-only preview has no HTML or assets; supply independently authorized compatible markup and retain native handlers/disabled states. No identities, tactical or real selection service, or export.

**Integration check:** The shared five-slot cap and nonnegative counts are implemented by disabled native plus/minus buttons. A consumer must preserve actual disabled semantics and not manually invoke handlers or synthetic dispatch that defeats disabled actions. Clear is not undoable.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-role-tally@0.1.1`. See the [verified release inventory](../../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

# Field Stripes

Generate a decorative field-stripe preview using stripe count and direction.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-aoashi-field-stripes-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The verified v0.1.1 original-code GitHub Packages installation command and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-field-stripes@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source and its v0.1.0 local archive retain the original fan-inspired art and rights notice. The separate verified v0.1.1 code-only edition preserves the exact original JS/CSS, audited original type-only declarations and required metadata/license/notices; it excludes HTML, gallery artwork, examples and other source presentation assets. Supply your own compatible DOM skeleton (matching the documented control/output selectors) and independently authorized decoration. The component archive exposes the original DOM script at `.` or `./script.js`, stylesheet at `./style.css`, and type-only selector declarations at `./types`. In the collection archive, the corresponding subpaths are `./field-stripes`, `./field-stripes/style.css` and `./field-stripes/types`. Resolve or serve the script and style in a browser with matching host markup; the type declarations are not a runtime class, constructor, framework export or auto-mount API. This GitHub Packages version was verified. No public npm submission is claimed.

## Component model and actual behavior

Native range stripe count and direction h/v; render SVG alternating filled rectangles across 300×180 plus boundary rectangle, center line and circle.

### Worked walkthrough

Set eight then vertical: eight stripe rectangles plus boundary (nine rects), first width37.5. Horizontal same count first height22.5. Change range and verify count.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `8 STRIPES · VERTICAL` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native slider and direction select, summary reports count/orientation independently of geometry. Decorative preview only.

No actual pitch geometry or construction advice, export or physical dimensions. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-field-stripes@0.1.1`. See the [verified release inventory](../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

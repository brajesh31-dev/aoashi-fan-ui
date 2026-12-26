# Passing Grid

Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing historical illustrated local source archive (not the new code-only payload): `npm install --offline ./brajesh31-dev-aoashi-passing-grid-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source/registry records are unchanged; the verified code-only preview has independent versioning and reviewed exact contents. The verified v0.1.1 payload is exact eligible original JS and CSS, vetted type-only DOM declarations and necessary package metadata and software license/notices. It contains no HTML, source illustrations, neutral artwork, named example fixtures or unrelated assets. Types are structural declarations, not runtime exports; use the published package’s documented `./types` subpath (umbrella by slug) after verifying artifact contents. The consumer supplies compatible authorized DOM markup; do not assume standalone HTML or an importable class. The source and Pages keep their existing illustrations.

The exact v0.1.1 GitHub Packages version has been verified as public; use the normal GitHub Packages authentication and this explicit version:

```sh
npm install @brajesh31-dev/aoashi-passing-grid@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Public npm preparation is a separate artifact/evidence step; it is not a submission to npmjs.org. Verify actual registry availability and exact artifact integrity; no current publication is asserted.

## Component model and actual behavior

Six fixed decorative points indexed zero through five. Route array allows revisits but not immediately repeated point. Derived links count max(0,length−1); Undo pops last point, Reset clears.

### Source-specific boundary and state detail

A first point has zero links but enables Undo because one route point exists. Immediate duplicate suppressed, later revisit allowed; reset clears all route points. The SVG includes its fixed center line as well as generated route segments, so count actual highlighted route links rather than every SVG line.

### Worked walkthrough

Click Point 1 and 4: one link. Click 4 again: unchanged. Return Point 1: two links (revisit accepted). Undo to one then Reset to zero and Undo disabled. Single selected point still reports zero links.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 LINKS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Six native Point buttons supplement SVG; count is textual and Undo disabled only when route empty. Do not infer which point chosen from color alone.

No export or tactical navigation, only a fictional SVG diagram. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-passing-grid@0.1.1`. See the [verified release inventory](../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

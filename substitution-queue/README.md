# Substitution Queue

Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing historical illustrated local source archive (not the new code-only payload): `npm install --offline ./brajesh31-dev-aoashi-substitution-queue-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source/registry records are unchanged; the verified code-only preview has independent versioning and reviewed exact contents. The verified v0.1.1 payload is exact eligible original JS and CSS, vetted type-only DOM declarations and necessary package metadata and software license/notices. It contains no HTML, source illustrations, neutral artwork, named example fixtures or unrelated assets. Types are structural declarations, not runtime exports; use the published package’s documented `./types` subpath (umbrella by slug) after verifying artifact contents. The consumer supplies compatible authorized DOM markup; do not assume standalone HTML or an importable class. The source and Pages keep their existing illustrations.

The exact v0.1.1 GitHub Packages version has been verified as public; use the normal GitHub Packages authentication and this explicit version:

```sh
npm install @brajesh31-dev/aoashi-substitution-queue@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Public npm preparation is a separate artifact/evidence step; it is not a submission to npmjs.org. Verify actual registry availability and exact artifact integrity; no current publication is asserted.

## Component model and actual behavior

Array of unique reserve names in insertion order. Add rejects an already queued name. Move up swaps adjacent entries, first cannot move. Complete shifts front and reports name.

### Source-specific boundary and state detail

The JS itself reads arbitrary reserve values from supplied native select; the illustrated source HTML and its fixtures include named fictional character choices. A separate code-only consumer must supply original, authorized neutral options. The exact JS/CSS does not hardcode those names. A duplicate error status may remain visible after later successful operations; inspect current number/order of rows as model evidence.

### Worked walkthrough

Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `Hiro completed` at `#status`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native reserve selection and named Move up controls; first disabled. Rebuilt dynamic buttons may lose focus; inspect next Tab. Status text identifies completed name.

No real substitutions, match feed, export or notification. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-substitution-queue@0.1.1`. See the [verified release inventory](../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

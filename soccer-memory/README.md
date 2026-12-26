# Soccer Memory

Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-aoashi-soccer-memory-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The verified v0.1.1 original-code GitHub Packages installation command and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-soccer-memory@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source and its v0.1.0 local archive retain the original fan-inspired art and rights notice. The separate verified v0.1.1 code-only edition preserves the exact original JS/CSS, audited original type-only declarations and required metadata/license/notices; it excludes HTML, gallery artwork, examples and other source presentation assets. Supply your own compatible DOM skeleton (matching the documented control/output selectors) and independently authorized decoration. The component archive exposes the original DOM script at `.` or `./script.js`, stylesheet at `./style.css`, and type-only selector declarations at `./types`. In the collection archive, the corresponding subpaths are `./soccer-memory`, `./soccer-memory/style.css` and `./soccer-memory/types`. Resolve or serve the script and style in a browser with matching host markup; the type declarations are not a runtime class, constructor, framework export or auto-mount API. This GitHub Packages version was verified. No public npm submission is claimed.

## Component model and actual behavior

Fixed deck of eight symbols, two temporary revealed indices, matched Set and moves. Second distinct card increases move count; match adds indices and clears first; mismatch clears on next selection. Reset restores fixed deck.

### Worked walkthrough

Click Card 1 and Card 6: Ball pair 1/4, one move. Click mismatched cards and observe increment then next selection clears mismatch. Restart returns zero; deck not randomized.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1/4 PAIRS · 1 MOVES` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Numbered native buttons gain revealed symbol in aria-label. Matched buttons disabled; attempted focus restoration may fail on disabled element, use Tab onward.

No audio, score service, timing or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-soccer-memory@0.1.1`. See the [verified release inventory](../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

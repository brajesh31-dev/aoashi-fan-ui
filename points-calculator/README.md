# Points Calculator

Calculate league points using sample wins, draws and losses with whole-number validation.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-points-calculator-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-points-calculator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Three integer inputs 0–90 inclusive; blank invalid. Points equal wins×3 + draws, played equals sum. Invalid clears played and displays dash for points.

### Worked walkthrough

Initial 3 wins, 2 draws, 1 loss gives 11 points and 6 matches. Four wins gives 14 and 7. Losses -1 or blank invalid. Set all zero valid zero.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `14 points` at `#points`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native labeled number fields, visible validation summary and arithmetic output. Distinguish invalid from valid zero.

No real standings or rules certification, external data or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

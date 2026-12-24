# Club Budget

Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-club-budget-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-club-budget@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Budget and three allocation integers 0–500. Invalid clears outputs and marks INVALID. Sum gear/travel/print, balance budget minus sum, negative balance warns but remains displayed.

### Worked walkthrough

Initial budget 100 with 25,30,15 allocated yields 30 tokens. Gear 80 gives spend125 and −25 balance; OVER BUDGET. Invalid gear 501 shows dash. Budget 0 and allocations 0 valid.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `OVER BUDGET` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native numeric fields, visible warning and signed balance. Fictional tokens not actual currency; do not infer purchasing power.

No financial transactions, advice, real budget or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

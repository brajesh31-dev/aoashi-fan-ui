# Rest Table

Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-rest-table-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-rest-table@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Object maps Gate, Bench, Clubhouse to integer 0–30 bottle counts. Place replaces selected table value rather than adding. Blank/fraction/out-of-range rejected.

### Worked walkthrough

Place default four at Gate, select Bench Place ⇒ eight. Set Gate two Place ⇒ six total. Invalid 31 or blank leaves six. Zero clears selected table count.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `8 BOTTLES` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native table select and number field, visible count by location and total; status on invalid. No duplicate row because object key unique.

No health/hydration prescription, physical planning or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

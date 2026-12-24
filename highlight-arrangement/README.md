# Highlight Arrangement

Arrange fictional match-event cards in reading order, move cards up or down and undo changes.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-highlight-arrangement-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-highlight-arrangement@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Array of four fixed event strings with history snapshots. Up/down adjacent swap, boundary button disabled; Undo restores previous array.

### Worked walkthrough

Up Team pass moves to first and whistle second. Down Team pass moves back. Undo restores Team pass first, another Undo restores original. No delete or add.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1. Team passUp Team passDown Team pass` at `#highlights .row:first-child`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named direction buttons, boundary disabled and ordered visible text. Redraw replaces nodes; check next Tab. Count always four.

No real video, highlights footage, match data or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

# Five-a-side Board

Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-five-a-side-board-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-five-a-side-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

### Worked walkthrough

Select Yuma, assign to Keeper. Keeper is Yuma, Front is Ashito, uniqueness 5/5. Switch Box, undo shape, undo swap; Diamond and original Keeper return. Selecting the current position then assigning reports Already in this position and saves no snapshot.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `5/5 UNIQUE · BOX` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named squad buttons carry aria-pressed and focus is restored after redraw. Field buttons include role/name and allow direct swap. Native select positions are zero-based values with descriptive labels. Undo disabled on empty history.

No export, real tactical advice or persistence. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

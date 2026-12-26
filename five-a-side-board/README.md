# Five-a-side Board

Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing historical illustrated local source archive (not the new code-only payload): `npm install --offline ./brajesh31-dev-aoashi-five-a-side-board-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

The exact source JS contains named franchise character identities and CSS hardcodes fan-inspired portrait artwork. Both the graphical source and model data are preserved, but this component is excluded from the new v0.1.1 original-code-only distribution. Historical v0.1.0 source/registry records are unchanged; the new code-only candidate has independent versioning and reviewed exact contents. No v0.1.1 install command is provided for this held chapter. Historical artifacts, where they exist, are not this new software-only candidate.

## Component model and actual behavior

Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

### Source-specific boundary and state detail

A card selection does not snapshot the edit; a native shape change snapshots even if the UI is programmatically set to the same shape and a change event is dispatched. Reset snapshots shape/order, but not the currently selected identity, and Undo does not restore selection. The existing old source version remains historical.

### Worked walkthrough

Select Yuma, assign to Keeper. Keeper is Yuma, Front is Ashito, uniqueness 5/5. Switch Box, undo shape, undo swap; Diamond and original Keeper return. Selecting the current position then assigning reports Already in this position and saves no snapshot.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `5/5 UNIQUE · BOX` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named squad buttons carry aria-pressed and focus is restored after redraw. Field buttons include role/name and allow direct swap. Native select positions are zero-based values with descriptive labels. Undo disabled on empty history.

No export, real tactical advice or persistence. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

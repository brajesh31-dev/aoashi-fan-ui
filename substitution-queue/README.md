# Substitution Queue

Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-substitution-queue-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-substitution-queue@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Array of unique reserve names in insertion order. Add rejects an already queued name. Move up swaps adjacent entries, first cannot move. Complete shifts front and reports name.

### Worked walkthrough

Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `Hiro completed` at `#status`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native reserve selection and named Move up controls; first disabled. Rebuilt dynamic buttons may lose focus; inspect next Tab. Status text identifies completed name.

No real substitutions, match feed, export or notification. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

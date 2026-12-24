# Match Clock

Run or pause a local elapsed-time clock, add a manual minute and reset.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-aoashi-match-clock-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-match-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Elapsed milliseconds, optional started timestamp performance.now(), timer. Start sets running timestamp and render interval; Pause accumulates elapsed and clears interval; manual minute increments elapsed even while running; Reset pauses and zeros.

### Worked walkthrough

At paused 00:00 Add minute displays 01:00. Start disables Start and enables Pause. Pause retains elapsed. Add another minute, Reset to 00:00 paused. Time is local elapsed, not wall clock.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `01:00` at `#clock`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named Start/Pause and disabled states; visible MM:SS and summary. Running updates every 150ms but whole seconds displayed; no announcement claim. Browser throttling may affect drawing cadence.

No synchronized or official match clock, export, alarm or persistence. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

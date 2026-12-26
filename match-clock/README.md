# Match Clock

Run or pause a local elapsed-time clock, add a manual minute and reset.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing historical illustrated local source archive (not the new code-only payload): `npm install --offline ./brajesh31-dev-aoashi-match-clock-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source/registry records are unchanged; the verified code-only preview has independent versioning and reviewed exact contents. The verified v0.1.1 payload is exact eligible original JS and CSS, vetted type-only DOM declarations and necessary package metadata and software license/notices. It contains no HTML, source illustrations, neutral artwork, named example fixtures or unrelated assets. Types are structural declarations, not runtime exports; use the published package’s documented `./types` subpath (umbrella by slug) after verifying artifact contents. The consumer supplies compatible authorized DOM markup; do not assume standalone HTML or an importable class. The source and Pages keep their existing illustrations.

The exact v0.1.1 GitHub Packages version has been verified as public; use the normal GitHub Packages authentication and this explicit version:

```sh
npm install @brajesh31-dev/aoashi-match-clock@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Public npm preparation is a separate artifact/evidence step; it is not a submission to npmjs.org. Verify actual registry availability and exact artifact integrity; no current publication is asserted.

## Component model and actual behavior

Elapsed milliseconds, optional started timestamp performance.now(), timer. Start sets running timestamp and render interval; Pause accumulates elapsed and clears interval; manual minute increments elapsed even while running; Reset pauses and zeros.

### Source-specific boundary and state detail

The timer is silent and browser-local: whole seconds are derived from performance.now and accumulated duration, not the nominal 150ms interval. Browser suspend/throttle affects visible refresh; no official timing, alarm or external service. Avoid asserting exact time during a running interval unless using an appropriate controlled test; the paused example is deterministic.

### Worked walkthrough

At paused 00:00 Add minute displays 01:00. Start disables Start and enables Pause. Pause retains elapsed. Add another minute, Reset to 00:00 paused. Time is local elapsed, not wall clock.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `01:00` at `#clock`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named Start/Pause and disabled states; visible MM:SS and summary. Running updates every 150ms but whole seconds displayed; no announcement claim. Browser throttling may affect drawing cadence.

No synchronized or official match clock, export, alarm or persistence. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

The public GitHub Packages version for this chapter is verified as `@brajesh31-dev/aoashi-match-clock@0.1.1`. See the [verified release inventory](../docs/STAGING-INVENTORY.md). Public npm staging is deferred.

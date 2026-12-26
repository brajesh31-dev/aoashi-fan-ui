# Attendance

Mark the attendance of fictional squad members and report the total.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-aoashi-attendance-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

Historical v0.1.0 GitHub Packages reference (availability must be independently confirmed; this is not new v0.1.1 release guidance), with [authentication](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/aoashi-attendance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The original Attendance runtime itself contains five existing character-name labels; excluding gallery artwork does not remove those references from executable bytes. The historical illustrated v0.1.0 source and archive remain unchanged. Exact JS/CSS v0.1.1 distribution requires separate rights-scope review for these embedded labels; no new package is asserted here. MIT does not grant rights to anime IP, names or artwork. No public npm submission or registry publication is claimed.

## Component model and actual behavior

Five named checkboxes, checked DOM flags as model; derived meter counts selected. Mark all and Clear explicitly toggle every checkbox.

### Worked walkthrough

Check Ashito: one. Check Yuma: two. Mark all: five. Uncheck one: four. Clear all returns zero.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `5/5 PRESENT` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Wrapping native labels allow click and Space; meter and visible text show count. The original executable includes fixed anime character-reference labels; no personal attendance data or licensing grant is implied.

No records, personal data processing or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

# Bib Colors: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `bib-colors/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Set home color equal to away color and inspect warning.

Expected: `MATCHING COLORS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set first #365183 to match second: MATCHING COLORS. Set second #ffdb62, Swap first becomes #ffdb62. Equal hex detection is not visual contrast analysis.

Native color controls, text summary and status independently of color. Verify accessible visual contrast manually after overriding colors; no ratio calculation.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, official equipment, or color accessibility certification.

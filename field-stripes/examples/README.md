# Field Stripes: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `field-stripes/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Draw eight vertical alternating decorative stripes.

Expected: `8 STRIPES · VERTICAL` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set eight then vertical: eight stripe rectangles plus boundary (nine rects), first width37.5. Horizontal same count first height22.5. Change range and verify count.

Native slider and direction select, summary reports count/orientation independently of geometry. Decorative preview only.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No actual pitch geometry or construction advice, export or physical dimensions.

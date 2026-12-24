# Badge Pattern: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `badge-pattern/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Apply two colors to first two stitches.

Expected: `2/25 STITCHES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Click Stitch 1 empty with default gold (one). Choose indigo and Stitch 2 empty (two). Replace stitch 1 with indigo, still two. Choose empty and clear one, then Clear all.

Named stitch buttons include slot and color; focus restored after redraw. Color supplemented by position and accessible label. This is visual pixel art.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No official badge, embroidery production, or export.

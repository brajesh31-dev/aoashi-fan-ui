# Passing Grid: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `passing-grid/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Join two decorative field points.

Expected: `1 LINKS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Click Point 1 and 4: one link. Click 4 again: unchanged. Return Point 1: two links (revisit accepted). Undo to one then Reset to zero and Undo disabled. Single selected point still reports zero links.

Six native Point buttons supplement SVG; count is textual and Undo disabled only when route empty. Do not infer which point chosen from color alone.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or tactical navigation, only a fictional SVG diagram.

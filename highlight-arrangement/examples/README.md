# Highlight Arrangement: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `highlight-arrangement/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Promote Team pass to first fictional highlight.

Expected: `1. Team passUp Team passDown Team pass` at `#highlights .row:first-child`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Up Team pass moves to first and whistle second. Down Team pass moves back. Undo restores Team pass first, another Undo restores original. No delete or add.

Named direction buttons, boundary disabled and ordered visible text. Redraw replaces nodes; check next Tab. Count always four.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real video, highlights footage, match data or export.

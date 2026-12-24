# League Table: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `league-table/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Sort fictional clubs descending by goals for.

Expected: `SORTED BY GF` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial PTS North first. GF West first, GD East first, name East first. Each sort preserves three original records.

Native sort and actual HTML table; summary uses metric keys. Table ordering is visible regardless of colors; test narrow width.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No actual league data, results submission, export or live standings.

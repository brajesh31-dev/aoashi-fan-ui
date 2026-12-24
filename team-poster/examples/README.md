# Team Poster: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `team-poster/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Edit title and switch decorative poster theme to Night.

Expected: `Friendly Cup` at `#title-out`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set Friendly Cup, style Night: heading changes and poster data-style Night. Clear title: INCOMPLETE. Restore title and clear date: incomplete; restore date ready.

Native text/date/style fields; visible readiness independent of decorative contrast. No style-specific accessibility guarantee.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No publishing, event booking or image export.

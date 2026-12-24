# Attendance: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `attendance/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Mark one player then all five fictional names.

Expected: `5/5 PRESENT` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Check Ashito: one. Check Yuma: two. Mark all: five. Uncheck one: four. Clear all returns zero.

Wrapping native labels allow click and Space; meter and visible text show count. Names are fictional samples only.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No records, personal data processing or export.

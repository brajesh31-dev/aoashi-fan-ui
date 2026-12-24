# Match Clock: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `match-clock/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Advance paused demonstration clock by a minute without waiting.

Expected: `01:00` at `#clock`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

At paused 00:00 Add minute displays 01:00. Start disables Start and enables Pause. Pause retains elapsed. Add another minute, Reset to 00:00 paused. Time is local elapsed, not wall clock.

Named Start/Pause and disabled states; visible MM:SS and summary. Running updates every 150ms but whole seconds displayed; no announcement claim. Browser throttling may affect drawing cadence.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No synchronized or official match clock, export, alarm or persistence.

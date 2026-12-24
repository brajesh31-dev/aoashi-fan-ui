# Soccer Memory: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `soccer-memory/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Reveal fixed matching Ball pair.

Expected: `1/4 PAIRS · 1 MOVES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Click Card 1 and Card 6: Ball pair 1/4, one move. Click mismatched cards and observe increment then next selection clears mismatch. Restart returns zero; deck not randomized.

Numbered native buttons gain revealed symbol in aria-label. Matched buttons disabled; attempted focus restoration may fail on disabled element, use Tab onward.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No audio, score service, timing or export.

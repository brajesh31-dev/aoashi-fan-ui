# Roster Filter: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `roster-filter/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Filter defenders by name Ashito.

Expected: `1 PLAYERS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Choose Defender: Ashito and Togashi. Query Ashito gives one, query Ren gives zero until role All; then one. Clear search restores six. Whitespace is trimmed.

Native role selector and search input have labels. Summary counts visible players; no result is expected under incompatible filters. No focusable rows require tracking.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real player database, export or eligibility records.

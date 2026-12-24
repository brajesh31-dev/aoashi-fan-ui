# Role Tally: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `role-tally/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Transfer a fictional Defence slot to Attack.

Expected: `5/5 SLOTS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Reduce Defence to one then increase Attack to two. Full count is five and all plus controls disabled. Clear then attempt Minus at zero. Add Keeper twice, count two; this widget does not enforce a keeper-specific cap.

Named plus/minus buttons show role and disabled boundary. Redraw replaces buttons; verify Tab after activation. Summary counts occupied slots, not people.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No identities, tactical or real selection service, or export.

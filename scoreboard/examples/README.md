# Scoreboard: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `scoreboard/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add both teams’ goals and undo the most recent away entry.

Expected: `1 : 0` at `#score`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Home then Away gives 1 : 1. Home again gives 2 : 1. Undo leaves 1 : 1 with two rows, Reset clears both score and history and disables Undo.

Named event buttons, visible score and ordered textual history. No arbitrary score editing, undo only last event.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No match feed, actual results, betting, export or persistence.

# Match Notes: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `match-notes/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Clear title and inspect missing-title status.

Expected: `ADD TITLE` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set highlights Three passes, preview changes. Export JSON and inspect highlights key. Clear title: ADD TITLE and Export disabled. Restore title and leave highlights blank, ready again.

Native inputs and textareas, explicit Export and readiness. Preview text safe from markup interpretation; never paste personal details into public reproduction.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. match-notes.json object {title,highlights,next}; no upload or import.

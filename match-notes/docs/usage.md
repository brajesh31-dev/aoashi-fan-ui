# Match Notes: usage

Edit fictional match observations in three categories and download a complete local note card.

## Quick walkthrough

Clear title and inspect missing-title status.

1. Set `#title` to ``.

The sample should display **ADD TITLE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set highlights Three passes, preview changes. Export JSON and inspect highlights key. Clear title: ADD TITLE and Export disabled. Restore title and leave highlights blank, ready again.

Model: Title/highlights/next strings projected via textContent into note preview. Only nonempty trimmed title gates Export; exported strings retain input whitespace. No saved record list.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `ADD TITLE`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

match-notes.json object {title,highlights,next}; no upload or import.

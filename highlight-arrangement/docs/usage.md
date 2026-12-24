# Highlight Arrangement: usage

Arrange fictional match-event cards in reading order, move cards up or down and undo changes.

## Quick walkthrough

Promote Team pass to first fictional highlight.

1. Activate `#highlights .row:nth-child(2) button:first-of-type`.

The sample should display **1. Team passUp Team passDown Team pass** at `#highlights .row:first-child`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Up Team pass moves to first and whistle second. Down Team pass moves back. Undo restores Team pass first, another Undo restores original. No delete or add.

Model: Array of four fixed event strings with history snapshots. Up/down adjacent swap, boundary button disabled; Undo restores previous array.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1. Team passUp Team passDown Team pass`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No real video, highlights footage, match data or export.

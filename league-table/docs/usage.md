# League Table: usage

Sort an imaginary league by points, goals, alphabetical order or goal difference.

## Quick walkthrough

Sort fictional clubs descending by goals for.

1. Set `#sort` to `gf`.

The sample should display **SORTED BY GF** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial PTS North first. GF West first, GD East first, name East first. Each sort preserves three original records.

Model: Three fixed object rows with name, pts, gf, gd. Sort clone alphabetically by name or descending numeric metric then name tie-breaker. No editing.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `SORTED BY GF`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No actual league data, results submission, export or live standings.

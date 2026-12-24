# Roster Filter: usage

Filter fictional squad members by position and name, showing the matching player count.

## Quick walkthrough

Filter defenders by name Ashito.

1. Set `#role` to `Defender`.
2. Set `#search` to `Ashito`.

The sample should display **1 PLAYERS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Choose Defender: Ashito and Togashi. Query Ashito gives one, query Ren gives zero until role All; then one. Clear search restores six. Whitespace is trimmed.

Model: Fixed six name and role records. Trimmed lowercase query tests name substring and role predicate is conjunctive. Rows are derived output only; no deletion or sorting.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 PLAYERS`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No real player database, export or eligibility records.

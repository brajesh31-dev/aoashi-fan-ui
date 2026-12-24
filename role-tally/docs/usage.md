# Role Tally: usage

Allocate fictional squad role slots with a fixed five-player limit and live counts.

## Quick walkthrough

Transfer a fictional Defence slot to Attack.

1. Activate `#roles .row:nth-child(2) button:first-of-type`.
2. Activate `#roles .row:nth-child(4) button:nth-of-type(2)`.

The sample should display **5/5 SLOTS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Reduce Defence to one then increase Attack to two. Full count is five and all plus controls disabled. Clear then attempt Minus at zero. Add Keeper twice, count two; this widget does not enforce a keeper-specific cap.

Model: Four name/count pairs, initial Keeper 1 Defence 2 Midfield 1 Attack 1. Sum capped at five via disabled plus controls. Minus disabled for zero. Clear resets counts to zero.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 SLOTS`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No identities, tactical or real selection service, or export.

# Substitution Queue: usage

Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.

## Quick walkthrough

Reject a duplicate Ren, prioritize Hiro and complete the front item.

1. Activate `#add`.
2. Activate `#add`.
3. Set `#reserve` to `Hiro`.
4. Activate `#add`.
5. Activate `[id="queue"] .row:nth-child(2) button`.
6. Activate `#complete`.

The sample should display **Hiro completed** at `#status`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion.

Model: Array of unique reserve names in insertion order. Add rejects an already queued name. Move up swaps adjacent entries, first cannot move. Complete shifts front and reports name.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Hiro completed`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No real substitutions, match feed, export or notification.

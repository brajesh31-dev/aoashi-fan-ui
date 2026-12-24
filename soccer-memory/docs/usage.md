# Soccer Memory: usage

Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.

## Quick walkthrough

Reveal fixed matching Ball pair.

1. Activate `[aria-label="Card 1"]`.
2. Activate `[aria-label="Card 6"]`.

The sample should display **1/4 PAIRS · 1 MOVES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Click Card 1 and Card 6: Ball pair 1/4, one move. Click mismatched cards and observe increment then next selection clears mismatch. Restart returns zero; deck not randomized.

Model: Fixed deck of eight symbols, two temporary revealed indices, matched Set and moves. Second distinct card increases move count; match adds indices and clears first; mismatch clears on next selection. Reset restores fixed deck.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 PAIRS · 1 MOVES`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No audio, score service, timing or export.

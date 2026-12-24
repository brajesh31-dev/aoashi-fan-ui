# Scoreboard: usage

Manage fictional home and away goals, undo a scoring entry and reset the board.

## Quick walkthrough

Add both teams’ goals and undo the most recent away entry.

1. Activate `#home`.
2. Activate `#away`.
3. Activate `#undo`.

The sample should display **1 : 0** at `#score`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Home then Away gives 1 : 1. Home again gives 2 : 1. Undo leaves 1 : 1 with two rows, Reset clears both score and history and disables Undo.

Model: Array of Home/Away goal events; derived counts compute scores, history numbered by insertion. Undo pops latest event and Reset empties array.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 : 0`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No match feed, actual results, betting, export or persistence.

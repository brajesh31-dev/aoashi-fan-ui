# Points Calculator: usage

Calculate league points using sample wins, draws and losses with whole-number validation.

## Quick walkthrough

Change wins to four while retaining two draws.

1. Set `#wins` to `4`.

The sample should display **14 points** at `#points`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial 3 wins, 2 draws, 1 loss gives 11 points and 6 matches. Four wins gives 14 and 7. Losses -1 or blank invalid. Set all zero valid zero.

Model: Three integer inputs 0–90 inclusive; blank invalid. Points equal wins×3 + draws, played equals sum. Invalid clears played and displays dash for points.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `14 points`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No real standings or rules certification, external data or export.

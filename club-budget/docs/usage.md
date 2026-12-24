# Club Budget: usage

Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.

## Quick walkthrough

Increase sample gear allocation beyond available fictional tokens.

1. Set `#gear` to `80`.

The sample should display **OVER BUDGET** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial budget 100 with 25,30,15 allocated yields 30 tokens. Gear 80 gives spend125 and −25 balance; OVER BUDGET. Invalid gear 501 shows dash. Budget 0 and allocations 0 valid.

Model: Budget and three allocation integers 0–500. Invalid clears outputs and marks INVALID. Sum gear/travel/print, balance budget minus sum, negative balance warns but remains displayed.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `OVER BUDGET`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No financial transactions, advice, real budget or export.

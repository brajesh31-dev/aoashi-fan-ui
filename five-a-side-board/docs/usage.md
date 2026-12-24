# Five-a-side Board: usage

Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.

## Quick walkthrough

Swap Yuma into Keeper and choose box formation while retaining five unique identities.

1. Activate `[aria-label="Select Yuma"]`.
2. Activate `#assign`.
3. Set `#shape` to `box`.

The sample should display **5/5 UNIQUE · BOX** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Yuma, assign to Keeper. Keeper is Yuma, Front is Ashito, uniqueness 5/5. Switch Box, undo shape, undo swap; Diamond and original Keeper return. Selecting the current position then assigning reports Already in this position and saves no snapshot.

Model: Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 UNIQUE · BOX`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No export, real tactical advice or persistence.

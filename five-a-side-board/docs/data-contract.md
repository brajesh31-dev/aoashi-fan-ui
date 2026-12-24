# Five-a-side Board: data and state

Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.

Initial summary: **5/5 UNIQUE · DIAMOND**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#shape` (select, Field shape); options: Diamond, Box
- `#position` (select, Assign selected player to); options: Keeper, Left, Right, Link, Front
- `#assign` (button, Swap position)
- `#undo` (button, Undo)
- `#reset` (button, Reset)

## Application outputs

- `#summary` (span)
- `#squad` (div)
- `#field` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 UNIQUE · BOX`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Five immutable squad IDs; order is a permutation by position. Selecting a squad member changes selected identity, not the order. Assign swaps selected identity with target position. Shape and accepted swap/reset snapshot order and shape; Undo restores the most recent snapshot and leaves selection unchanged.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 5/5 UNIQUE · DIAMOND |
| Example target | `#summary` |
| Example expected text | 5/5 UNIQUE · BOX |

No export, real tactical advice or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

# Points Calculator: data and state

Calculate league points using sample wins, draws and losses with whole-number validation.

Initial summary: **VALID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#wins` (input, Wins)
- `#draws` (input, Draws)
- `#losses` (input, Losses)

## Application outputs

- `#summary` (span)
- `#points` (div)
- `#played` (div)
- `#status` (p, role=status)

The executable example expects `#points` to become `14 points`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three integer inputs 0–90 inclusive; blank invalid. Points equal wins×3 + draws, played equals sum. Invalid clears played and displays dash for points.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | VALID |
| Example target | `#points` |
| Example expected text | 14 points |

No real standings or rules certification, external data or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

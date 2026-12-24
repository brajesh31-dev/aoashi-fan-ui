# Scoreboard: data and state

Manage fictional home and away goals, undo a scoring entry and reset the board.

Initial summary: **0 GOALS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#home` (button, Home goal)
- `#away` (button, Away goal)
- `#undo` (button, Undo goal)
- `#reset` (button, Reset score)

## Application outputs

- `#summary` (span)
- `#score` (div)
- `#history` (div)
- `#status` (p, role=status)

The executable example expects `#score` to become `1 : 0`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of Home/Away goal events; derived counts compute scores, history numbered by insertion. Undo pops latest event and Reset empties array.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 GOALS |
| Example target | `#score` |
| Example expected text | 1 : 0 |

No match feed, actual results, betting, export or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

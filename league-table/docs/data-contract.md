# League Table: data and state

Sort an imaginary league by points, goals, alphabetical order or goal difference.

Initial summary: **SORTED BY PTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sort` (select, Sort by); options: Points, Goals, Goal difference, Club name

## Application outputs

- `#summary` (span)
- `#table` (table)
- `#status` (p, role=status)

The executable example expects `#summary` to become `SORTED BY GF`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three fixed object rows with name, pts, gf, gd. Sort clone alphabetically by name or descending numeric metric then name tie-breaker. No editing.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | SORTED BY PTS |
| Example target | `#summary` |
| Example expected text | SORTED BY GF |

No actual league data, results submission, export or live standings. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

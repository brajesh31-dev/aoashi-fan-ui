# Roster Filter: data and state

Filter fictional squad members by position and name, showing the matching player count.

Initial summary: **6 PLAYERS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#search` (input, Player search)
- `#role` (select, Role); options: All, Keeper, Defender, Midfielder, Forward

## Application outputs

- `#summary` (span)
- `#roster` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 PLAYERS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Fixed six name and role records. Trimmed lowercase query tests name substring and role predicate is conjunctive. Rows are derived output only; no deletion or sorting.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 6 PLAYERS |
| Example target | `#summary` |
| Example expected text | 1 PLAYERS |

No real player database, export or eligibility records. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

# Fixture Calendar: data and state

Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates.

Initial summary: **0 FIXTURES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#date` (input, Fixture date)
- `#opponent` (input, Opponent)
- `#add` (button, Add fixture)

## Application outputs

- `#summary` (span)
- `#fixtures` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 FIXTURES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of date/name. Add trims name, requires both, rejects equal date plus case-insensitive same name, sorts ascending date. Same name on a different date allowed.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 FIXTURES |
| Example target | `#summary` |
| Example expected text | 1 FIXTURES |

No real fixture schedule, calendar notifications or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

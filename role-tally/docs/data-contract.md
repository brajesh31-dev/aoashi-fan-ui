# Role Tally: data and state

Allocate fictional squad role slots with a fixed five-player limit and live counts.

Initial summary: **5/5 SLOTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear slots)

## Application outputs

- `#summary` (span)
- `#roles` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 SLOTS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four name/count pairs, initial Keeper 1 Defence 2 Midfield 1 Attack 1. Sum capped at five via disabled plus controls. Minus disabled for zero. Clear resets counts to zero.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 5/5 SLOTS |
| Example target | `#summary` |
| Example expected text | 5/5 SLOTS |

No identities, tactical or real selection service, or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

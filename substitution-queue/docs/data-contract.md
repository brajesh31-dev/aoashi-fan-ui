# Substitution Queue: data and state

Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.

Initial summary: **0 QUEUED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reserve` (select, Reserve); options: Ren, Hiro, Jin
- `#add` (button, Queue player)
- `#complete` (button, Complete first)

## Application outputs

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

The executable example expects `#status` to become `Hiro completed`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of unique reserve names in insertion order. Add rejects an already queued name. Move up swaps adjacent entries, first cannot move. Complete shifts front and reports name.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 QUEUED |
| Example target | `#status` |
| Example expected text | Hiro completed |

No real substitutions, match feed, export or notification. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

# Rest Table: data and state

Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.

Initial summary: **0 BOTTLES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#table` (select, Table); options: Gate, Bench, Clubhouse
- `#count` (input, Bottles to place)
- `#place` (button, Set quantity)

## Application outputs

- `#summary` (span)
- `#tables` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `8 BOTTLES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

On invalid input the status reads Enter 0–30, and a subsequent valid Place updates counts but does not explicitly clear that message. Read the actual #tables rows and #summary to confirm accepted placement. Re-selecting a table does not load its old quantity into #count; the current number field is a draft replacement.

## State transitions and invariants

Object maps Gate, Bench, Clubhouse to integer 0–30 bottle counts. Place replaces selected table value rather than adding. Blank/fraction/out-of-range rejected.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 BOTTLES |
| Example target | `#summary` |
| Example expected text | 8 BOTTLES |

No health/hydration prescription, physical planning or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

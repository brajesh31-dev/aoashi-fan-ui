# Kit Size Distribution: data and state

Adjust counts for imaginary jersey sizes and visualize proportional bars.

Initial summary: **10 KITS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#s` (input, Small)
- `#m` (input, Medium)
- `#l` (input, Large)

## Application outputs

- `#summary` (span)
- `#sizes` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `14 KITS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three native ranges for S/M/L, numeric values. Total sum; proportional bar width count/total×100, zero total gives all zero. Input bounds enforced by native range.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 10 KITS |
| Example target | `#summary` |
| Example expected text | 14 KITS |

No sizing advice, apparel ordering or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

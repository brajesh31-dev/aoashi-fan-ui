# Equipment Inventory: data and state

Track fictional available and reserved equipment, with stock limits.

Initial summary: **17 AVAILABLE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Equipment); options: Ball, Cone, Bib
- `#issue` (button, Reserve one)
- `#return` (button, Return one)

## Application outputs

- `#summary` (span)
- `#stock` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `16 AVAILABLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

The stock limit is enforced by the native disabled state of Issue/Return at the supported UI boundary, not by arithmetic guards inside the raw onclick functions. A host must not manually re-enable disabled buttons or call handlers directly. There is no borrower assignment, reservation history or export; counts only model available units versus fixed maximum.

## State transitions and invariants

Current counts and immutable max Ball 4 Cone 8 Bib 5. Issue decrements only while button enabled; Return increments until corresponding maximum. Select changes target only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 17 AVAILABLE |
| Example target | `#summary` |
| Example expected text | 16 AVAILABLE |

No live inventory, real transaction or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

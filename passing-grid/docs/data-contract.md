# Passing Grid: data and state

Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.

Initial summary: **0 LINKS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#undo` (button, Undo last point)
- `#reset` (button, Clear route)

## Application outputs

- `#summary` (span)
- `#pitch` (svg)
- `#nodes` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 LINKS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Six fixed decorative points indexed zero through five. Route array allows revisits but not immediately repeated point. Derived links count max(0,length−1); Undo pops last point, Reset clears.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 LINKS |
| Example target | `#summary` |
| Example expected text | 1 LINKS |

No export or tactical navigation, only a fictional SVG diagram. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

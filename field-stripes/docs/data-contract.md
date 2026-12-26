# Field Stripes: data and state

Generate a decorative field-stripe preview using stripe count and direction.

Initial summary: **6 STRIPES · HORIZONTAL**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Stripes)
- `#dir` (select, Direction); options: Horizontal, Vertical

## Application outputs

- `#summary` (span)
- `#field` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `8 STRIPES · VERTICAL`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

Every render replaces SVG children. The final boundary rectangle is separate from n alternating stripe rectangles; count rects as n+1, not n, when checking geometry. Native count and orientation use input handlers. The model supplies no tactical fields, official pitch dimensions or layout safety claims.

## State transitions and invariants

Native range stripe count and direction h/v; render SVG alternating filled rectangles across 300×180 plus boundary rectangle, center line and circle.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 6 STRIPES · HORIZONTAL |
| Example target | `#summary` |
| Example expected text | 8 STRIPES · VERTICAL |

No actual pitch geometry or construction advice, export or physical dimensions. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

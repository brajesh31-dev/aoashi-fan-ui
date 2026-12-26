# Badge Pattern: data and state

Build an abstract 5×5 pixel stitch badge from two original decorative colors and clear the design.

Initial summary: **0/25 STITCHES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#thread` (select, Thread); options: Gold, Indigo, Erase
- `#clear` (button, Clear badge)

## Application outputs

- `#summary` (span)
- `#badge` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/25 STITCHES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

A stitch click writes the selected token rather than toggling it; choosing an identical nonempty token leaves count unchanged. Empty is an explicit brush option. No aria-pressed state is claimed because named labels and data-color describe the actual three-state cell. Each click focuses the rebuilt corresponding stitch; Clear resets tokens but preserves selected brush.

## State transitions and invariants

25-entry numeric array zero empty, one gold, two indigo. Clicking a stitch replaces selected index with token; Clear zeros all.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/25 STITCHES |
| Example target | `#summary` |
| Example expected text | 2/25 STITCHES |

No official badge, embroidery production, or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

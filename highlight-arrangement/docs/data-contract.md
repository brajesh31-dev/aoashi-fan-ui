# Highlight Arrangement: data and state

Arrange fictional match-event cards in reading order, move cards up or down and undo changes.

Initial summary: **4 HIGHLIGHTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#undo` (button, Undo order)

## Application outputs

- `#summary` (span)
- `#highlights` (div)
- `#status` (p, role=status)

The executable example expects `#highlights .row:first-child` to become `1. Team passUp Team passDown Team pass`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

The Up/Down buttons are recreated on each draw. Their boundary disabled properties are the UI guard; do not invoke disabled handlers directly. The full row text includes the adjacent action button labels, which explains the fixture’s concatenated expected string. Undo pops one complete order snapshot without recording a new move.

## State transitions and invariants

Array of four fixed event strings with history snapshots. Up/down adjacent swap, boundary button disabled; Undo restores previous array.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 HIGHLIGHTS |
| Example target | `#highlights .row:first-child` |
| Example expected text | 1. Team passUp Team passDown Team pass |

No real video, highlights footage, match data or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

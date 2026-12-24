# Team Poster: data and state

Compose a fictional sporting poster with live title, date, contrast and layout choices.

Initial summary: **POSTER READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Headline)
- `#date` (input, Date)
- `#style` (select, Style); options: Classic, Night

## Application outputs

- `#summary` (span)
- `#poster` (div)
- `#title-out` (h3)
- `#date-out` (p)
- `#status` (p, role=status)

The executable example expects `#title-out` to become `Friendly Cup`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Title/date strings mirrored using textContent; style sets data-style. Ready requires trimmed title and nonempty date. Inputs update preview immediately.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | POSTER READY |
| Example target | `#title-out` |
| Example expected text | Friendly Cup |

No publishing, event booking or image export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

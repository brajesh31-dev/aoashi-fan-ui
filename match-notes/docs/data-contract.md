# Match Notes: data and state

Edit fictional match observations in three categories and download a complete local note card.

Initial summary: **NOTE READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#high` (textarea, Highlights)
- `#next` (textarea, Next discussion)
- `#export` (button, Export card)

## Application outputs

- `#summary` (span)
- `#note` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `ADD TITLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Title/highlights/next strings projected via textContent into note preview. Only nonempty trimmed title gates Export; exported strings retain input whitespace. No saved record list.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | NOTE READY |
| Example target | `#summary` |
| Example expected text | ADD TITLE |

match-notes.json object {title,highlights,next}; no upload or import. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

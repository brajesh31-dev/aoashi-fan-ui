# Club Journal: data and state

Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive.

Initial summary: **0 ENTRIES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#date` (input, Date)
- `#note` (textarea, Reflection)
- `#save` (button, Save entry)
- `#export` (button, Export journal)

## Application outputs

- `#summary` (span)
- `#entries` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 ENTRIES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

Saving clears only note, not date. Duplicate dates retain their separate notes and stable chronological ordering. Removing is by current rendered array index; there is no undo. Invalid save sets Add date and note; later valid save does not explicitly clear that message, so use actual #entries/#summary as state. Download contains all current stored date/note objects in sorted order, excluding unsaved draft. Do not use real team data or private notes.

## State transitions and invariants

Array of date/note objects; Add requires nonempty date and trimmed note, clears note after success, sorts ascending date. Removal by rendered index. Export enabled for nonempty list.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 ENTRIES |
| Example target | `#summary` |
| Example expected text | 1 ENTRIES |

club-journal.json array {date,note}, explicit offline download only. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

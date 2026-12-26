# Attendance: data and state

Mark the attendance of fictional squad members and report the total.

Initial summary: **0/5 PRESENT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#all` (button, Select all)
- `#clear` (button, Clear)

## Application outputs

- `#summary` (span)
- `#meter` (progress)
- `#list` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 PRESENT`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

The five checkbox labels are fixed anime character-name references in the original script, not arbitrary app-supplied roster records. The source UI remains fictional and unchanged. Mark all and Clear set actual checkbox properties directly before drawing; individual changes use native change. The dynamic checkbox nodes are not custom events or an externally configurable roster, and code-only distribution does not grant rights to character names.

## State transitions and invariants

Five named checkboxes, checked DOM flags as model; derived meter counts selected. Mark all and Clear explicitly toggle every checkbox.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/5 PRESENT |
| Example target | `#summary` |
| Example expected text | 5/5 PRESENT |

No records, personal data processing or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

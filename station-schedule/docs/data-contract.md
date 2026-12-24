# Station Schedule: data and state

Schedule imaginary club stations into separate slots; prevent duplicate assignments.

Initial summary: **0/3 BOOKED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#station` (select, Station); options: Passing cones, Board discussion, Kit pickup
- `#slot` (select, Slot); options: 09:00, 09:15, 09:30
- `#assign` (button, Assign station)

## Application outputs

- `#summary` (span)
- `#slots` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/3 BOOKED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Object keyed by three fixed slots 09:00, 09:15, 09:30, values station names. Reject occupied time or duplicate station, then Remove deletes assignment.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/3 BOOKED |
| Example target | `#summary` |
| Example expected text | 2/3 BOOKED |

No export, reminder, or physical training plan. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

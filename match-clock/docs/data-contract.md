# Match Clock: data and state

Run or pause a local elapsed-time clock, add a manual minute and reset.

Initial summary: **PAUSED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#start` (button, Start)
- `#pause` (button, Pause)
- `#minute` (button, Add minute)
- `#reset` (button, Reset)

## Application outputs

- `#summary` (span)
- `#clock` (div)
- `#status` (p, role=status)

The executable example expects `#clock` to become `01:00`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Elapsed milliseconds, optional started timestamp performance.now(), timer. Start sets running timestamp and render interval; Pause accumulates elapsed and clears interval; manual minute increments elapsed even while running; Reset pauses and zeros.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | PAUSED |
| Example target | `#clock` |
| Example expected text | 01:00 |

No synchronized or official match clock, export, alarm or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

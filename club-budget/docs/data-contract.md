# Club Budget: data and state

Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.

Initial summary: **WITHIN BUDGET**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#budget` (input, Budget tokens)
- `#gear` (input, Equipment)
- `#travel` (input, Travel)
- `#print` (input, Printing)

## Application outputs

- `#summary` (span)
- `#balance` (div)
- `#allocation` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `OVER BUDGET`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

The draw routine selects the page’s input elements in document order, so the baseline expects budget, gear, travel and print in that order; do not introduce unrelated input fields into the same document. Empty input is explicitly NaN (not zero). INVALID clears the allocation output to an empty string and balance to an em dash. No transaction, debt service or live funds.

## State transitions and invariants

Budget and three allocation integers 0–500. Invalid clears outputs and marks INVALID. Sum gear/travel/print, balance budget minus sum, negative balance warns but remains displayed.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | WITHIN BUDGET |
| Example target | `#summary` |
| Example expected text | OVER BUDGET |

No financial transactions, advice, real budget or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

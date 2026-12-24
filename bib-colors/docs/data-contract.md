# Bib Colors: data and state

Customize two contrasting fictional team bibs and detect matching colors.

Initial summary: **TWO COLORS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#a` (input, Team A)
- `#b` (input, Team B)
- `#swap` (button, Swap colors)

## Application outputs

- `#summary` (span)
- `#bibs` (div)
- `#home` (div)
- `#away` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `MATCHING COLORS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Two native hex color values map to inline Home/Away backgrounds. Equality produces warning but does not reject value. Swap exchanges values and redraws.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | TWO COLORS |
| Example target | `#summary` |
| Example expected text | MATCHING COLORS |

No export, official equipment, or color accessibility certification. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

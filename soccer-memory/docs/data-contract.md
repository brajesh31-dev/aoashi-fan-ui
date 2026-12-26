# Soccer Memory: data and state

Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.

Initial summary: **0/4 PAIRS · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Restart game)

## Application outputs

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 PAIRS · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific integration caveats

A mismatch remains revealed until the next enabled click, which first clears previous first/second and then opens current card. Clicking same first card does not increase moves; a new card must be different. The clicked button after a successful pair is now disabled, so focus restoration may fail, as existing accessibility notes state. No timeout or shuffled deck.

## State transitions and invariants

Fixed deck of eight symbols, two temporary revealed indices, matched Set and moves. Second distinct card increases move count; match adds indices and clears first; mismatch clears on next selection. Reset restores fixed deck.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 PAIRS · 0 MOVES |
| Example target | `#summary` |
| Example expected text | 1/4 PAIRS · 1 MOVES |

No audio, score service, timing or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

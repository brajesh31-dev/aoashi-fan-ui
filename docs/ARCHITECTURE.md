# Architecture

The root gallery builds cards from its chapter catalog, filters by category/search and previews the selected standalone HTML page in a same-origin iframe. Each component keeps its own CSS, script, art and manifest, with no runtime framework or npm dependencies.

The independent component manifest points to DOM contracts, design tokens, example and browser test. The root catalog indexes them. Per-component fixture/contract checks catch mismatched IDs, package names, paths and expected state. The browser runner loads each scenario and checks actual control transitions. Examples load a local fixture, interact with native controls and compare output text; they are not replacements for the deeper scenario tests.

Development-only dependencies are version and integrity locked under tools/test-runtime. Pages assembly copies runtime HTML, CSS, JS, art and executable examples. Historical v0.1.0 staging substituted neutral decoration; the verified v0.1.1 preview is original JS/CSS only, without HTML/art/neutral SVGs.

See [testing](TESTING.md) and [package editions](PACKAGES.md).

## Chapter behavior and boundaries

| Chapter | Representative state | Persistence / output |
| --- | --- | --- |
| Team | permutation and history, name filter, slot counts, queue, slot map, SVG points, color pair | local fictional board only |
| Matchday | event array, elapsed milliseconds, sorted records, sorted projections, arithmetic, note strings | match notes explicit JSON download only |
| Clubhouse | checkbox flags, stock counts and caps, table map, range values, token arithmetic | no real logistics or purchases |
| Design | text/styles, SVG, pixel array, ordered snapshots, match deck, journal array | local journal JSON and decorative previews |

Cross-panel tutorials are separate learning activities, not a shared data store: changing score does not populate match notes or update league table.

## Lifecycle and feedback

On initial load each script queries its page's controls and outputs. Most construct a local state model or derive preview directly from input values, then call draw. User events update or validate state; rendering reconstructs selected rows or native buttons where needed. Named controls and summary provide observable consequences. The gallery uses a same-origin iframe and ResizeObserver to adjust height of one active demo, rather than executing all 25 scripts concurrently in its root document.

For validation, some controls reject a proposed edit (duplicate reserve name, occupied station slot or station name, duplicate fixture) before changing model. Club Budget accepts a valid negative balance and displays OVER BUDGET; invalid numeric values clear its output. Preserve this important semantic difference. Tests verify both behavior and feedback.

## Data and asset contracts

Each component manifest maps entry, style, script, art, typed selector definitions, controls, test, example and scenario. Those are local developer interfaces, not service APIs. Component build and stage tooling consume the same inventory. Static contract tests cross-check declared files, IDs, token definitions and fixture expectations. Real browser tests then exercise actual event handlers and computed state; both layers are necessary.

The Pages build copies a deliberate runtime-and-example subset. Tooling, test fixtures, package manifests and policy documents stay in the repository unless required by the executable example. Historical v0.1.0 staging changed art references to neutral SVG. Deferred v0.1.1 excludes HTML/art, with Five-a-side Board, Roster Filter and Attendance held. Illustrated source remains unchanged. See [decision records](ARCHITECTURE_DECISIONS.md), [performance](PERFORMANCE.md) and [package editions](PACKAGES.md).

## Worked lifecycle: squad identity and undo

Five-a-side Board owns five immutable name IDs and order as a permutation. The rendered position corresponds to index and role, while its portrait and name correspond to selected identity. Selecting a player updates selection alone. Assign swaps two identities, never creates a duplicate, and stores prior order and formation. Same-position assignment rejects; formation changes and reset also snapshot prior board. Undo restores order and shape, not selected identity. Test actual rendered role/name and portrait crop, uniqueness, shape and two consecutive Undo operations.

## Worked lifecycle: filtering and order

Roster Filter maintains six fixed records; trimmed name query and selected role are conjunctive view predicates. No result does not delete a player. League Table sorts a shallow clone of fixed records; the name tie-breaker makes numeric sort deterministic. Substitution Queue differs: actual array order mutates when moving a reserve up or completing first item, and duplicate names are rejected while queued. Highlight Arrangement stores prior snapshots; the count stays four despite order changes.

## Worked lifecycle: derived and bounded state

Scoreboard derives goals from its event array. Match Clock computes elapsed from accumulated time plus monotonic running timestamp and redraws periodically; it is neither official match time nor a wall clock. Equipment Inventory caps each type at original maximum and disables Issue at zero, Return at maximum. Rest Table overwrites selected table value while Club Budget accepts valid allocations even if over budget. Points Calculator validates integer bounds and distinguishes invalid from zero. None of these are real training, inventory or financial tools.

Gallery creates a same-origin iframe, panels use relative art paths. Programmatic input changes require native input/change events for effective updates; example harness triggers both. Export features are explicit downloads without import endpoints. Each panel owns ephemeral state. The manifests and contracts describe actual DOM integration boundaries, not a shared framework API.

## Dependencies and artifacts

The umbrella package contains the original gallery and 25 component folders. Each standalone package includes its own source and developer aid allowlist. The locked Playwright toolchain is only used for development and CI, not by the runtime page. The package verifier unpacks and installs each archive in a separate temporary npm cache/install directory to catch omitted paths.

The historical v0.1.0 stage copied source paths, replaced artwork and validated the neutral edition. It is not evidence for the verified v0.1.1 preview. The verified published archives contain approved original JS/CSS and exact type declarations/docs/licenses, omit three held controls and all markup/art/examples, verify installed runtime bytes and execute native actions using independent fixture markup. No public npm staging has occurred.


## Scope for code-only consumers

Existing type declarations describe selector and fixture contracts, not dynamic module exports. Five-a-side Board couples its field portrait CSS to the existing artwork atlas and named identities; Roster Filter and Attendance contain named character records. These three remain source-only. The 22 candidate runtimes require compatible host-owned DOM and isolated styling; candidate umbrella is not a gallery. Native state changes remain observable via actual fields and rendered output; consumer integration must check exact installed runtime rather than source fallback.

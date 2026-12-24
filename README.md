# Aoashi Fan UI — Matchday Program

![Original unofficial Aoashi-inspired matchday program](art/diary-cover.webp)

**25 independently functional controls · 26 original fan-inspired illustrations · 78 responsive browser cases · 26 local archive installation checks**

[Explore the live gallery](https://brajesh31-dev.github.io/aoashi-fan-ui/) · [Releases](https://github.com/brajesh31-dev/aoashi-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/aoashi-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/aoashi-fan-ui/issues/new/choose)

A grass-green, indigo, gold and cream matchday program inspired by Aoashi Season 2, featured in [Anime Corner's Fall 2026 rankings](https://animecorner.me/fall-2026-anime-rankings-week-11/). The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on fictional squad boards, matchday records, imaginary club logistics and decorative designs; no real transactions, live sporting services or external action.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. The optional registry edition is code-only, with neutral decorative placeholders.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and examples](#embedding-and-examples)
- [Architecture](#architecture)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Testing and quality](#testing-and-quality)
- [Release and security](#release-and-security)
- [Contribute and license](#contribute-and-license)

## Live gallery and design

[Open GitHub Pages](https://brajesh31-dev.github.io/aoashi-fan-ui/) to filter chapters, search plain-language descriptions and try panels inline or independently. The gallery uses grass-green, indigo, gold and cream details with hand-inked imagery. Every artwork supports a working panel, rather than standing in for functionality.

![Five-a-side Board illustrated soccer board](five-a-side-board/assets/five-a-side-board.webp)

The **Five-a-side Board** swaps illustrated squad identities between five positions, switches layout and restores previous board snapshots through Undo. Matchday covers scores, timing and fixtures; Clubhouse handles fictional counts and checklists; Design includes poster, badge, stripe and memory exercises.

| Section | Panels | Example |
| --- | ---: | --- |
| Team | 7 | Squad arrangement, filters and position counts |
| Matchday | 6 | Scores, local clock, dates and notes |
| Clubhouse | 6 | Attendance, equipment, packing and tokens |
| Design | 6 | Poster, stripes, badge, memory and journal |

## Quick start

```bash
git clone https://github.com/brajesh31-dev/aoashi-fan-ui.git
cd aoashi-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Navigate to `http://127.0.0.1:8080/`. The standalone panels also work directly from their local HTML files; an HTTP server is needed for the JSON-backed embedding examples. No build step, account or network API is required to use them.

## Installation and packages

For the illustrated local archive (not a registry publication), use:

```bash
npm pack . --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-fan-ui-0.1.0.tgz --ignore-scripts
```

After the code-only GitHub Packages release is published, authenticate using a classic token with `read:packages` as explained in [Installation](docs/INSTALLATION.md) and use:

```bash
npm install @brajesh31-dev/aoashi-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The component commands below target the GitHub registry only, not npmjs.org. They require the corresponding version to have been published. The local illustrated packages continue to work offline. See [package editions](docs/PACKAGES.md) for differences.

## Component catalog

The commands below are for the code-only registry edition **after publication**. Each panel's README also includes an offline archive command and links to its real example, contracts and tests.

| Original preview | Component | Chapter | Interaction | GitHub Packages install |
| --- | --- | --- | --- | --- |
| ![Illustration for Five-a-side Board](five-a-side-board/assets/five-a-side-board.webp) | [Five-a-side Board](five-a-side-board/) | Team | Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board. | `npm install @brajesh31-dev/aoashi-five-a-side-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Roster Filter](roster-filter/assets/roster-filter.webp) | [Roster Filter](roster-filter/) | Team | Filter fictional squad members by position and name, showing the matching player count. | `npm install @brajesh31-dev/aoashi-roster-filter@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Role Tally](role-tally/assets/role-tally.webp) | [Role Tally](role-tally/) | Team | Allocate fictional squad role slots with a fixed five-player limit and live counts. | `npm install @brajesh31-dev/aoashi-role-tally@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Substitution Queue](substitution-queue/assets/substitution-queue.webp) | [Substitution Queue](substitution-queue/) | Team | Queue fictional substitutions by player, prioritize a queued name, and complete the first entry. | `npm install @brajesh31-dev/aoashi-substitution-queue@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Station Schedule](station-schedule/assets/station-schedule.webp) | [Station Schedule](station-schedule/) | Team | Schedule imaginary club stations into separate slots; prevent duplicate assignments. | `npm install @brajesh31-dev/aoashi-station-schedule@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Passing Grid](passing-grid/assets/passing-grid.webp) | [Passing Grid](passing-grid/) | Team | Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset. | `npm install @brajesh31-dev/aoashi-passing-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Bib Colors](bib-colors/assets/bib-colors.webp) | [Bib Colors](bib-colors/) | Team | Customize two contrasting fictional team bibs and detect matching colors. | `npm install @brajesh31-dev/aoashi-bib-colors@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Scoreboard](scoreboard/assets/scoreboard.webp) | [Scoreboard](scoreboard/) | Matchday | Manage fictional home and away goals, undo a scoring entry and reset the board. | `npm install @brajesh31-dev/aoashi-scoreboard@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Match Clock](match-clock/assets/match-clock.webp) | [Match Clock](match-clock/) | Matchday | Run or pause a local elapsed-time clock, add a manual minute and reset. | `npm install @brajesh31-dev/aoashi-match-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Fixture Calendar](fixture-calendar/assets/fixture-calendar.webp) | [Fixture Calendar](fixture-calendar/) | Matchday | Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates. | `npm install @brajesh31-dev/aoashi-fixture-calendar@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for League Table](league-table/assets/league-table.webp) | [League Table](league-table/) | Matchday | Sort an imaginary league by points, goals, alphabetical order or goal difference. | `npm install @brajesh31-dev/aoashi-league-table@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Points Calculator](points-calculator/assets/points-calculator.webp) | [Points Calculator](points-calculator/) | Matchday | Calculate league points using sample wins, draws and losses with whole-number validation. | `npm install @brajesh31-dev/aoashi-points-calculator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Match Notes](match-notes/assets/match-notes.webp) | [Match Notes](match-notes/) | Matchday | Edit fictional match observations in three categories and download a complete local note card. | `npm install @brajesh31-dev/aoashi-match-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Attendance](attendance/assets/attendance.webp) | [Attendance](attendance/) | Clubhouse | Mark the attendance of fictional squad members and report the total. | `npm install @brajesh31-dev/aoashi-attendance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Equipment Inventory](equipment-inventory/assets/equipment-inventory.webp) | [Equipment Inventory](equipment-inventory/) | Clubhouse | Track fictional available and reserved equipment, with stock limits. | `npm install @brajesh31-dev/aoashi-equipment-inventory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Rest Table](rest-table/assets/rest-table.webp) | [Rest Table](rest-table/) | Clubhouse | Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only. | `npm install @brajesh31-dev/aoashi-rest-table@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Kit Size Distribution](kit-size-distribution/assets/kit-size-distribution.webp) | [Kit Size Distribution](kit-size-distribution/) | Clubhouse | Adjust counts for imaginary jersey sizes and visualize proportional bars. | `npm install @brajesh31-dev/aoashi-kit-size-distribution@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Travel Packing](travel-packing/assets/travel-packing.webp) | [Travel Packing](travel-packing/) | Clubhouse | Track equipment packed for an imaginary team bus journey. | `npm install @brajesh31-dev/aoashi-travel-packing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Club Budget](club-budget/assets/club-budget.webp) | [Club Budget](club-budget/) | Clubhouse | Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions. | `npm install @brajesh31-dev/aoashi-club-budget@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Team Poster](team-poster/assets/team-poster.webp) | [Team Poster](team-poster/) | Design | Compose a fictional sporting poster with live title, date, contrast and layout choices. | `npm install @brajesh31-dev/aoashi-team-poster@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Field Stripes](field-stripes/assets/field-stripes.webp) | [Field Stripes](field-stripes/) | Design | Generate a decorative field-stripe preview using stripe count and direction. | `npm install @brajesh31-dev/aoashi-field-stripes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Badge Pattern](badge-pattern/assets/badge-pattern.webp) | [Badge Pattern](badge-pattern/) | Design | Build an abstract 5×5 pixel stitch badge from two original decorative colors and clear the design. | `npm install @brajesh31-dev/aoashi-badge-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Highlight Arrangement](highlight-arrangement/assets/highlight-arrangement.webp) | [Highlight Arrangement](highlight-arrangement/) | Design | Arrange fictional match-event cards in reading order, move cards up or down and undo changes. | `npm install @brajesh31-dev/aoashi-highlight-arrangement@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Soccer Memory](soccer-memory/assets/soccer-memory.webp) | [Soccer Memory](soccer-memory/) | Design | Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches. | `npm install @brajesh31-dev/aoashi-soccer-memory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Club Journal](club-journal/assets/club-journal.webp) | [Club Journal](club-journal/) | Design | Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive. | `npm install @brajesh31-dev/aoashi-club-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |

## Embedding and examples

Each panel has an executable local example that loads its standalone HTML in an iframe and applies an actual sample interaction, with expected-state verification. Visit [Five-a-side Board example](five-a-side-board/examples/index.html) with the local server running; press **Run sample**. Examples are local and deliberately omit remote actions.

```html
<iframe src="five-a-side-board/index.html" title="Five-a-side Board interactive panel"></iframe>
```

See [examples guide](docs/EXAMPLES.md) and [architecture](docs/ARCHITECTURE.md). A machine-readable [catalog](catalog.json) links every component, independent package, fixture and test.

## Architecture

```text
index.html, gallery.js, gallery.css       # searchable gallery
art/diary-cover.webp                    # original unofficial cover
component-name/
  index.html, component-name.css, component-name.js
  assets/                               # original fan-inspired image
  component.json, package.json, LICENSE  # package & component metadata
  contracts/, types/, design/            # DOM and CSS design contracts
  docs/, examples/, tests/               # runbook, fixtures, interaction tests
docs/                                    # collection-level developer guides
tools/                                   # browser, static, pack and security validation
.github/                                 # CI, Pages, manual release/packages and templates
```

The gallery's iframe loads local component pages; component source uses native DOM APIs and CSS. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling.

## Accessibility and privacy

Native labels and controls, keyboard-accessible interactions, visible focus treatment, reduced-motion support and responsive panels are checked at 930, 390, and 320 CSS pixels. Component-specific [accessibility review guides](five-a-side-board/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages publishes only after integrity and browser checks. A manually dispatched release workflow builds code-only, checksummed archives; a separate manual GitHub Packages workflow publishes only staged registry packages after checks. Nothing is published automatically to the public npm registry.

## Contribute and license

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [support](SUPPORT.md) and [attribution notice](NOTICE.md). Maintain a single `main` branch and one real changed path per commit. Keep changes independently reviewable and exercise their actual entry points.

[MIT software license](LICENSE) covers the original software only. Anime property and fan-inspired illustrations are not relicensed. No endorsement or affiliation.

## Learn through the fictional matchday program

Four chapter categories group independent UI state models. Begin with the Five-a-side Board, then open Roster Filter to see selection versus pure view. Those panels do not synchronize. Match notes do not automatically receive scoreboard events and the league table is a fixed sortable dataset, not live standings.

Read the [team tutorial](docs/TUTORIAL_TEAM.md), [matchday tutorial](docs/TUTORIAL_MATCHDAY.md) and [clubhouse and design tutorial](docs/TUTORIAL_CLUB_DESIGN.md). They contain actual scenario selectors, expected outcomes and links to standalone and executable samples.

### Representative state transition

Five-a-side Board starts with five immutable player identities. Select Yuma, swap to Keeper, then Box layout. The count remains five unique identities because the swap exchanges existing positions rather than introducing a copy. Undo restores first Diamond then previous original order; selection itself is not part of history. The browser test checks actual DOM names, portrait position, layout and restored order.

Substitution Queue maintains unique names in actual order; Add rejects already queued names, Move up swaps adjacent rows and Complete removes the first. Station Schedule stores one value per slot and rejects duplicated stations. Both produce visible feedback; neither performs actual substitutions or scheduling.

Scoreboard tracks events and derives score from them. Match Clock computes local elapsed time from monotonic timing plus any accumulated manual minutes. Points Calculator computes three points per win plus one per draw, rejecting invalid integer input. Club Budget reports a negative fictional-token balance for over-allocation but rejects invalid values. Detailed data contracts document actual source logic, constraints and expected output.

### Integration and archive workflow

Every component README links detailed guides, fixture-backed examples, typed selectors, independent interaction tests and static contract. Serve complete relative HTML/CSS/JS layout on loopback HTTP to run examples; avoid importing browser scripts as framework modules. Illustrated archives may be packed locally and require no network. Neutral package substitutes fan art with original geometric decoration and preserves runtime interaction. GitHub Packages commands describe intended versions, not confirmed availability. No public npm registry.

Consult [packages](docs/PACKAGES.md), [release](docs/RELEASE.md) and [security](SECURITY.md). Match Notes and Club Journal download JSON explicitly, with no automatic uploads or imports. Do not enter personal names, health details or real match data into a public bug reproduction.

### Manual QA and production maintenance

Try gallery search/filter and preview at 930, 390 and 320 CSS pixels. At each width use keyboard and mouse and verify text, focus and disabled/invalid state. A visually polished component can contain incorrect model transitions, so test observable events rather than screenshots alone. Static contracts record actual selectors, manifest, fixture, tokens and asset paths. Independent browser tests exercise real logic, while examples drive native events within local iframes.

Clean package checks pack and install offline with scripts disabled and validate source and developer artifacts. Neutral edition has separate browser/archive tests. Pages assembly contains 205 intentional runtime/example paths; build then verify example entry points of built directory. The zero production dependency policy isolates the locked development browser. Source scanning/advisory audit are limited evidence rather than proof of permanent security. Use private vulnerability reporting for sensitive defects and report reproducible issue with fictional data, commit, viewport and expected outcome.

### Engineering handbook

- [Architecture](docs/ARCHITECTURE.md), [decisions](docs/ARCHITECTURE_DECISIONS.md), [examples](docs/EXAMPLES.md)
- [Theme customization](docs/THEME_CUSTOMIZATION.md), [design system](docs/DESIGN_SYSTEM.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md)
- [Installation](docs/INSTALLATION.md), [packages](docs/PACKAGES.md), [dependencies](docs/DEPENDENCIES.md), [testing](docs/TESTING.md)
- [Threat model](docs/THREAT_MODEL.md), [privacy](docs/PRIVACY.md), [troubleshooting](docs/TROUBLESHOOTING.md), [FAQ](docs/FAQ.md)
- [Maintainers](docs/MAINTAINERS.md), [triage](docs/TRIAGE_RUNBOOK.md), [release](docs/RELEASE.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md)

This fictional creative matchday program is not an official anime product, live football tool, real training or tactical instruction, medical/hydration guidance, financing service, or sports broadcast. No added music or sound, no external transactions. Existing fan-inspired local illustrations support interaction. Every example is independent and fictional.

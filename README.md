# Aoashi — Unofficial Fan UI

25 independent functional soccer club, matchday, logistics and poster controls. Inspired by Aoashi Season 2, featured in [Anime Corner Fall 2026 week 11](https://animecorner.me/fall-2026-anime-rankings-week-11/). Original generated fan-inspired illustrations, no official assets, copied frames, script or logos, no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Fictional sports team only; no external actions.

Open index.html via a local static server or each component independently without network. Local archive install: `npm install --offline ./component-archive.tgz`. No registry publishing.

## Components

- [Five-a-side Board](five-a-side-board/): Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.
- [Roster Filter](roster-filter/): Filter fictional squad members by position and name, showing the matching player count.
- [Role Tally](role-tally/): Allocate fictional squad role slots with a fixed five-player limit and live counts.
- [Substitution Queue](substitution-queue/): Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.
- [Station Schedule](station-schedule/): Schedule imaginary club stations into separate slots; prevent duplicate assignments.
- [Passing Grid](passing-grid/): Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.
- [Bib Colors](bib-colors/): Customize two contrasting fictional team bibs and detect matching colors.
- [Scoreboard](scoreboard/): Manage fictional home and away goals, undo a scoring entry and reset the board.
- [Match Clock](match-clock/): Run or pause a local elapsed-time clock, add a manual minute and reset.
- [Fixture Calendar](fixture-calendar/): Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates.
- [League Table](league-table/): Sort an imaginary league by points, goals, alphabetical order or goal difference.
- [Points Calculator](points-calculator/): Calculate league points using sample wins, draws and losses with whole-number validation.
- [Match Notes](match-notes/): Edit fictional match observations in three categories and download a complete local note card.
- [Attendance](attendance/): Mark the attendance of fictional squad members and report the total.
- [Equipment Inventory](equipment-inventory/): Track fictional available and reserved equipment, with stock limits.
- [Rest Table](rest-table/): Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.
- [Kit Size Distribution](kit-size-distribution/): Adjust counts for imaginary jersey sizes and visualize proportional bars.
- [Travel Packing](travel-packing/): Track equipment packed for an imaginary team bus journey.
- [Club Budget](club-budget/): Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.
- [Team Poster](team-poster/): Compose a fictional sporting poster with live title, date, contrast and layout choices.
- [Field Stripes](field-stripes/): Generate a decorative field-stripe preview using stripe count and direction.
- [Badge Pattern](badge-pattern/): Build an abstract 5×5 pixel stitch badge from two original decorative colors and clear the design.
- [Highlight Arrangement](highlight-arrangement/): Arrange fictional match-event cards in reading order, move cards up or down and undo changes.
- [Soccer Memory](soccer-memory/): Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.
- [Club Journal](club-journal/): Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.

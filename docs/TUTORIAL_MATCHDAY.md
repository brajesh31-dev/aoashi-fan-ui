# Tutorial: Fictional matchday desk

Serve the root over loopback HTTP. These panels model fictional football-club state locally; no real sporting, inventory, health, financial or external actions. Every panel owns its state independently.

## Scoreboard

Open [Scoreboard](../scoreboard/index.html). Manage fictional home and away goals, undo a scoring entry and reset the board.

Add both teams’ goals and undo the most recent away entry.

Perform fixture actions: click #home; click #away; click #undo.

Expected: 1 : 0 at #score. Read the [component walkthrough](../scoreboard/docs/usage.md) for constraints and recovery. Run [example](../scoreboard/examples/index.html) on a fresh local server.

## Match Clock

Open [Match Clock](../match-clock/index.html). Run or pause a local elapsed-time clock, add a manual minute and reset.

Advance paused demonstration clock by a minute without waiting.

Perform fixture actions: click #minute.

Expected: 01:00 at #clock. Read the [component walkthrough](../match-clock/docs/usage.md) for constraints and recovery. Run [example](../match-clock/examples/index.html) on a fresh local server.

## Fixture Calendar

Open [Fixture Calendar](../fixture-calendar/index.html). Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates.

Add North Club for sample date and reject same date/name.

Perform fixture actions: value #date = 2026-12-24; click #add; click #add.

Expected: 1 FIXTURES at #summary. Read the [component walkthrough](../fixture-calendar/docs/usage.md) for constraints and recovery. Run [example](../fixture-calendar/examples/index.html) on a fresh local server.

## League Table

Open [League Table](../league-table/index.html). Sort an imaginary league by points, goals, alphabetical order or goal difference.

Sort fictional clubs descending by goals for.

Perform fixture actions: value #sort = gf.

Expected: SORTED BY GF at #summary. Read the [component walkthrough](../league-table/docs/usage.md) for constraints and recovery. Run [example](../league-table/examples/index.html) on a fresh local server.

## Points Calculator

Open [Points Calculator](../points-calculator/index.html). Calculate league points using sample wins, draws and losses with whole-number validation.

Change wins to four while retaining two draws.

Perform fixture actions: value #wins = 4.

Expected: 14 points at #points. Read the [component walkthrough](../points-calculator/docs/usage.md) for constraints and recovery. Run [example](../points-calculator/examples/index.html) on a fresh local server.

## Match Notes

Open [Match Notes](../match-notes/index.html). Edit fictional match observations in three categories and download a complete local note card.

Clear title and inspect missing-title status.

Perform fixture actions: value #title = .

Expected: ADD TITLE at #summary. Read the [component walkthrough](../match-notes/docs/usage.md) for constraints and recovery. Run [example](../match-notes/examples/index.html) on a fresh local server.

## Review

Distinguish derived counts from mutation, validation failure from empty state and sort from deletion. Check labels, disabled actions and responsive output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).


## Host integration boundary

These are source-gallery exercises; the proposed JS/CSS-only candidate contains neither executable example HTML nor imagery. A compatible host fixture would need native control fields and installed runtime provenance checked independently. Matchday examples have no live match feed, actual fixture service or athlete monitoring.

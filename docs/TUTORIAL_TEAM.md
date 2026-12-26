# Tutorial: Fictional team board and controls

Serve the root over loopback HTTP. These panels model fictional football-club state locally; no real sporting, inventory, health, financial or external actions. Every panel owns its state independently.

## Five-a-side Board

Open [Five-a-side Board](../five-a-side-board/index.html). Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.

Swap Yuma into Keeper and choose box formation while retaining five unique identities.

Perform fixture actions: click [aria-label="Select Yuma"]; click #assign; value #shape = box.

Expected: 5/5 UNIQUE · BOX at #summary. Read the [component walkthrough](../five-a-side-board/docs/usage.md) for constraints and recovery. Run [example](../five-a-side-board/examples/index.html) on a fresh local server.

## Roster Filter

Open [Roster Filter](../roster-filter/index.html). Filter fictional squad members by position and name, showing the matching player count.

Filter defenders by name Ashito.

Perform fixture actions: value #role = Defender; value #search = Ashito.

Expected: 1 PLAYERS at #summary. Read the [component walkthrough](../roster-filter/docs/usage.md) for constraints and recovery. Run [example](../roster-filter/examples/index.html) on a fresh local server.

## Role Tally

Open [Role Tally](../role-tally/index.html). Allocate fictional squad role slots with a fixed five-player limit and live counts.

Transfer a fictional Defence slot to Attack.

Perform fixture actions: click #roles .row:nth-child(2) button:first-of-type; click #roles .row:nth-child(4) button:nth-of-type(2).

Expected: 5/5 SLOTS at #summary. Read the [component walkthrough](../role-tally/docs/usage.md) for constraints and recovery. Run [example](../role-tally/examples/index.html) on a fresh local server.

## Substitution Queue

Open [Substitution Queue](../substitution-queue/index.html). Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.

Reject a duplicate Ren, prioritize Hiro and complete the front item.

Perform fixture actions: click #add; click #add; value #reserve = Hiro; click #add; click [id="queue"] .row:nth-child(2) button; click #complete.

Expected: Hiro completed at #status. Read the [component walkthrough](../substitution-queue/docs/usage.md) for constraints and recovery. Run [example](../substitution-queue/examples/index.html) on a fresh local server.

## Station Schedule

Open [Station Schedule](../station-schedule/index.html). Schedule imaginary club stations into separate slots; prevent duplicate assignments.

Reject duplicate station and then book different Kit pickup in second slot.

Perform fixture actions: click #assign; value #slot = 09:15; click #assign; value #station = Kit pickup; click #assign.

Expected: 2/3 BOOKED at #summary. Read the [component walkthrough](../station-schedule/docs/usage.md) for constraints and recovery. Run [example](../station-schedule/examples/index.html) on a fresh local server.

## Passing Grid

Open [Passing Grid](../passing-grid/index.html). Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.

Join two decorative field points.

Perform fixture actions: click #nodes button:nth-child(1); click #nodes button:nth-child(4).

Expected: 1 LINKS at #summary. Read the [component walkthrough](../passing-grid/docs/usage.md) for constraints and recovery. Run [example](../passing-grid/examples/index.html) on a fresh local server.

## Bib Colors

Open [Bib Colors](../bib-colors/index.html). Customize two contrasting fictional team bibs and detect matching colors.

Set home color equal to away color and inspect warning.

Perform fixture actions: value #a = #365183.

Expected: MATCHING COLORS at #summary. Read the [component walkthrough](../bib-colors/docs/usage.md) for constraints and recovery. Run [example](../bib-colors/examples/index.html) on a fresh local server.

## Review

Distinguish derived counts from mutation, validation failure from empty state and sort from deletion. Check labels, disabled actions and responsive output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).


## Source tutorial boundary

The Board, Roster Filter and Attendance are retained original source tutorials and are held outside proposed v0.1.1. Run these examples from the authorized checkout. They contain fictional named squad models, not actual club decisions; do not copy their held runtime or artwork into a proposed code-only package. Other team examples remain independent and do not share the Board's state.

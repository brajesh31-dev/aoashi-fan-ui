# Tutorial: Clubhouse logistics and decorative program

Serve the root over loopback HTTP. These panels model fictional football-club state locally; no real sporting, inventory, health, financial or external actions. Every panel owns its state independently.

## Attendance

Open [Attendance](../attendance/index.html). Mark the attendance of fictional squad members and report the total.

Mark one player then all five fictional names.

Perform fixture actions: click #list input:first-of-type; click #all.

Expected: 5/5 PRESENT at #summary. Read the [component walkthrough](../attendance/docs/usage.md) for constraints and recovery. Run [example](../attendance/examples/index.html) on a fresh local server.

## Equipment Inventory

Open [Equipment Inventory](../equipment-inventory/index.html). Track fictional available and reserved equipment, with stock limits.

Issue one of the four sample balls.

Perform fixture actions: click #issue.

Expected: 16 AVAILABLE at #summary. Read the [component walkthrough](../equipment-inventory/docs/usage.md) for constraints and recovery. Run [example](../equipment-inventory/examples/index.html) on a fresh local server.

## Rest Table

Open [Rest Table](../rest-table/index.html). Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.

Assign four fictional bottles each to Gate and Bench.

Perform fixture actions: click #place; value #table = Bench; click #place.

Expected: 8 BOTTLES at #summary. Read the [component walkthrough](../rest-table/docs/usage.md) for constraints and recovery. Run [example](../rest-table/examples/index.html) on a fresh local server.

## Kit Size Distribution

Open [Kit Size Distribution](../kit-size-distribution/index.html). Adjust counts for imaginary jersey sizes and visualize proportional bars.

Increase imaginary large jersey count to six.

Perform fixture actions: value #l = 6.

Expected: 14 KITS at #summary. Read the [component walkthrough](../kit-size-distribution/docs/usage.md) for constraints and recovery. Run [example](../kit-size-distribution/examples/index.html) on a fresh local server.

## Travel Packing

Open [Travel Packing](../travel-packing/index.html). Track equipment packed for an imaginary team bus journey.

Mark one object then Pack all.

Perform fixture actions: click #list input:first-of-type; click #all.

Expected: 5/5 PACKED at #summary. Read the [component walkthrough](../travel-packing/docs/usage.md) for constraints and recovery. Run [example](../travel-packing/examples/index.html) on a fresh local server.

## Club Budget

Open [Club Budget](../club-budget/index.html). Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.

Increase sample gear allocation beyond available fictional tokens.

Perform fixture actions: value #gear = 80.

Expected: OVER BUDGET at #summary. Read the [component walkthrough](../club-budget/docs/usage.md) for constraints and recovery. Run [example](../club-budget/examples/index.html) on a fresh local server.

## Team Poster

Open [Team Poster](../team-poster/index.html). Compose a fictional sporting poster with live title, date, contrast and layout choices.

Edit title and switch decorative poster theme to Night.

Perform fixture actions: value #title = Friendly Cup; value #style = Night.

Expected: Friendly Cup at #title-out. Read the [component walkthrough](../team-poster/docs/usage.md) for constraints and recovery. Run [example](../team-poster/examples/index.html) on a fresh local server.

## Field Stripes

Open [Field Stripes](../field-stripes/index.html). Generate a decorative field-stripe preview using stripe count and direction.

Draw eight vertical alternating decorative stripes.

Perform fixture actions: value #count = 8; value #dir = v.

Expected: 8 STRIPES · VERTICAL at #summary. Read the [component walkthrough](../field-stripes/docs/usage.md) for constraints and recovery. Run [example](../field-stripes/examples/index.html) on a fresh local server.

## Badge Pattern

Open [Badge Pattern](../badge-pattern/index.html). Build an abstract 5×5 pixel stitch badge from two original decorative colors and clear the design.

Apply two colors to first two stitches.

Perform fixture actions: click [aria-label="Stitch 1 empty"]; value #thread = 2; click [aria-label="Stitch 2 empty"].

Expected: 2/25 STITCHES at #summary. Read the [component walkthrough](../badge-pattern/docs/usage.md) for constraints and recovery. Run [example](../badge-pattern/examples/index.html) on a fresh local server.

## Highlight Arrangement

Open [Highlight Arrangement](../highlight-arrangement/index.html). Arrange fictional match-event cards in reading order, move cards up or down and undo changes.

Promote Team pass to first fictional highlight.

Perform fixture actions: click #highlights .row:nth-child(2) button:first-of-type.

Expected: 1. Team passUp Team passDown Team pass at #highlights .row:first-child. Read the [component walkthrough](../highlight-arrangement/docs/usage.md) for constraints and recovery. Run [example](../highlight-arrangement/examples/index.html) on a fresh local server.

## Soccer Memory

Open [Soccer Memory](../soccer-memory/index.html). Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.

Reveal fixed matching Ball pair.

Perform fixture actions: click [aria-label="Card 1"]; click [aria-label="Card 6"].

Expected: 1/4 PAIRS · 1 MOVES at #summary. Read the [component walkthrough](../soccer-memory/docs/usage.md) for constraints and recovery. Run [example](../soccer-memory/examples/index.html) on a fresh local server.

## Club Journal

Open [Club Journal](../club-journal/index.html). Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive.

Save prefilled Team spirit note for sample date.

Perform fixture actions: value #date = 2026-12-24; click #save.

Expected: 1 ENTRIES at #summary. Read the [component walkthrough](../club-journal/docs/usage.md) for constraints and recovery. Run [example](../club-journal/examples/index.html) on a fresh local server.

## Review

Distinguish derived counts from mutation, validation failure from empty state and sort from deletion. Check labels, disabled actions and responsive output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).


## Source-only and code-only distinction

Attendance remains an existing working source exercise but is held from proposed v0.1.1 due to its named records. Other clubhouse/design runtime candidates still need exact code-only package review. No live club purchases, health guidance, travel booking or personnel data are involved. Host-owned markup and exact installed runtime checks are needed for any future candidate consumption.

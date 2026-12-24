# Fixture Calendar: usage

Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates.

## Quick walkthrough

Add North Club for sample date and reject same date/name.

1. Set `#date` to `2026-12-24`.
2. Activate `#add`.
3. Activate `#add`.

The sample should display **1 FIXTURES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add North Club on Dec 24 twice ⇒ one. Set Dec 20 South Club ⇒ first row South. Add North on another date ⇒ accepted. Remove one row and inspect remaining order.

Model: Array of date/name. Add trims name, requires both, rejects equal date plus case-insensitive same name, sorts ascending date. Same name on a different date allowed.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 FIXTURES`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No real fixture schedule, calendar notifications or export.

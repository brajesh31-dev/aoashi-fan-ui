# Attendance: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Mark one player then all five fictional names.

Expected result: `#summary` contains `5/5 PRESENT`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/attendance.webp` exists in the illustrated source checkout; the source includes character-name references in executable code and its illustrated gallery remains separate. No new name-cleared v0.1.1 archive is claimed.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=attendance node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Wrapping native labels allow click and Space; meter and visible text show count. Names are fictional samples only.

A reliable reproduction uses this sequence: Check Ashito: one. Check Yuma: two. Mark all: five. Uncheck one: four. Clear all returns zero.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No records, personal data processing or export.

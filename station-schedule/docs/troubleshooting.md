# Station Schedule: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Reject duplicate station and then book different Kit pickup in second slot.

Expected result: `#summary` contains `2/3 BOOKED`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/station-schedule.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=station-schedule node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native selects, named Remove by slot and conflict status; summary counts booked times. This is not a synced calendar.

A reliable reproduction uses this sequence: Assign initial Passing cones at 09:00. Choose 09:15, repeat same station: rejected. Choose Kit pickup and assign, two booked. Remove 09:00, then original station can be assigned elsewhere.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, reminder, or physical training plan.

**Model-specific diagnosis:** The fixed three time labels are decorative model keys; no timezone, date, appointment or actual booking exists. Remove deletes only that slot and frees its station. A prior rejection status may persist during subsequent valid changes; inspect current count and slot rows.

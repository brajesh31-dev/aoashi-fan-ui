# Match Clock: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Advance paused demonstration clock by a minute without waiting.

Expected result: `#clock` contains `01:00`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/match-clock.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=match-clock node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named Start/Pause and disabled states; visible MM:SS and summary. Running updates every 150ms but whole seconds displayed; no announcement claim. Browser throttling may affect drawing cadence.

A reliable reproduction uses this sequence: At paused 00:00 Add minute displays 01:00. Start disables Start and enables Pause. Pause retains elapsed. Add another minute, Reset to 00:00 paused. Time is local elapsed, not wall clock.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No synchronized or official match clock, export, alarm or persistence.

**Model-specific diagnosis:** The timer is silent and browser-local: whole seconds are derived from performance.now and accumulated duration, not the nominal 150ms interval. Browser suspend/throttle affects visible refresh; no official timing, alarm or external service. Avoid asserting exact time during a running interval unless using an appropriate controlled test; the paused example is deterministic.

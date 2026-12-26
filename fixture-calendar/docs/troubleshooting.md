# Fixture Calendar: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add North Club for sample date and reject same date/name.

Expected result: `#summary` contains `1 FIXTURES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/fixture-calendar.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=fixture-calendar node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native date/text, named Remove controls, conflict status. Repeated opponent names on different dates create similar button names; choose row by visible date.

A reliable reproduction uses this sequence: Add North Club on Dec 24 twice ⇒ one. Set Dec 20 South Club ⇒ first row South. Add North on another date ⇒ accepted. Remove one row and inspect remaining order.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real fixture schedule, calendar notifications or export.

**Model-specific diagnosis:** The native date string is checked for nonempty, not strict custom UTC roundtrip. Duplicate comparison uses trimmed opponent and case-insensitive name on identical date. Same-date other names and same name different dates are accepted. A prior error status can remain after valid changes; inspect actual rows and count.

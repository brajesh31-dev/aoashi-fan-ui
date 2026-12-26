# Club Journal: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Save prefilled Team spirit note for sample date.

Expected result: `#summary` contains `1 ENTRIES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/club-journal.webp` exists in the illustrated source checkout; the proposed exact JS/CSS-only v0.1.1 distribution does not include illustrations or an HTML host. Supply your own compatible markup and authorized decoration; inspect original source only for the historical gallery.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=club-journal node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native date and textarea fields, named Remove entry buttons, visible count. Avoid entering personal team information. Duplicate same date allowed.

A reliable reproduction uses this sequence: Save initial Team spirit note. Add earlier dated different note, it appears first. Export two records in order. Remove row one, export remaining; remove last disables Export. Blank note rejected.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. club-journal.json array {date,note}, explicit offline download only.

# Match Notes: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Clear title and inspect missing-title status.

Expected result: `#summary` contains `ADD TITLE`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/match-notes.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** Check nonempty trimmed title and enabled Export card; allow explicit local download, inspect match-notes.json and never enter private data or upload exported text.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=match-notes node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native inputs and textareas, explicit Export and readiness. Preview text safe from markup interpretation; never paste personal details into public reproduction.

A reliable reproduction uses this sequence: Set highlights Three passes, preview changes. Export JSON and inspect highlights key. Clear title: ADD TITLE and Export disabled. Restore title and leave highlights blank, ready again.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. match-notes.json object {title,highlights,next}; no upload or import.

**Model-specific diagnosis:** The current three text fields are title and two observations (highlights, next discussion). Only trimmed title requirement gates Export; raw title and text whitespace survive in the JSON. No upload or saved list. JSON is pretty-printed with two-space indentation and trailing newline by the helper; filename match-notes.json.

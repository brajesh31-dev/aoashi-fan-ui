# Substitution Queue: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Reject a duplicate Ren, prioritize Hiro and complete the front item.

Expected result: `#status` contains `Hiro completed`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/substitution-queue.webp` exists in the illustrated source checkout; the existing illustration belongs to the illustrated source. The proposed v0.1.1 code-only package intentionally omits all HTML and artwork, including neutral replacements. A compatible consumer-supplied DOM and authorized styles are required; missing source images from that archive are not a package defect.

**No export?** This panel has no download action. Do not expect an exported file. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=substitution-queue node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native reserve selection and named Move up controls; first disabled. Rebuilt dynamic buttons may lose focus; inspect next Tab. Status text identifies completed name.

A reliable reproduction uses this sequence: Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real substitutions, match feed, export or notification.

**Model-specific diagnosis:** The JS itself reads arbitrary reserve values from supplied native select; the illustrated source HTML and its fixtures include named fictional character choices. A separate code-only consumer must supply original, authorized neutral options. The exact JS/CSS does not hardcode those names. A duplicate error status may remain visible after later successful operations; inspect current number/order of rows as model evidence.

# Badge Pattern: usage

Build an abstract 5×5 pixel stitch badge from two original decorative colors and clear the design.

## Quick walkthrough

Apply two colors to first two stitches.

1. Activate `[aria-label="Stitch 1 empty"]`.
2. Set `#thread` to `2`.
3. Activate `[aria-label="Stitch 2 empty"]`.

The sample should display **2/25 STITCHES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Click Stitch 1 empty with default gold (one). Choose indigo and Stitch 2 empty (two). Replace stitch 1 with indigo, still two. Choose empty and clear one, then Clear all.

Model: 25-entry numeric array zero empty, one gold, two indigo. Clicking a stitch replaces selected index with token; Clear zeros all.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2/25 STITCHES`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No official badge, embroidery production, or export.

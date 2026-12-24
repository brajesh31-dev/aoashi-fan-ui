# Field Stripes: usage

Generate a decorative field-stripe preview using stripe count and direction.

## Quick walkthrough

Draw eight vertical alternating decorative stripes.

1. Set `#count` to `8`.
2. Set `#dir` to `v`.

The sample should display **8 STRIPES · VERTICAL** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set eight then vertical: eight stripe rectangles plus boundary (nine rects), first width37.5. Horizontal same count first height22.5. Change range and verify count.

Model: Native range stripe count and direction h/v; render SVG alternating filled rectangles across 300×180 plus boundary rectangle, center line and circle.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `8 STRIPES · VERTICAL`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No actual pitch geometry or construction advice, export or physical dimensions.

# Passing Grid: usage

Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.

## Quick walkthrough

Join two decorative field points.

1. Activate `#nodes button:nth-child(1)`.
2. Activate `#nodes button:nth-child(4)`.

The sample should display **1 LINKS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Click Point 1 and 4: one link. Click 4 again: unchanged. Return Point 1: two links (revisit accepted). Undo to one then Reset to zero and Undo disabled. Single selected point still reports zero links.

Model: Six fixed decorative points indexed zero through five. Route array allows revisits but not immediately repeated point. Derived links count max(0,length−1); Undo pops last point, Reset clears.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 LINKS`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No export or tactical navigation, only a fictional SVG diagram.

# Equipment Inventory: usage

Track fictional available and reserved equipment, with stock limits.

## Quick walkthrough

Issue one of the four sample balls.

1. Activate `#issue`.

The sample should display **16 AVAILABLE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Issue Ball once: 16 available, Return enabled. Return: 17; Return disabled. Issue Ball four times: Ball zero and Issue disabled; select Cone still enabled.

Model: Current counts and immutable max Ball 4 Cone 8 Bib 5. Issue decrements only while button enabled; Return increments until corresponding maximum. Select changes target only.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `16 AVAILABLE`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No live inventory, real transaction or export.

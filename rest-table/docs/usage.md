# Rest Table: usage

Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.

## Quick walkthrough

Assign four fictional bottles each to Gate and Bench.

1. Activate `#place`.
2. Set `#table` to `Bench`.
3. Activate `#place`.

The sample should display **8 BOTTLES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Place default four at Gate, select Bench Place ⇒ eight. Set Gate two Place ⇒ six total. Invalid 31 or blank leaves six. Zero clears selected table count.

Model: Object maps Gate, Bench, Clubhouse to integer 0–30 bottle counts. Place replaces selected table value rather than adding. Blank/fraction/out-of-range rejected.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `8 BOTTLES`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No health/hydration prescription, physical planning or export.

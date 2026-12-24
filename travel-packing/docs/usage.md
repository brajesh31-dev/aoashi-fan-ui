# Travel Packing: usage

Track equipment packed for an imaginary team bus journey.

## Quick walkthrough

Mark one object then Pack all.

1. Activate `#list input:first-of-type`.
2. Activate `#all`.

The sample should display **5/5 PACKED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Check Fixture folder (one); Pack all (five), uncheck Kit bag (four), Clear (zero).

Model: Five named checkboxes for imaginary team supplies; count derived from DOM. Pack all selects every checkbox and Clear empties all.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 PACKED`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No actual transport or travel booking, export or persistence.

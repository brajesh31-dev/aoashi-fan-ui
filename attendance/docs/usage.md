# Attendance: usage

Mark the attendance of fictional squad members and report the total.

## Quick walkthrough

Mark one player then all five fictional names.

1. Activate `#list input:first-of-type`.
2. Activate `#all`.

The sample should display **5/5 PRESENT** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Check Ashito: one. Check Yuma: two. Mark all: five. Uncheck one: four. Clear all returns zero.

Model: Five named checkboxes, checked DOM flags as model; derived meter counts selected. Mark all and Clear explicitly toggle every checkbox.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 PRESENT`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No records, personal data processing or export.

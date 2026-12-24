# Match Clock: usage

Run or pause a local elapsed-time clock, add a manual minute and reset.

## Quick walkthrough

Advance paused demonstration clock by a minute without waiting.

1. Activate `#minute`.

The sample should display **01:00** at `#clock`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

At paused 00:00 Add minute displays 01:00. Start disables Start and enables Pause. Pause retains elapsed. Add another minute, Reset to 00:00 paused. Time is local elapsed, not wall clock.

Model: Elapsed milliseconds, optional started timestamp performance.now(), timer. Start sets running timestamp and render interval; Pause accumulates elapsed and clears interval; manual minute increments elapsed even while running; Reset pauses and zeros.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `01:00`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No synchronized or official match clock, export, alarm or persistence.

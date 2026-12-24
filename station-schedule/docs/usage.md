# Station Schedule: usage

Schedule imaginary club stations into separate slots; prevent duplicate assignments.

## Quick walkthrough

Reject duplicate station and then book different Kit pickup in second slot.

1. Activate `#assign`.
2. Set `#slot` to `09:15`.
3. Activate `#assign`.
4. Set `#station` to `Kit pickup`.
5. Activate `#assign`.

The sample should display **2/3 BOOKED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Assign initial Passing cones at 09:00. Choose 09:15, repeat same station: rejected. Choose Kit pickup and assign, two booked. Remove 09:00, then original station can be assigned elsewhere.

Model: Object keyed by three fixed slots 09:00, 09:15, 09:30, values station names. Reject occupied time or duplicate station, then Remove deletes assignment.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2/3 BOOKED`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No export, reminder, or physical training plan.

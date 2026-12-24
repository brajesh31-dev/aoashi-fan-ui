# Bib Colors: usage

Customize two contrasting fictional team bibs and detect matching colors.

## Quick walkthrough

Set home color equal to away color and inspect warning.

1. Set `#a` to `#365183`.

The sample should display **MATCHING COLORS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set first #365183 to match second: MATCHING COLORS. Set second #ffdb62, Swap first becomes #ffdb62. Equal hex detection is not visual contrast analysis.

Model: Two native hex color values map to inline Home/Away backgrounds. Equality produces warning but does not reject value. Swap exchanges values and redraws.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `MATCHING COLORS`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No export, official equipment, or color accessibility certification.

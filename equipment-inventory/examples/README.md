# Equipment Inventory: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `equipment-inventory/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Issue one of the four sample balls.

Expected: `16 AVAILABLE` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Issue Ball once: 16 available, Return enabled. Return: 17; Return disabled. Issue Ball four times: Ball zero and Issue disabled; select Cone still enabled.

Native selector, named action buttons, each row count/maximum and total. Disabled controls enforce stock bounds; do not bypass programmatically.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No live inventory, real transaction or export.

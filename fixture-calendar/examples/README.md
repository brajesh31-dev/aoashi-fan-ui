# Fixture Calendar: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `fixture-calendar/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add North Club for sample date and reject same date/name.

Expected: `1 FIXTURES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add North Club on Dec 24 twice ⇒ one. Set Dec 20 South Club ⇒ first row South. Add North on another date ⇒ accepted. Remove one row and inspect remaining order.

Native date/text, named Remove controls, conflict status. Repeated opponent names on different dates create similar button names; choose row by visible date.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real fixture schedule, calendar notifications or export.

# Club Journal: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `club-journal/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Save prefilled Team spirit note for sample date.

Expected: `1 ENTRIES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Save initial Team spirit note. Add earlier dated different note, it appears first. Export two records in order. Remove row one, export remaining; remove last disables Export. Blank note rejected.

Native date and textarea fields, named Remove entry buttons, visible count. Avoid entering personal team information. Duplicate same date allowed.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. club-journal.json array {date,note}, explicit offline download only.

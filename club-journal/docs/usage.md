# Club Journal: usage

Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive.

## Quick walkthrough

Save prefilled Team spirit note for sample date.

1. Set `#date` to `2026-12-24`.
2. Activate `#save`.

The sample should display **1 ENTRIES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Save initial Team spirit note. Add earlier dated different note, it appears first. Export two records in order. Remove row one, export remaining; remove last disables Export. Blank note rejected.

Model: Array of date/note objects; Add requires nonempty date and trimmed note, clears note after success, sorts ascending date. Removal by rendered index. Export enabled for nonempty list.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 ENTRIES`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

club-journal.json array {date,note}, explicit offline download only.

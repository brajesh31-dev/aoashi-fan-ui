# Roster Filter: embedding

After cloning the collection, serve its root over local HTTP and open `roster-filter/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="roster-filter/index.html" title="Roster Filter interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./roster-filter --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-aoashi-roster-filter-0.1.0.tgz
```

## Separate software-only v0.1.1 candidate

The exact source JS contains six fixed named franchise-character sample records, not just the illustrated HTML. This component is excluded from the new v0.1.1 original-code-only distribution; the original local example and named source records remain unchanged. Historical v0.1.0 source/registry records are unchanged; the new code-only candidate has independent versioning and reviewed exact contents. No v0.1.1 install command is provided for this held chapter. Historical artifacts, where they exist, are not this new software-only candidate.

For the illustrated source, HTML, CSS and JS are sibling files; keep relative paths and original asset directory intact. A software-only package is not this source layout. The script uses its companion DOM; it is not a framework package, custom element or imported runtime class, and dispatches no custom component events. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Fixed six name and role records. Trimmed lowercase query tests name substring and role predicate is conjunctive. Rows are derived output only; no deletion or sorting.

Serve the repository via loopback HTTP; open `roster-filter/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `1 PLAYERS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/aoashi-roster-filter`. Keep existing illustrations in the same source paths. This held chapter is not eligible for the new code-only edition. No real player database, export or eligibility records.

**Integration check:** The search matches names only (not role substrings), with trimmed case-insensitive query and exact role key. Filtered rows are not editable, and output count is the matching fixed-record subset. Named examples are source-only, not new distribution payload data.

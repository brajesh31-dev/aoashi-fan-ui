# Roster Filter

Filter fictional squad members by position and name, showing the matching player count.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional soccer club only.

Install an existing historical illustrated local source archive (not the new code-only payload): `npm install --offline ./brajesh31-dev-aoashi-roster-filter-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

The exact source JS contains six fixed named franchise-character sample records, not just the illustrated HTML. This component is excluded from the new v0.1.1 original-code-only distribution; the original local example and named source records remain unchanged. Historical v0.1.0 source/registry records are unchanged; the new code-only candidate has independent versioning and reviewed exact contents. No v0.1.1 install command is provided for this held chapter. Historical artifacts, where they exist, are not this new software-only candidate.

## Component model and actual behavior

Fixed six name and role records. Trimmed lowercase query tests name substring and role predicate is conjunctive. Rows are derived output only; no deletion or sorting.

### Source-specific boundary and state detail

The search matches names only (not role substrings), with trimmed case-insensitive query and exact role key. Filtered rows are not editable, and output count is the matching fixed-record subset. Named examples are source-only, not new distribution payload data.

### Worked walkthrough

Choose Defender: Ashito and Togashi. Query Ashito gives one, query Ren gives zero until role All; then one. Clear search restores six. Whitespace is trimmed.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 PLAYERS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native role selector and search input have labels. Summary counts visible players; no result is expected under incompatible filters. No focusable rows require tracking.

No real player database, export or eligibility records. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

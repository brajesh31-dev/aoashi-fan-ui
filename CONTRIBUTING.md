# Contributing

The collection welcomes independently useful improvements to controls, accessibility, documentation, visual consistency and testing.

1. Confirm a real problem in the current main-branch version, and use fictional test data.
2. Describe the interaction or documentation change. Preserve the unofficial fan-project attribution and original-code-only license.
3. Work in a local checkout (or contributor fork), keeping the upstream repository's single `main` branch. Each commit must change exactly one genuine path. Avoid generated padding, mechanical duplicates or rewriting history.
4. Run the component-specific browser scenario, all contract checks and applicable packaging/Pages checks.
5. Provide exact reproduction and verification results in the pull request. Independent review is required where applicable; do not self-approve or bypass protections.

See [architecture](docs/ARCHITECTURE.md), [testing](docs/TESTING.md) and [release process](docs/RELEASE.md). For security findings, follow [private reporting](SECURITY.md).

## Candidate scope and review boundaries

The 25-control illustrated source remains intact. Preserve historical v0.1.0 release and public package versions. The proposed original JS/CSS-only v0.1.1 candidate excludes Board, Roster Filter and Attendance due to named content/art coupling; 22 eligible runtime candidates and umbrella need exact original-code allowlists and installed browser evidence. No HTML/art/examples in candidate. Do not use historical neutral stage scripts as v0.1.1 evidence or run registry operations during deferred work.

Focus on real source behavior: native input validation, bounded states, keyboard and visible feedback, local output and exact test fixtures. For example, a queue duplicate rejection differs from a negative fictional budget, and a disabled reserved seat is not network failure. Correct the actual behavior rather than weakening the expected test value.

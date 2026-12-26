# Threat model

Trust boundary: static UI and same-origin fixture files versus browser host, hosting service, package installer and developer test runtime.

| Risk | Control | Verification |
| --- | --- | --- |
| User text interpreted as script | DOM textContent / native control APIs | source safeguards + interaction tests |
| Unexpected external communication | no runtime network API; local examples use relative fixture fetch | static search against runtime functions |
| Accidental fan artwork publication under software license | raw source private, explicit candidate allowlist and deferred publication | manifest/archive validation |
| Dependency drift | exact lock with integrity, audit, no production dependencies | development dependency review |
| Workflow credential overreach | least-privilege workflow jobs, pinned checkouts, no persisted credentials | workflow review |
| Broken release or asset | actual responsive tests, clean offline archive installs, exact Pages asset checks | CI gates |

Residual risks include browser/hosting vulnerabilities, malicious forks or changes, newly reported dependencies and human review mistakes. Do not execute untrusted forks with secrets. Report genuine security issues privately; do not disclose exploit details in public.

## Actual local data boundaries

| Control | Data source | Risk boundary |
| --- | --- | --- |
| Match Notes | user-entered title, highlights, next | explicit JSON download only |
| Club Journal | user-entered date/note | ephemeral sorted array and explicit download |
| Fixture Calendar | date and fictional opponent | local only; no calendar integration |
| Scoreboard and Match Clock | goal events and local elapsed time | no live match feed |
| Club Budget | fictional integer tokens | arithmetic only, no currency or transactions |

Components render free-text labels with textContent so angle brackets are shown as text. Native controls and value checks prevent specific invalid sample states; they are not an application authorization layer. Static scanning flags dynamic evaluation, injection sinks and runtime network primitives; this is not exhaustive penetration testing. Locked dev dependency audit and manual release separation reduce supply-chain risk. If actual vulnerability discovered, preserve necessary reproduction privately, test real fix, and use [triage](TRIAGE_RUNBOOK.md).


## Candidate distribution boundary

Possible leakage includes the named identities in Five-a-side Board, Roster Filter and Attendance and the Board CSS artwork atlas. Exclude these runtimes entirely in v0.1.1, alongside source/neutral artwork, HTML and examples. Inspect path allowlists, exact type/JS/CSS bytes and installed consumer provenance before any future authorization. Retain historical public v0.1.0 artifacts unchanged. This is a distribution-scope control, not a claim that every IP or security issue is resolved.

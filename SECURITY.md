# Security policy

## Supported versions

The current maintained release line is 0.1.x. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/aoashi-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Artifact integrity and scope

Historical v0.1.0 public package versions and release must remain unchanged. Proposed v0.1.1 holds Five-a-side Board (named identities and CSS art atlas), Roster Filter and Attendance (named records), excludes all markup/art/examples, and uses exact audited original JS/CSS, type-only declarations and code-focused metadata/docs. The exact GitHub version 0.1.1 preview is verified. Public npm remains deferred; no public npm registry login, package polling or submission. Review allowlists and installed byte provenance only in authorized preparation. The legacy publisher is not a safe substitute.

Use fictional input in security reproductions: match notes and club journal can create device-local JSON, roster and attendance display fictional identities, and budget arithmetic is not real transaction processing. Keep reports private and avoid testing arbitrary external pages.

# Release process and preservation

The historical v0.1.0 release and 26 public packages exist under the prior neutral-geometry/HTML archive design. Preserve the existing tag, package versions, associated assets and history. Do not relabel historical archives, overwrite a version or infer evidence for a different artifact format. The separately verified GitHub v0.1.1 original-code preview is distinct; public npm remains deferred.

## Proposed candidate scope

- Preserve the 25-control source gallery and original art unchanged.
- Hold Five-a-side Board (named character identities and CSS artwork atlas), Roster Filter and Attendance (named character records) source-only.
- Prepare only 22 reviewed original runtimes plus an umbrella, totaling 23 candidate artifacts, when explicitly authorized.
- Include exact original JS/CSS, 22 audited existing type-only declarations, approved code-focused docs/license and necessary packaging metadata.
- Exclude source and neutral artwork, HTML, gallery code and examples. No held component code in the umbrella.
- Actual npm staging, registry polling, publishing and release operations remain deferred.

The legacy neutral stage-code-packages.cjs and publisher script remain historical; the publisher must not be invoked. The revised packages workflow verifies three offline scopes, while the revised release workflow is manual, exact-SHA and GitHub-only for the 23 preview artifacts. Offline checks are not registry publication. Actual npm staging and submission remain deferred.

## Preflight checklist

| Gate | Required evidence |
|---|---|
| Source identity | Exact revision, unchanged artwork and existing 25-control gallery; maintain main only. |
| Provenance | Original JS/CSS allowlist, no held runtime or unverified franchise material. |
| Static artifacts | Exact type declarations, doc paths, license scope and metadata, no markup/art/examples. |
| Source behavior | Actual contracts, native interactions and browser/fixture results; report unavailable tests explicitly. |
| Consumer evidence | Installed runtime provenance, exact bytes and real native actions using separate authorized fixture markup. |
| Version and integrity | Candidate manifest identities, archive contents and checksums; v0.1.0 remains untouched. |
| Authorization | Exact publication target, version, scope and artifact separately approved. |

Local test and pack success only verifies the particular source or archive inspected. A successful test command does not confirm hosted Pages, registry visibility or public installation. For an authorized future publication, inspect the observed tag target, release attachments, checksums, package names/version, visibility and installed behavior. Do not change visibility or overwrite versions as a workaround.

GitHub's automatic source snapshots may contain existing publicly hosted source art; they differ from reusable original-code-only attachments. Pages hosting of existing gallery assets is also separate from package distribution. Report exact evidence at each stage, not generic green status.

## Record and stop conditions

The v0.1.1 GitHub preview versions and named releases are verified. Record exact source change, scope, test results, excluded source-only controls, component count, artifact digest and unresolved checks. A denied or unavailable registry or browser action is not a passing result. Do not reattempt blocked publication, alter protections or work around missing provenance.

Release notes should describe actual behavior, documentation, compatibility and verification only. Security issues require private reproduction and independently verified mitigation. No invented release dates, package commands, accessibility certification, advisory results or uptime guarantees.

See [changelog](../CHANGELOG.md), [package editions](PACKAGES.md), [verification guide](TESTING.md) and [security](../SECURITY.md).


## Revised offline verification tooling

The planned code-only builder and verifier are tools/build-aoashi-code-packages.mjs and tools/verify-aoashi-code-packages.mjs. Their CLI takes source and output paths. For reference only, when an exact local preparation run is authorized, the documented invocation is:

    node tools/build-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only
    node tools/verify-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only

The offline CI verifies 23 artifacts per scope: GitHub @brajesh31-dev, npm-compatible @brajesh31-dev, and npm-compatible @brajesh31. These are archive validation variants, not registry lookups or submissions. The revised packages workflow performs archive/installed native browser checks; locked test-runtime audit remains separate. The revised manual release workflow is exact-SHA GitHub-only for the 23 candidate previews. The original gallery workflow continues source, browser, examples and SEO evidence; the premium source workflow provides separate source integrity checks. Legacy stage/publisher scripts remain historical; never invoke the publisher for this task. No public npm polling, staging or submission has occurred.

## Verified v0.1.1 GitHub preview

The [exact distribution inventory](STAGING-INVENTORY.md) records 23 verified new GitHub package versions and named releases (22 controls and umbrella), all 69 release attachment digests and sizes, 69 offline archive installs, 396 installed source/type byte comparisons and 597 installed export resolutions. The historical v0.1.0 release and all 26 public package versions remain unchanged. Five-a-side Board, Roster Filter and Attendance have no v0.1.1 version. All 51 live canonical Pages routes and the robots sitemap were verified. Public npm staging for the 46 ready archives and direct CDN verification remain deferred.

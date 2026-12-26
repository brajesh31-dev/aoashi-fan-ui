# Package editions and distribution boundaries

The existing source gallery has 25 controls and 26 WebP illustrations. Its baseline manifest allowlist describes the complete source/gallery edition, not authorization to redistribute every path.

| Edition | Status and purpose | Rights and contents |
|---|---|---|
| Illustrated source | Existing source and Pages | 25 component HTML/CSS/JS documents, fan-inspired WebP, examples and developer files. Original-code MIT does not cover fan art. |
| Historical v0.1.0 | Existing release and 26 confirmed public package names | Historical neutral geometric placeholders, HTML and associated software archive design. Preserve without change. |
| v0.1.1 | Verified public GitHub preview; public npm deferred | 22 eligible original JS/CSS runtimes, exact source-derived type-only declarations, original-code docs/licenses and packaging metadata; no HTML, art, SVG placeholders or examples. |
| Source-only holds | Five-a-side Board, Roster Filter, Attendance | Board has named identities and an artwork-backed CSS atlas; Filter and Attendance contain named character records. Keep them in source only. |

The 22 audited eligible runtimes plus one umbrella (23 verified packages) passed exact path and installed provenance validation. This does not reduce the 25-control source gallery. The umbrella may not contain held runtime or source art. Do not substitute neutral decoration to work around a hold; a rights-safe redesign would require separate review and testing.

## Source archives versus a proposed code-only artifact

Baseline source manifests are private. The legacy offline source verification creates 26 temporary full-source packs, including artwork and developer files. The old stage script used neutral artwork and HTML for its historical release. Neither proves the v0.1.1 artifact is ready; the separate new workflow supplies verified evidence.

The candidate allowlist includes only reviewed original JS/CSS, 22 audited existing type-only component declarations, valid original-code documentation and license, and necessary packaging metadata. Remove HTML, examples, gallery code, WebP, source artwork and replacement SVG. Source markup and artwork may be separate authorized browser test fixtures, never archive payload.

## Consumer verification and scope

A host needs compatible native markup; the source IIFEs do not expose an imported runtime factory or CustomEvent API. Verify installed JS/CSS response paths and exact bytes, real native state transitions using isolated fixture documents, and type declaration integrity. Never fall back to source runtime for installed evidence. Check current archive file allowlists and digest, then install the actual local artifact in a temporary consumer with lifecycle scripts disabled and offline operation only.

Actual npm staging and submissions remain deferred. Do not authenticate, poll registries, dispatch publication workflows or overwrite historical versions based on this guide. The historical v0.1.0 source release and 26 packages remain unchanged; the proposed version is not available until separately authorized and verified.

See [installation](INSTALLATION.md), [release](RELEASE.md), [testing](TESTING.md), and [notice](../NOTICE.md).


## Revised offline verification tooling

The planned code-only builder and verifier are tools/build-aoashi-code-packages.mjs and tools/verify-aoashi-code-packages.mjs. Their CLI takes source and output paths. For reference only, when an exact local preparation run is authorized, the documented invocation is:

    node tools/build-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only
    node tools/verify-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only

The offline CI verifies 23 artifacts per scope: GitHub @brajesh31-dev, npm-compatible @brajesh31-dev, and npm-compatible @brajesh31. These are archive validation variants, not registry lookups or submissions. The revised packages workflow performs archive/installed native browser checks; locked test-runtime audit remains separate. The revised manual release workflow is exact-SHA GitHub-only for the 23 verified previews. The original gallery workflow continues source, browser, examples and SEO evidence; the premium source workflow provides separate source integrity checks. Legacy stage/publisher scripts remain historical; never invoke the publisher for this task. No public npm polling, staging or publication has occurred.

## Verified v0.1.1 GitHub preview

The [exact distribution inventory](STAGING-INVENTORY.md) records 23 verified new GitHub package versions and named releases (22 controls and umbrella), all 69 release attachment digests and sizes, 69 offline archive installs, 396 installed source/type byte comparisons and 597 installed export resolutions. The historical v0.1.0 release and all 26 public package versions remain unchanged. Five-a-side Board, Roster Filter and Attendance have no v0.1.1 version. All 51 live canonical Pages routes and the robots sitemap were verified. Public npm staging for the 46 ready archives and direct CDN verification remain deferred.

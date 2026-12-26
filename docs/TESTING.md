# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to the installed module path when needed
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package preparation rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=five-a-side-board`. Contract tests can also be run directly with `node --test five-a-side-board/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## Gate definitions and evidence

| Gate | Scope | Expected evidence |
| --- | --- | --- |
| Static contract | 25 components, control/output IDs, files, typed selectors, fixtures | 25 passing cases, no missing assets |
| Original browser | 25 standalone panels + gallery at three widths | 78 actual interaction/viewport cases |
| Example browser | independent iframe example for each panel, three widths | 75 verified fixture cases |
| Source package | each of 25 + umbrella, clean temporary install/cache | 26 explicit offline archive installs |
| Historical neutral staging | legacy neutral SVG/HTML design | historical v0.1.0 evidence, not candidate |
| Proposed consumer verification | exact installed JS/CSS and separate authorized fixture markup | pending, 22 candidates plus umbrella |
| Built Pages examples | explicit 205-file runtime/example artifact | 75 actual cases and baseline 205 exact source files |

These counts describe the implemented suite, not a claim that future runs cannot fail. Source and code-only production runtimes have zero npm dependencies. The browser development runtime is version/integrity locked and audited independently. Advisory audit and managed browser downloads require access to their official services. If an installer fails, record the failure, do not claim managed CI success based only on an already-installed local browser.

## Targeted defect reproduction

1. Start with a fresh local server and initial state.
2. Reproduce on the relevant standalone panel rather than only a gallery preview.
3. For a fixture failure, inspect actual selectors and state values; the fixture drives native button events and bubbling input/change. Confirm expected values match independently verified behavior.
4. Use TEST_ONLY to restrict browser testing while debugging, then run all cases when finished.
5. For failure in archive installs, use clean cache and explicit offline flags; check actual included files and package private guard, not just npm exit code.

The board test checks real swap, portrait offset, shape and Undo. The fixture test checks duplicate rejection and sort. The station test checks duplicate station rejection. The note test checks JSON contents. The memory game checks pair, moves and reset. These examples show why a screenshot is insufficient: test transitions, derived state and rejected actions.

## Confirm the Pages artifact

The builder creates an explicit baseline 205-file artifact: root gallery runtime, cover and catalog, and eight runtime/example paths per component. The example suite can be pointed at the assembled directory, checking actual path resolution without depending on files omitted from the artifact. After publication, require successful verify/deploy jobs at the exact main commit, then compare live asset bytes. No release or package delivery claim before verification.

For manual accessibility review see [accessibility](ACCESSIBILITY.md); for issue handling see [triage runbook](TRIAGE_RUNBOOK.md).

## Worked regression walkthrough

Suppose board swap appears to duplicate Yuma. Reproduce from a fresh standalone page, select Yuma and assign Keeper. Inspect the rendered five position buttons; front now contains Ashito. Verify uniqueness count and portrait offset. Switch Box, Undo shape and Undo swap; original Diamond order returns. If test fails, review selection identity and order permutation, not just visual image. Do not weaken the assertion.

For fixture conflict, add initial North Club twice at same date. Count stays one. Add South Club on earlier date; row sorts to first. Duplicate name at a different date is allowed. Compare accepted rows and visible status before altering fixture expectation. Queue duplicate rejection differs: name unique only while queued, may be added again after completion.

A stale selector can fail after Role Tally or Highlight Arrangement regenerates rows. Start clean, locate actual named button or known initial grid position, and verify disabled states. Observe whether focus is preserved; a working click test does not imply perfect keyboard operation. Test actual chronological or adjacent order as well as count.

## Package archive evidence

The offline gates use fresh temporary directories, explicit offline configuration, no lifecycle scripts, and validate installed files. Inspect archive names and content rather than relying on working local node_modules. For legacy full-source packs the umbrella contains the gallery and all component entry points; standalone source archives include artwork, markup and developer fixtures. Historical v0.1.0 neutral archives likewise differ from the proposed v0.1.1 format. The new candidate explicitly excludes HTML, images and examples; confirm installed-original path allowlists rather than applying legacy SVG checks.

Before dispatching any publication, ensure the checked archive is the actual one being published. Compute digest bytes and compare to generated manifests. A version conflict or mismatch is not resolved by overwriting. Read [release](RELEASE.md) for exact preflight and retry boundaries.


## Candidate-specific gate (deferred)

The historical v0.1.0 neutral-stage checks cover the old edition, not the proposed v0.1.1 original-code-only archive. Hold Five-a-side Board, Roster Filter and Attendance. When separately authorized, verify 22 audited existing type-only declarations, exactly original JS/CSS and approved docs/licenses/metadata; no HTML, artwork, placeholders or examples. Use separate local source markup/art test fixtures for each eligible installed consumer, check exact response bytes and path provenance, and fail on source-runtime fallback. Do not run staging or registry tests now. Record actual result counts and any unavailable browser evidence separately.


## Revised offline verification tooling

The planned code-only builder and verifier are tools/build-aoashi-code-packages.mjs and tools/verify-aoashi-code-packages.mjs. Their CLI takes source and output paths. For reference only, when an exact local preparation run is authorized, the documented invocation is:

    node tools/build-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only
    node tools/verify-aoashi-code-packages.mjs --source . --output /tmp/aoashi-code-only

The offline CI verifies 23 artifacts per scope: GitHub @brajesh31-dev, npm-compatible @brajesh31-dev, and npm-compatible @brajesh31. These are archive validation variants, not registry lookups or submissions. The revised packages workflow performs archive/installed native browser checks; locked test-runtime audit remains separate. The revised manual release workflow is exact-SHA GitHub-only for the 23 candidate previews. The original gallery workflow continues source, browser, examples and SEO evidence; the premium source workflow provides separate source integrity checks. Legacy stage/publisher scripts remain historical; never invoke the publisher for this task. No new registry polling, npm staging or publication is authorized now.

## Verified v0.1.1 GitHub preview

The [exact distribution inventory](STAGING-INVENTORY.md) records 23 verified new GitHub package versions and named releases (22 controls and umbrella), all 69 release attachment digests and sizes, 69 offline archive installs, 396 installed source/type byte comparisons and 597 installed export resolutions. The historical v0.1.0 release and all 26 public package versions remain unchanged. Five-a-side Board, Roster Filter and Attendance have no v0.1.1 version. All 51 live canonical Pages routes and the robots sitemap were verified. Public npm staging for the 46 ready archives and direct CDN verification remain deferred.

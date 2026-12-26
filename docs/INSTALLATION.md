# Installation and consumer integration

## Illustrated source

Use an authorized checkout and start a standard-library HTTP server on loopback from the root:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. Search and filter chapters; the preview iframe loads the same standalone document as the chapter link. The local gallery and standalone browser runtime need no build framework, API key or production npm dependency. Keep their existing relative files intact. The example harness loads local JSON and is best used on HTTP rather than file URLs.

Try [Five-a-side Board](../five-a-side-board/index.html) as an existing local source demo: choose a squad identity, swap positions and undo. Its artwork atlas is a source dependency, not code-package content. Roster Filter and Attendance also remain source-only in the new candidate because of named character records. All 25 source controls stay available.

## Distinct distribution editions

The historical v0.1.0 release and 26 public packages use the prior neutral-geometry/HTML archive design. Preserve them unchanged. The verified public GitHub v0.1.1 original-code-only preview covers 22 eligible controls plus an umbrella; no component HTML, gallery, art, neutral SVG or examples. It includes the reviewed original JS/CSS, existing type-only declarations, code-focused docs/license and package metadata. Public npm staging and publication remain deferred. Use the explicitly versioned GitHub Packages instructions and standard authentication.

Only after an authorized and reviewed local artifact actually exists, install that exact local file into a separate consumer directory with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

The local path is an example; use the actual verified tarball from the named GitHub release and [inventory](STAGING-INVENTORY.md).

## Compatible consumer markup

The native scripts depend on actual expected DOM IDs and controls; they do not provide a JavaScript import constructor, custom element factory, CustomEvent detail API or documented teardown. Supply compatible host-owned HTML after examining the source chapter and its typed selector contract. Load the stylesheet and script after the expected markup is present. Keep document IDs unique and isolate styles appropriately. Supply original or properly licensed host assets; the candidate has no visual gallery or neutral decorative fallback.

Installed-package verification should load the exact installed JS/CSS from its actual package paths. Separately authorized source HTML/WebP can serve as isolated local test fixtures without entering the distributed archive. Assert exact runtime URL and bytes, actual native interaction and retained type declaration integrity. A source test is not installed evidence.

## Troubleshooting

- Empty gallery: confirm local server root and complete relative chapter directories.
- Example fixture failure: use HTTP and check local fixture path, script and result text.
- Unresponsive host control: check required IDs, markup order, native input events and document isolation.
- Missing art in proposed code-only candidate: expected; host markup/assets are your responsibility. Do not copy held content to work around it.
- No confirmed artifact available: use authorized source; do not guess registry versions, switch registries or authenticate unnecessarily.
- Credentials belong in secure storage, never in source files, examples, screenshots, issue comments or logs.

Development browser tests depend on a separate locked Playwright runtime, not a production panel dependency. Tests requiring an unavailable browser remain pending rather than triggering installation workarounds. Read [testing](TESTING.md), [package editions](PACKAGES.md), [theme customization](THEME_CUSTOMIZATION.md) and [tutorials](TUTORIAL_TEAM.md).

## Verified v0.1.1 GitHub preview

The [exact distribution inventory](STAGING-INVENTORY.md) records 23 verified new GitHub package versions and named releases (22 controls and umbrella), all 69 release attachment digests and sizes, 69 offline archive installs, 396 installed source/type byte comparisons and 597 installed export resolutions. The historical v0.1.0 release and all 26 public package versions remain unchanged. Five-a-side Board, Roster Filter and Attendance have no v0.1.1 version. All 51 live canonical Pages routes and the robots sitemap were verified. Public npm staging for the 46 ready archives and direct CDN verification remain deferred.

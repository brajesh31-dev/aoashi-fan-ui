# Frequently asked questions

## Is this an official anime product?

No. It is an independent fan-inspired software collection with original generated illustrations and original source software. The software-only MIT grant excludes fan imagery and underlying anime property. See [attribution](../NOTICE.md).

## Do the panels share data?

No. Each standalone page owns a small local state model. The gallery iframe previews the selected page. Examples send no external request beyond same-origin fixture and asset loading. Reopening or refreshing generally recreates baseline state. Some panels have explicitly labeled local JSON downloads, but exports are independent files, not synchronized records.

## Is this an official soccer or club management tool?

No. The fictional panels demonstrate independent UI models; no official match data, actual player decisions, training instructions, financial transactions or personnel records. Match Clock is a local demonstration clock only.

## Why is the roster empty after choosing a role?

The name and role filters intersect; a player might not satisfy both. Clear query or choose All to return matching rows. The original records are fixed.

## Why are buttons disabled?

Role Tally disables plus at five slots and minus at zero. Stock Issue stops at zero and Return stops at original max. Queue has no Complete when empty. Undo requires a saved event, point or prior arrangement, depending on panel. These are local state constraints, not network problems.

## Can I install the artwork from a public npm registry?

The illustrated source manifests are private to protect against accidental registry publishing. Offline local tarballs are tested. Historical v0.1.0 release and package edition used neutral SVGs and HTML. Proposed v0.1.1 is original JS/CSS-only and deferred, with three source-only holds. No new publication, login or submission is requested. See [package editions](PACKAGES.md).

## Do tests prove every interaction is accessible and secure?

No. Native control/feedback, viewport and actual interaction tests, static security checks and locked advisory audits are useful layers. They do not establish full WCAG certification or absence of all vulnerabilities. Review [accessibility](ACCESSIBILITY.md), [testing](TESTING.md), [threat model](THREAT_MODEL.md), and report issues through the proper route.


## Why are three controls missing from the proposed package scope?

Five-a-side Board uses named identities and its CSS portrait atlas; Roster Filter and Attendance contain named character records. They remain working in the 25-control illustrated source but not the deferred v0.1.1 candidate. The other 22 candidates plus umbrella are reviewed independently. The historical v0.1.0 public package versions remain unchanged.

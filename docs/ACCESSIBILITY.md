# Accessibility engineering and manual inspection

This collection uses native form controls, visible feedback, and accessible names where dynamic controls need them. It has actual responsive browser checks for 25 components plus the gallery at 930, 390 and 320 CSS pixels. Those checks are meaningful, but they are not an accessibility certification; manual assessments are still necessary.

## Review setup

Use a local HTTP server, a modern browser and keyboard. Begin at the gallery, check category/search controls, choose Try panel, and follow the standalone link. Then repeat at narrow width and with reduced motion. Vary browser zoom to 200%. Avoid judging success from artwork alone: labels, summaries, amounts and ready/invalid status convey model state independently.

## Component-specific review matrix

| Feature | Test with keyboard | Check feedback |
| --- | --- | --- |
| Five-a-side Board | Tab to player, Enter, select position, swap | aria-pressed, role and name order, undo |
| Roster Filter | type name, select role | intersection count and zero results |
| Role Tally | named minus/plus | five-slot cap and disabled zero removal |
| Substitution Queue | select reserve, Add, Move up, Complete | order and duplicate status |
| Match Clock | Start, Pause, Add minute, Reset | elapsed text and disabled running state |
| Scoreboard | Home/Away, Undo | scores and ordered history |
| Attendance/Travel Packing | Space on labeled checkboxes | checked state, textual count and meter |
| Equipment Inventory | select, Issue/Return | textual per-item count and disabled boundary |
| Club Journal | enter date/note, save/remove/export | count, disabled export |
| Badge Pattern/Memory | activate numbered buttons | names and focus; matching state |

For other controls, open their own accessibility review guide from the catalog. Dynamic redraws can recreate nodes; some explicitly restore focus, others may require moving to another reachable control. Record this behavior, particularly when a button disappears or disables after activation.

## Layout and motion

At each test width verify document horizontal scroll does not exceed viewport. Check form controls, labels and status wrap naturally. The component preview iframes resize to the embedded content; check the standalone panel as well. At reduced motion, gallery scroll selection avoids smooth scrolling. The test configurations use reduced motion at 320 CSS pixels.

Art may be decorative when independent model labels supply the same information. Do not place essential instruction solely in image pixels or create duplicate spoken labels without reviewing impact. Historical v0.1.0 neutral SVG fallback should preserve controls and meaning independent of fan artwork.

## Report and regression

Use the accessibility issue form with commit, component, browser, viewport, assistive technology where relevant, focus sequence and observed versus expected result. Include only fictional example content. If a genuine security issue occurs, use the private security process. For fixes update source and tests together, then repeat real browser cases and manual review. See [testing](TESTING.md), [contribution guide](../CONTRIBUTING.md) and [support](../SUPPORT.md).


## Host-owned markup review

The deferred v0.1.1 candidate contains no HTML, including no accessibility markup. An integrating host must retain explicit field labels, button names, selected/disabled feedback and target IDs from the applicable contract. Five-a-side Board, Roster Filter and Attendance remain source-only. Verify installed runtime with host markup separately; source example accessibility observations do not automatically transfer. Do not describe color-only bib/stripe changes as accessible without checking text feedback.

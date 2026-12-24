# Club Journal: visual tokens

Design chapter: **Design**. Grass green, indigo ink, gold and cream accent the illustrated matchday program. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#202b50`
- `--jade`: `#286341`
- `--paper`: `#fff7dc`
- `--cream`: `#fff9e8`
- `--red`: `#286341`
- `--gold`: `#e2b242`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state customization

Native date and textarea fields, named Remove entry buttons, visible count. Avoid entering personal team information. Duplicate same date allowed.

Use the actual properties above as override targets while preserving contrast, text labels, hit area and focus rings. Test the representative sample and extended walkthrough at desktop and narrow widths. Do not represent status using color alone or claim official affiliation. Neutral SVG art replaces fan-inspired WebP in distribution; preserve original source illustration rights notice. club-journal.json array {date,note}, explicit offline download only.

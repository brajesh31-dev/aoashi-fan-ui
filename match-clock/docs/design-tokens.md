# Match Clock: visual tokens

Design chapter: **Matchday**. Grass green, indigo ink, gold and cream accent the illustrated matchday program. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#202b50`
- `--jade`: `#365183`
- `--paper`: `#fff7dc`
- `--cream`: `#fff9e8`
- `--red`: `#286341`
- `--gold`: `#e2b242`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state customization

Named Start/Pause and disabled states; visible MM:SS and summary. Running updates every 150ms but whole seconds displayed; no announcement claim. Browser throttling may affect drawing cadence.

Use the actual properties above as override targets while preserving contrast, text labels, hit area and focus rings. Test the representative sample and extended walkthrough at desktop and narrow widths. Do not represent status using color alone or claim official affiliation. Preserve original source illustration rights notice. The planned v0.1.1 code-only archive has exact original JS/CSS, vetted type-only declarations and software notices but no HTML or artwork. Supply compatible authorized markup; no neutral SVG replacements are generated. No synchronized or official match clock, export, alarm or persistence.

# Five-a-side Board: visual tokens

Design chapter: **Team**. Grass green, indigo ink, gold and cream accent the illustrated matchday program. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#202b50`
- `--jade`: `#286341`
- `--paper`: `#fff7dc`
- `--cream`: `#fff9e8`
- `--red`: `#286341`
- `--gold`: `#e2b242`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state customization

Named squad buttons carry aria-pressed and focus is restored after redraw. Field buttons include role/name and allow direct swap. Native select positions are zero-based values with descriptive labels. Undo disabled on empty history.

Use the actual properties above as override targets while preserving contrast, text labels, hit area and focus rings. Test the representative sample and extended walkthrough at desktop and narrow widths. Do not represent status using color alone or claim official affiliation. Preserve original source illustration rights notice. This chapter is held source-only for the new v0.1.1 code-only distribution. No export, real tactical advice or persistence.

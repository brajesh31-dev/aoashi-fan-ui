# Design system

The illustrated gallery uses sunlit football club stationery with grass green, indigo, cream and gold accents. Preserve legible text and distinguish action state from visual decoration. Each component's design token file is a snapshot of its actual CSS custom properties; if a CSS update changes a token, update its contract too.

Historical v0.1.0 neutral SVG artwork was a fallback, not fan illustration. Proposed deferred v0.1.1 contains no markup/art or neutral SVG fallback. Hosts supply compatible original markup and appropriately licensed assets; three held components stay source-only.

## Applying actual CSS tokens

See [theme customization](THEME_CUSTOMIZATION.md) for override approach. Each panel's design/tokens.json reflects its own stylesheet, and its design guide describes real state feedback. Do not replace selectors or switch artwork rights to implement a particular visual theme. Native control labels, focus rings, status text and invalid-state messages remain essential design elements, not decoration. Use the fixture and browser assertions to confirm interaction after any style change.


## Preserve state meaning in host markup

A host integrating candidate CSS must keep the documented native selectors and visible output semantics. Bib colors distinguish a color match; Role Tally and Equipment Inventory communicate bounds through numbers and disabled buttons; design patterns are visible local geometry. Visual substitution must not remove status text or introduce borrowed artwork. Test the actual computed style and output in the installed consumer document.

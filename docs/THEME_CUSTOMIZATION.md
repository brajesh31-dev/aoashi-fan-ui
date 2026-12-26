# Theme customization without breaking interaction

The gallery uses a sunlit matchday program: grass green, indigo ink, cream and gold. Each panel owns its stylesheet; no global theme system. Consult design/tokens.json and local design guides for actual values.

## Add reviewed local overrides

Load a separate stylesheet after the component CSS. Start with one color or border property, keep IDs/classes referenced by JavaScript. Host CSS cannot reach same-origin iframe automatically. Five-a-side Board uses portrait background position and field shape data attributes; preserve image crop and role labels when changing layout.

At [Bib Colors](../bib-colors/index.html), native inputs set inline backgrounds. Matching-color warning checks equality, not contrast. Do not override both backgrounds to identical colors while summary says distinct. [Field Stripes](../field-stripes/index.html) derives SVG geometry from count and direction; replacing it with a static pattern hides behavior. [Badge Pattern](../badge-pattern/index.html) uses data-color and labeled stitch buttons; preserve all labels and focus.

## Verify visual and keyboard meaning

At 930, 390 and 320 CSS pixels, check keyboard, hover, selected states, disabled actions and summary. Test with reduced-motion preference and zoom. [Team Poster](../team-poster/index.html) uses style dataset and actual title/date; keep both textual values readable under Night style. [Kit Size Distribution](../kit-size-distribution/index.html) exposes labels/counts alongside bars. Neutral code-only art must remain functional, and source and staged editions must pass independently.

Document old/new properties, component scope and actual screenshots if useful. Run contracts, browser, embedding and archive gates; do not claim accessibility or performance certification.



## Art and scope boundary

The historical neutral-art v0.1.0 edition and proposed pure-code candidate differ. Do not assume a new package will contain CSS-linked art, HTML or replacement SVG. Five-a-side Board's artwork-linked CSS and named identity model remain source-only along with Roster Filter and Attendance. Customize compatible eligible controls with host-owned native markup and appropriately licensed art; recheck labels, focus, contrast and exact selectors.

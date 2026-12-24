# Team Poster: usage

Compose a fictional sporting poster with live title, date, contrast and layout choices.

## Quick walkthrough

Edit title and switch decorative poster theme to Night.

1. Set `#title` to `Friendly Cup`.
2. Set `#style` to `Night`.

The sample should display **Friendly Cup** at `#title-out`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set Friendly Cup, style Night: heading changes and poster data-style Night. Clear title: INCOMPLETE. Restore title and clear date: incomplete; restore date ready.

Model: Title/date strings mirrored using textContent; style sets data-style. Ready requires trimmed title and nonempty date. Inputs update preview immediately.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Friendly Cup`; the full interaction test covers additional behavior. These exercises use fictional football club sample data, not connected services.

No publishing, event booking or image export.

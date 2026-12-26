# Executable examples

Serve the checkout over local HTTP, navigate to a component's examples folder and press Run sample. The iframe loads the real component; the example fetches its sibling scenario.json, checks its same-origin document, triggers the listed action(s) and compares exact text to an expected value.

Scenario schema:
- component/title/description identify the case;
- actions are {kind: "click", selector: "…"} or {kind: "value", selector: "…", value: "…"};
- expected is {selector: "…", text: "…"}.

Use native DOM values for selects, ranges and color fields. Examples do not accept arbitrary remote selectors or upload data. Reload the panel before repeating. Source examples are developer aids and should not be embedded from an untrusted origin. Type declarations document the fixture shape.

The gallery browser tests and component interaction suites exercise more states than a single example. The example suite checks every sample at three widths.

## Three representative fixtures

- [Five-a-side Board](../five-a-side-board/examples/index.html): select Yuma, Swap, choose box; assert 5/5 UNIQUE · BOX.
- [Scoreboard](../scoreboard/examples/index.html): add Home and Away, Undo then expect 1 : 0.
- [Club Budget](../club-budget/examples/index.html): set gear allocation to eighty; assert OVER BUDGET.
- [Badge Pattern](../badge-pattern/examples/index.html): color first two stitches; assert 2/25 STITCHES.

Fixtures are not recordings or screenshots. The embedding harness uses the actual same-origin document, finds real native controls and dispatches both input and change with modified values. It compares real rendered text. Run a sample from fresh state, then Reload. Browser tests validate additional interaction boundaries, not merely fixture completion. If a component depends on dynamic accessible labels, refresh when a filtered/re-rendered button disappears rather than targeting stale nodes.


## Source fixtures are test evidence, not distribution payload

The existing executable scenarios use local source HTML, JSON and artwork via a same-origin iframe. Future JS/CSS-only candidate testing should retain these as separate authorized fixtures and load original installed runtime through verified package URLs, never include examples or HTML in the artifact. Five-a-side Board, Roster Filter and Attendance examples remain source-local. Source fixture behavior cannot establish proposed package availability.

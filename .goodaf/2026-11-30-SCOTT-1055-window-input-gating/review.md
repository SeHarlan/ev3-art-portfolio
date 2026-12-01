# Review: SCOTT-1055 Selector icons can't be clicked or double-clicked; windows take input only while active

Tier: Standard (two causes found: Sk3tch's `.p95-icon` style collides with `WorkSelector.tsx:86`, and closing doesn't remove a window from the order, `WindowsProvider.tsx:64` / `Window.tsx:178`; plus key leaks to background windows and `STEV3.tsx:40` checks R3MIX)
Reviewed: 2026-11-30 · main at 747f9cc · reviewed a41ee82 · final 1fb5f03 · follow-up 1 final 891921c
Panel: general, Codex (follow-up 1: general, Codex)
Oracle check: no oracles
Rounds: 2 (round-2 re-review found F4 only half fixed, and two rounds is the limit); round 1 fixed F2 in F1's commit af77b18 instead of its own commit, by the fixer's choice. Follow-up 1: 0 rounds (no admitted findings)
Counts: 4 fixed, 1 ask (done in follow-up 1), 1 tracked, 1 dropped

## Acceptance checks

Run on a41ee82 before fixes, again on 1fb5f03, and again on follow-up 1's 891921c; all passed.

- 1 One click selects and a double-click opens a selector icon after Sk3tch, also from behind another window: pass — browser check on http://localhost:3055 → after Sk3tch closed (`#p95-paint-styles` still present, option `pointerEvents` `auto`), one click set `aria-selected="true"` on "on being human" with 2026's title bar highlighted; with Welcome on top, one click on techtonic selected it and brought 2026 forward; a double-click on "on being human" from behind Welcome opened it
- 2 After Enter opens a work, arrows don't move the selector; 3xGP keys only while 3xGP is active: pass — browser check → after Enter on 2026's techtonic then →→, the folder's selection unchanged and `document.activeElement` BODY; a window keydown listener saw `c` defaultPrevented `true` with 3xGP active on "that which blooms", `false` with 2024 active, `false` with R3MIX active (R3MIX case run on a41ee82; the 3xGP cases were not rerun on 891921c, whose diff doesn't touch key gating)
- 3 Closing or minimizing the top window makes the next one active: pass — browser check → after closing the top window, the next one got `bg-windowsHeader` and its taskbar button `active`; after minimizing, the same; Welcome's "My Computer" link acted on the first click after a minimize
- 4 New tests: pass — `yarn test` → exit 0, 53 pass, 0 fail (52 before follow-up 1); `npx tsc --noEmit -p tsconfig.json` → exit 0

## Asks

- A1. [must-fix] While a work's Seed field is open (Maurer Expanse, it's just noise, DUET, ITB, remember.exe), a click on another window or its taskbar button gets undone, and the seed window stays on top. Until the user closes the Seed field with Escape, Use or Clear, they can't switch windows by clicking. From F4. Recommend: change — give SeedDropdown's focus effect a `[seedOpen]` dependency list, so it focuses the field once on opening instead of after every render (the round-2 fixer tried this in the browser and the other window then stayed active; it reverted that change, so it isn't committed).
  Answer: 2026-11-30 "All as recommended" → change
  Done: 2026-11-30, 891921c

## Tracked follow-ups

- T1. [test coverage] Add the other half of the two new guard tests: `onPointerDownCapture` on a background window pushes a new order, and `focusPiece` on the active window focuses its iframe, so a guard that grows too broad fails a test. From F6.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1055-window-input-gating · dev server: http://localhost:3055
- Open Maurer (2023 folder), click Seed, then click another window or its taskbar button → the other window comes forward and stays active (A1, fixed in follow-up 1). Clicking back to Maurer leaves the Seed field open but no longer focused; click into it to type.
- With a folder active and Welcome open behind it, press Shift+Tab a few times → once focus enters Welcome, Welcome's title bar highlights and it takes the keys (new: focus now activates a window).
- In 2026, select "on being human" and press Enter → it opens its own piece selector, but that selector doesn't take keyboard focus; arrows do nothing until you click it.

## Findings

- F1. [fixed af77b18] components/Window.tsx:88 Tab moved focus into a background window (title-bar buttons, another selector's listbox), which then took arrows, Enter and Space while another window stayed highlighted; minimized windows kept their focusables in the tab order. Found by: general, Codex. Verifier: admit — reachable with a plain Tab press, and breaks "Only the active window takes keys".
- F2. [fixed af77b18] components/Window.tsx:118 A minimized window's `pointer-events-none` didn't stop descendants marked `pointer-events-auto`, so a minimized Find's invisible Randomize still opened a random work. Found by: Codex. Verifier: admit — `pointer-events` is inherited and Randomize overrides it on purpose; breaks done-when 3.
- F3. [fixed aef21a1] components/Window.tsx:113 Sk3tch cancels pointerdown in a capture listener (open menu, dialog overlay, brush size, zoomed scrollbars), which suppressed the `mousedown` that activated the window, so one click didn't bring an inactive Sk3tch forward. Found by: general. Verifier: admit — Sk3tch mounts in a div, not an iframe, so the iframe exception didn't cover it.
- F4. [ask A1] components/Window.tsx:116 `onFocusCapture={changeOrder}` with SeedDropdown's effect that refocuses on every render made an endless render loop when a Seed field opened ("Maximum update depth exceeded", reproduced), and undoes a click on another window while Seed is open. Found by: re-review of round 1. Verifier: admit — reproduced in headless Chrome and in the browser pane. Round 2 (f1a25f4, `changeOrder` returns early when the window is already on top) ended the loop; the re-review and a browser check confirm the undone click remains.
- F5. [fixed 1fb5f03] hooks/usePieceFocus.tsx:19 A piece that finished loading in a background window focused its iframe, and the new focus activation pulled that window back on top. Found by: re-review of round 1. Verifier: admit — reproduced in Chromium with the piece's load held back.
- F6. [tracked T1] components/windows/windows.test.tsx:248 The two new guard tests cover only the case where the guard does nothing, so a guard that grows too broad would still pass. Found by: re-review of round 2. Verifier: track — both tests fail if their guard is removed, and the positive path is covered by browser checks 1 and 3.
- F7. [dropped] components/windows/windows.test.tsx:311 The A1 repro test swaps out `react.useEffect` and replays effects by hand, so it never switches windows or checks focus release and activation. Found by: Codex (follow-up 1). Verifier: drop — the test fails without the `[seedOpen]` dependency list (2 !== 1 focuses) and pins the one-line fix; the window switch is covered by the follow-up's browser check, and no written rule forbids the mock.

## Bug notes

none

## Follow-ups

- 2026-11-30 follow-up 1: base 5b9c91a, head 891921c; did A1; review: general, Codex, 0 fixed, 0 new asks, 0 tracked, 1 dropped

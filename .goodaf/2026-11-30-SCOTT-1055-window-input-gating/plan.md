# Plan: SCOTT-1055 Selector icons can't be clicked or double-clicked; windows take input only while active

Tier: Standard (two causes found: Sk3tch's `.p95-icon` style collides with `WorkSelector.tsx:86`, and closing doesn't remove a window from the order, `WindowsProvider.tsx:64` / `Window.tsx:178`; plus key leaks to background windows and `STEV3.tsx:40` checks R3MIX)
Branch: goodaf/SCOTT-1055-window-input-gating · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1055-window-input-gating

## Approach

Five small fixes, no new modules.

- **Class collision.** Rename the selector's icon classes from `p95-icon*` to `ev3-icon*`. This follows the site's own `ev3-menu-item` prefix. The vendored `public/sk3tch/app.js` stays untouched. It injects `<style id="p95-paint-styles">` into `<head>` and never removes it, and that style includes `.p95-icon,.p95-glyph{…pointer-events:none}`.
- **Active window.** Derive it in `WindowsProvider` as the last `orderList` entry that is open and not minimized. Closing or minimizing then hands "active" to the next window down without touching the order. `Footer.tsx`'s taskbar "pressed" test reads that same `activeWindow`.
- **Click-through.** `Window.tsx` stops putting `pointer-events-none` on an inactive window's content. Iframes are the exception: they would swallow the mousedown that activates the window, so they stay non-interactive while inactive. Clicks on normal content bubble to the container's `onMouseDown`, which activates the window, and the same click also reaches the icon.
- **Focus release.** When a window goes inactive, it blurs `document.activeElement` if that element is inside its container. That covers a focused listbox, and an iframe focused by `usePieceFocus`.
- **3xGP.** Its key gate compares against `WINDOWS.GP`.

Repro facts, checked in the browser on `main`:
- After Sk3tch has opened once, `getComputedStyle(option).pointerEvents` is `none` on every selector icon.
- With that style disabled, closing Sk3tch left the folder underneath with a gray title bar. Its first click only activated the window, and the second click selected.
- After Enter opened techtonic from the folder, the folder's listbox kept focus, and → moved its selection.

## Files

- `components/WorkSelector.tsx`: rename `p95-icon`, `p95-icon-grid`, `p95-icon-label` and `p95-icon-dither` to `ev3-icon*`.
- `styles/globals.css`: the same renames in the selector rules (around line 356–376). Leave the `--p95-icon-*` color variables alone: they're custom properties, not classes.
- `context/WindowsProvider.tsx`: derive `activeWindow` from the order, skipping closed and minimized windows. Export that as a pure helper so it can be tested.
- `components/Window.tsx`:
  - drop `!isActive` from the content wrapper's `pointer-events-none` (keep it for dragging and resizing);
  - make iframes non-interactive while inactive;
  - blur focus inside the window when it goes inactive.
- `components/Footer.tsx`: the taskbar `active` check uses `activeWindow` from context instead of "last in order and not minimized".
- `components/windows/STEV3.tsx`: line 40 compares against `WINDOWS.GP`.
- New test `components/sk3tchStyles.test.tsx`, and an addition to `components/windows/windows.test.tsx` (see Steps). Append the new file to `package.json`'s `test` script, which lists each test file by hand.

## Steps

1. Rename the selector classes in `WorkSelector.tsx` and `globals.css`. Add `components/sk3tchStyles.test.tsx`:
   - It reads `public/sk3tch/app.js` with `fs`. Paths are relative to `process.cwd()`, since `yarn test` runs at the repo root.
   - It collects every class selector in the bundle's CSS text: the `vl` string and the `p95-paint-styles` block. Extracting `.name` tokens that are followed by `{`, `,`, `:`, `[`, `.`, `>` or whitespace inside those CSS strings is enough.
   - It asserts that none of them equals a class in `renderToStaticMarkup(<WorkSelector …/>)`.
   - Append it to the `test` script.

   Files: `components/WorkSelector.tsx`, `styles/globals.css`, `components/sk3tchStyles.test.tsx`, `package.json`. Checks: 1, 4.
2. `WindowsProvider.tsx`: `activeWindow` = last of `orderList` with `openMap[key] && !minimizedMap[key]`, else `undefined`. Do it via an exported pure function. Then `Footer.tsx` reads `activeWindow` from context for its `active` flag. Add tests to `windows.test.tsx`:
   - top window closed → the next open one is active;
   - top minimized → the next one is active;
   - all closed → `undefined`.

   Files: `context/WindowsProvider.tsx`, `components/Footer.tsx`, `components/windows/windows.test.tsx`. Checks: 3, 4.
3. `Window.tsx`:
   - The content wrapper is `pointer-events-none` only while dragging or resizing.
   - While inactive, mark it with a class, e.g. `ev3-window-inactive`, plus a `globals.css` rule `.ev3-window-inactive iframe { pointer-events: none; }`. A click on an inactive window's iframe then lands on the wrapper and activates the window.
   - Add a `useEffect` on `isActive`. When it turns false and `containerRef.current` contains `document.activeElement`, call `(document.activeElement as HTMLElement).blur()`.

   Files: `components/Window.tsx`, `styles/globals.css`. Checks: 1, 2, 3.
4. `STEV3.tsx:40`: `WINDOWS.R3MIX` → `WINDOWS.GP`. Files: `components/windows/STEV3.tsx`. Checks: 2.

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | After opening and closing Sk3tch, one click selects a selector icon and a double-click opens it, also in a folder behind another window | Browser check on the worktree's dev server: double-click the 2026 folder, double-click Sk3tch, close Sk3tch, single-click "on being human"; then put Welcome on top of 2026, single-click an icon in 2026, then double-click one | The 2026 title bar is highlighted. The first click sets `aria-selected="true"` on the clicked option, both after closing Sk3tch and from behind Welcome. The double-click opens the work. Read the state with `javascript_tool`. | browser check; `components/sk3tchStyles.test.tsx` (new: guards the class collision itself, since a re-vendored bundle could bring it back) |
| 2 | After Enter opens a work from a selector, arrows don't move the selector; 3xGP keys only while 3xGP is active | Browser check: in 2026, select techtonic and press Enter, then press →. Then open 3xGP, open a work from its selector, and press a sketch key it handles; then make R3MIX active and press the same key | After →, the folder's `aria-selected` option is unchanged, and `document.activeElement` isn't inside the 2026 window. 3xGP reacts to its key while active and not while R3MIX is active. | browser check |
| 3 | Closing or minimizing the top window makes the next window active | Browser check: open 2026 over Welcome, close 2026, then reopen it and minimize it | Each time, Welcome's title bar gets `bg-windowsHeader`, its taskbar button shows pressed, and a click in its content acts on the first click | browser check; new tests in `components/windows/windows.test.tsx` (the derivation rule) |
| 4 | New tests | `yarn test` | All pass, including `sk3tchStyles` and the active-window tests | the command itself |

## Hard rules

- Full check: `yarn test` and `npx tsc --noEmit -p tsconfig.json`. Lint: none in this repo, because there's no ESLint config and `next lint` would prompt to create one.
- Don't edit `public/sk3tch/app.js`. The SCOTT-1056 worktree (`goodaf/SCOTT-1056-sk3tch-about`) re-vendors it, and its copy still carries the `.p95-icon` rule.
- p5 sketches gate keys through their `isActiveRef`. Leave them unchanged: p5 binds mouse and key events on `window`, so pointer and focus changes don't gate them.

## Progress

- 2026-11-30 plan written
- 2026-11-30 step 1: selector classes renamed to ev3-icon*; sk3tchStyles.test seen failing on main WorkSelector (shared [p95-icon]), passes after; check 4 passes (browser check 1 runs after step 3)
- 2026-11-30 step 2: activeWindow derived by exported activeWindowOf (topmost open, not minimized); Footer reads it; 3 tests added to windows.test.tsx; check 4 passes, tsc clean (browser check 3 runs after step 3)
- 2026-11-30 step 3: inactive content takes clicks (iframes excepted via .ev3-window-inactive), focus blurs on deactivate; checks 1, 3, 4 pass (browser on :3055: after Sk3tch close, 2026 highlighted, one click selects "on being human", option pointer-events auto with p95-paint-styles present; from behind Welcome one click selects + activates, double-click opens Sk3tch; close and minimize hand active + pressed taskbar to Welcome; minimize run on 2025, as the desktop double-click opened 2025); check 2 runs after step 4
- 2026-11-30 step 3 fix: minimized windows ignore the pointer (see Decisions); browser: 2025 listbox focused then minimized → focus BODY, Welcome active + pressed, desktop double-click on 2026 under the faded 2025 opens 2026; checks 3, 4 pass
- 2026-11-30 step 4: 3xGP key gate checks WINDOWS.GP; checks 2, 4 pass (browser: 2026 techtonic + Enter → focus BODY, two → presses leave techtonic selected; window keydown listener after p5's: `c` defaultPrevented true ×2 with 3xGP active on "that which blooms", false with 2024 active, false with R3MIX active)
- 2026-11-30 simplify: 1 edit (Footer drops unused minimizedMap); skipped: redundant `&& !isMin` in Sk3tch/usePieceFocus (Decisions keep them), real hiding of minimized windows (offsetHeight is read from refs during render, so display:none risks a 0-height layout on restore), a shared useWindowActive hook and renaming the site's other p95-* classes (outside this diff), and merging the drag and inactive pointer rules (changes drag behavior); all checks pass (yarn test, tsc; browser re-check of check 3 on minimize)
- 2026-11-30 follow-up 1 A1: SeedDropdown focus effect runs on [seedOpen] only; repro "SCOTT-1055 A1: an open Seed field takes focus once…" seen failing (2 !== 1 focuses) before, passes after; checks 4 pass (yarn test 53 pass, tsc clean); browser on :3055: Maurer's Seed open and focused, a click on 2023's taskbar button → 2023 active and stays; Seed focused again, a click on Welcome behind → Welcome active and stays, focus BODY

## Decisions

- Normal: how to remove the collision. Rename the site's classes to `ev3-icon*` rather than patch or scope the vendored bundle, which another task re-vendors. Reverse: rename back.
- Normal: the active-window source. Derive it from order plus open and minimized state, instead of reordering on close and minimize. `Footer`'s minimize already moves its window to the front of the order, so both paths agree. Reverse: restore `orderList[orderList.length - 1]`.
- Normal: iframes in an inactive window stay non-interactive, so the first click on one only activates the window. A cross-origin iframe can't take a forwarded click. Reverse: drop the `ev3-window-inactive iframe` rule.
- Normal: a minimized window's container gets `pointer-events-none`. Found in the browser after step 3: a minimized window only fades out (`opacity:0`, since the `flex` class outranks the `hidden` attribute), and once inactive content took clicks, its invisible selector caught a desktop double-click and opened CEASEFIRE. Reverse: drop `pointer-events-none` from the `isMin` branch in `Window.tsx`.
- Elevated: review F1 and F3 needed two ways a window becomes active that this plan didn't settle: Tab could move focus into a background window, and Sk3tch's capture pointerdown `preventDefault` suppressed the bubbling `mousedown` that activated it. Options: activate on focus via `onFocusCapture`, or make background focusables unreachable (`inert` on every inactive window would block the required click-through); for Sk3tch, add a capture handler beside `onMouseDown` or replace it. Chose `onFocusCapture` activation, as Win95 activates a window on focus, plus `inert` only while minimized, and replaced `onMouseDown` with `onPointerDownCapture` so one activation handler runs before anything in the tree can cancel it. Reverse: revert af77b18 (focus activation, inert) and aef21a1 (restores `onMouseDown={changeOrder}`).
- Normal: leave the redundant `&& !isMin` in `Sk3tch.tsx:39` and `usePieceFocus.tsx:13` as is. It's harmless under the new derivation. Reverse: n/a.

## Parked asks

## Follow-up 1

Base: 5b9c91a
- A1: SeedDropdown focuses its field once when it opens (`useEffect` deps `[seedOpen]`), not after every render, so a click on another window while Seed is open isn't undone. Repro test in `components/windows/windows.test.tsx`.

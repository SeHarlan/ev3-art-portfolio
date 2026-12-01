# Plan: SCOTT-1065 Size windows to their media's aspect ratio

Tier: Standard (visual diff)
Branch: goodaf/SCOTT-1065-media-aspect-windows · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1065-media-aspect-windows
Tags: visual: every window size change (hooks/useDragResize.tsx, components/Window.tsx, the windows' size data)

## Approach

Windows take an optional aspect spec in place of a fixed `initSize`: the media ratio plus the chrome, in px, the window adds around the media. `useDragResize` turns it into the largest window at that ratio that fits `#window-container`. It also moves the opening position up or left just enough to keep the window on the desktop. When the spec's ratio changes, the same fit runs again. That's how R3MIX and on being human refit when a piece with another ratio opens. Windows without a spec (Maurer, DUET, ITB, "Progress", Home, Settings, Folder, Find) keep `initSize` and today's behavior. Phones (`isMdScreen`) keep opening maximized.

Measured chrome, which the executor confirms in the browser:
- **Normal inset window:** content box = (w − 12) × (h − 76), so w = 12 + cw and h = 76 + ch. On the first render `Window.tsx` uses its 78px estimate, and the refs fix it after mount. Measure the settled box.
- **on being human:** each piece page keeps a 44px action bar under the art (`--action-bar-height` in `public/obh/*.html`), so its vertical chrome is 76 + 44.
- **Sk3tch** (`bare`, host = (w − 8) × (h − 30)): its workspace is the host minus 78 × 106 in the regular layout, so window chrome is 86 × 136.
  - Sk3tch switches to its compact layout when the host is under about 545 × 456 (`ms()`, `ds` and `ps` in `public/sk3tch/app.js:4817-4819`).
  - Compact vertical chrome is 146 instead of 136. When the regular fit lands below the threshold, refit with 146.
  - The canvas is contain-fit to 4:3 in the workspace (`.p95-workspace>canvas` in host mode).

Ratios, measured from the source files (spec discussion, 2026-11-30):
- **CEASEFIRE:** 0.625 (2400×3840)
- **FLOWER:** 1024/1406
- **ISAAC:** 16/9
- **TUNEOUT:** 16/9 (all six videos)
- **SEASONS:** 1650/1350 (all four images)
- **SINGLEPATH and TERRA:** 1:1 (every item)
- **some days:** 562/842
- **remember.exe:** 4:3. The engine draws its own ×0.9 margin, which stays.
- **3xGP:** 2:3 (all three pieces)
- **Noise:** 16:9. The "b" banner mode isn't the default.
- **Techtonic:** 4:3
- **Sk3tch:** 4:3 canvas
- **R3MIX, per piece:**
  - dithered sky: 2/3
  - DEGEN DOLLAR: 4000/1789
  - Seeing Beyond: 2997/5338
  - 7 years: 1800/2100
  - Frame35: 1185/1080
  - In Bloom: 1
  - The Monitor: 1. Unmeasured; its thumb is 1:1.
  - Selector default: 1, the most common ratio.
- **on being human:** a, b, d and e are 9/16; c is 16/9. The selector default is 9/16.

## Files

- `hooks/useDragResize.tsx`: aspect fit and refit on ratio change. Shrink width and height together to fit the desktop. Stop the clamp mutating the caller's size object.
- `components/Window.tsx`: pass the new optional `aspect` prop through to the hook.
- `data/zeums.ts`, `components/MediaWindow.tsx`, `components/windows/Remember.tsx`, `components/windows/SomeDays.tsx`: per-window ratio (optional, so PROGRESS keeps its `size`).
- `components/WorkSelector.tsx` (`Work` type), `data/pieces.ts`: optional per-piece `ratio` for R3MIX, GP and OBH.
- `components/windows/{R3MIX,OnBeingHuman,STEV3,Noise,Techtonic,Sk3tch}.tsx`: pass the aspect spec. R3MIX and OBH pass the open piece's ratio, falling back to their default.
- `components/windows/windows.test.tsx`: unit tests for the pure fit function.

## Steps

1. Add a pure fit function: given ratio, chrome, desktop size and opening position, it returns `{size, position}`. Cover it with unit tests: landscape, portrait, a desktop smaller than the ideal, and position pulled back on-screen. Files: `hooks/useDragResize.tsx` (or a small module it imports, if the test build can't import the hook file), `components/windows/windows.test.tsx`. Checks: 1
2. Wire `aspect` through `Window` and `useDragResize`: fit on mount, then refit whenever `aspect.ratio` changes while not maximized. Copy the size object instead of mutating it in the clamp. Manual drag-resize clamping stays as it is. Files: `components/Window.tsx`, `hooks/useDragResize.tsx`. Checks: —
3. Set the ratio for each single-ratio window: the zeums galleries, some days, remember.exe, 3xGP, Noise, Techtonic, and Sk3tch with its bare chrome and the compact fallback. Files: as listed. Checks: 2, 4
4. R3MIX and OBH: per-piece ratios in the data, and the open piece's ratio (default ratio on the selector) passed as the aspect. Files: `data/pieces.ts`, `components/WorkSelector.tsx`, `components/windows/R3MIX.tsx`, `components/windows/OnBeingHuman.tsx`. Checks: 3
5. Browser pass over every window at a desktop viewport (e.g. 1440×900) and a small one (e.g. 1024×640). Files: —. Checks: 2, 3, 4

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Fit keeps the ratio and fits the desktop | `yarn test` | The new fit tests pass: content box ratio equals the input ratio within 1px, and the window lies inside the desktop rect | new tests in `components/windows/windows.test.tsx`: the math is the core of the change and is cheap to pin |
| 2 | Each media window opens with its media flush, as large as fits | browser check: `http://localhost:<port>`, open each media window in turn. With `javascript_tool`, compare the media element's rendered rect (`video`/`img`/`canvas`/`iframe` art) with its content box | Bars are ≤ 2px on one axis, apart from margins the piece draws itself (remember.exe's ×0.9, Noise's own scaling). The window fills the desktop on its limiting axis. At 1024×640 the ratio still holds | browser check |
| 3 | R3MIX and OBH refit per piece | browser check: in R3MIX open DEGEN DOLLAR, then Seeing Beyond. In on being human open a, then c | The window reshapes to each piece's ratio, and the art is flush as in check 2 | browser check |
| 4 | Techtonic 4:3; Sk3tch canvas flush | browser check: open Techtonic and measure its content box. Open Sk3tch and compare `.p95-workspace>canvas`'s rect with `.p95-workspace`'s | Techtonic's content is 4:3 within 1px. Sk3tch's canvas equals its workspace within 1px on both axes, with no gray | browser check |

## Hard rules

- Full check: `yarn test`, then `npx tsc --noEmit -p tsconfig.json`. Lint: none in this repo (there's no ESLint config, and `next lint` prompts to create one).
- New unit tests go in an existing compiled test file. The `test` script lists each test file by hand, so a new file also needs adding to `package.json`.
- Never edit `public/sk3tch/app.js` or the vendored pieces under `public/`. Size around them.

## Progress

- 2026-11-30 plan written
- 2026-11-30 step 1: `fitAspect` in `hooks/useDragResize.tsx` with a unit test in `windows.test.tsx`; checks 1 pass
- 2026-11-30 step 2: `aspect` prop on `Window`, fit in a layout effect on mount and on ratio change (skipped while maximized), resize clamp copies its input; `yarn test` and tsc pass (no checks for this step)
- 2026-11-30 step 3: ratios for the zeums windows (PROGRESS keeps `size`), some days, remember.exe, 3xGP, Noise, Techtonic; Sk3tch with 86×136 chrome and the 86×146 compact refit below 553×486; checks 2, 4 pass. Browser at 1440×900 and 1024×640: inset chrome measured 12×76; bars ≤ 0.6px everywhere except ISAAC's display copy (2160×1216, encoder-rounded, ≤ 1.3px; Full Res is 3840×2160) and 3xGP (the sketch floors its canvas to even px, ≤ 2px, `STEV3-n1.jsx:132`). Techtonic content 1051×788 / 704×528. Sk3tch canvas = workspace within 0.3px at 971×728, 624×468, and in the compact layout at 800×520 (451×338)
- 2026-11-30 step 4: per-piece `ratio` on `Work` for R3MIX and OBH; each window passes the open piece's ratio, else its default (1 / 9:16) on the selector and About; check 3 passes. R3MIX at 1440×900: selector 800×864 → DEGEN DOLLAR 1438×714 → Seeing Beyond 454×863, canvas within 2px (the RMX sketches floor to even px, like 3xGP). OBH: a 430×863 → c 1335×864; art 418×743 and 1322.7×744 above the 44px bar, ≤ 0.3px off
- 2026-11-30 step 5: browser pass at 1440×900 over every piece of R3MIX (7), 3xGP (3), OBH (5), Tune Out (6), s34s0ns (4), A Single Path and T3RRA (first 8 each), plus the single windows from step 3; and at 1024×640 over every R3MIX and OBH piece and the step 3 windows. Media bars ≤ 0.6px (ISAAC display copy 1.3px); p5 sketches ≤ 2px from their own even-px flooring; OBH art ≤ 0.4px. Maurer, DUET, ITB, "Progress", Find, My Computer and Welcome keep their fixed sizes; checks 2, 3, 4 pass
- 2026-11-30 simplify: 1 edit (`Window` owns its frame size, bare 8×30 / inset 12×76; windows pass only the ratio plus what the piece keeps around its media: OBH 0×44, Sk3tch 78×106, compact 78×116 below a 545×456 host); all checks pass: `yarn test` and tsc exit 0, browser rerun at 1440×900 (CEASEFIRE, Noise, Techtonic, 3xGP, R3MIX DEGEN→Seeing Beyond, OBH a→c, Sk3tch) and Sk3tch compact at 800×520 match the step 3–5 numbers

## Decisions

- Normal: refit trigger: R3MIX and OBH refit only when the ratio changes, so reopening a same-ratio piece keeps a size the user set by hand. Reverse: refit on every piece open.
- Normal: chrome as px constants per window kind (inset 12×76, OBH 12×120, Sk3tch 86×136/146), not measured live, because the chrome is fixed-size. Reverse: measure the content box after mount and correct.
- Normal (simplify): the frame part of the chrome lives in `Window` (bare 8×30, inset 12×76), and a window's `aspect` gives only the ratio plus the px its piece keeps around the media (`around`). Reverse: pass the whole chrome from each window, as before simplify.
- Normal: `ZeumsWindow` gains an optional `ratio` and keeps `size` as the fallback, since PROGRESS has no intrinsic ratio. Reverse: drop `ratio` and set sizes by hand.
- Normal: the opening position moves only up or left, and only as far as needed for the fitted window to stay on the desktop. Reverse: center the fitted window.
- Normal: fit rounding: whole px on the media's short side, the long side rounded to it, so contain-fit bars stay ≤ 0.5px; a width-limited wide window can end up to ratio+0.5 px short of the desktop edge. Reverse: floor both axes (bars up to ~ratio px on wide media).

## Parked asks

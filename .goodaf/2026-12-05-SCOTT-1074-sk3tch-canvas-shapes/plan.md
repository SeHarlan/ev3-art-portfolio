# Plan: SCOTT-1074 Sk3tch window: canvas shape modes (Full Screen, 4:3, 3:4, 16:9, 9:16)

Tier: Standard · visual (two repos: sk3tch branch with About carried over and the host-frame Full Screen fix, then the rebuilt bundle vendored into the portfolio)
Branch: goodaf/SCOTT-1074-sk3tch-canvas-shapes · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1074-sk3tch-canvas-shapes
Tags: visual: all of the portfolio diff (`components/windows/Sk3tch.tsx`, `components/Window.tsx`, `hooks/useDragResize.tsx`, `public/sk3tch/app.js`); the sk3tch diff has logic (host-frame art area, new host option) with its own tests

## Approach

Two repos, sk3tch first.

**sk3tch** (`/Users/scottharlan/Scottys art/sk3tch`, main at `f875efad`, which has all of SCOTT-1069): a new branch `goodaf/SCOTT-1074-sk3tch-canvas-shapes` off sk3tch `main`, in a worktree at `/Users/scottharlan/Scottys art/sk3tch/.claude/worktrees/SCOTT-1074-sk3tch-canvas-shapes` (same `git worktree add` pattern; `bun install --frozen-lockfile` there, lockfile equal to main). On it:
- Carry over SCOTT-1056's three About commits from `goodaf/SCOTT-1056-sk3tch-about` (`1695d5c3`, `a1bcafd2`, `0c5f9718`). The branch as a whole no longer merges into main cleanly; cherry-pick them and resolve so `mount.ts` keeps both the `shape` dialog and the `about` dialog/command (and `SPEC_COMMAND_IDS` gains `about` again).
- Host-frame Full Screen sizing: `shapeBase` in `mount.ts` sizes a Full Screen shape from `fullArtArea(root)` in `ui/paint/fit.ts`, which subtracts the standalone window's chrome (86×136, compact 146). In the host frame the art area is the root minus 78×106 (the host drops the 8 px border and 22 px title bar, as `fitLayout`'s host branch already does). `fullArtArea` takes the frame and `shapeBase` passes it.
- A host option so the portfolio can size a Full Screen shape for the maximized window before it is maximized: e.g. `shapeRoot?(): { width, height }` on `PaintUiOptions`, the root size a Full Screen shape is sized for, defaulting to the root's current size. Used both at mount and on a pick. (Name is the executor's.)
- Full check, `bun run vendor:bake`, `node scripts/check-vendor-bake-drift.mjs`, commit. Build `bun run --cwd packages/sketch-engine build`.

**portfolio:** copy `packages/sketch-engine/dist/app.js` over `public/sk3tch/app.js`, keeping the one header line updated to name the sk3tch branch short SHA (pattern in the existing header). `Sk3tch.tsx` passes `shape` (stored, else `fullNative`), `onShapeChange` (store it, then drive the window), and `shapeRoot` (the maximized host box: `#window-container` minus the bare frame, 8×30). The window follows the shape: Full Screen modes → maximized; fixed modes → not maximized, aspect ratio = the shape's ratio, refit through the existing `aspect.ratio` layout effect in `useDragResize`. Maximize today is a ref toggled only by the title-bar button (`handleMaximize`, `setMax`/`setRegular`); `Window` needs a way for the Sk3tch window to set it (e.g. a `maximized` prop the hook follows), without changing other windows.

## Watch for

- `Sk3tch.tsx` boot: with a Full Screen shape stored (or nothing stored), the window must be maximized before `mountPaintUi` runs, or `shapeRoot` must already give the maximized box; the app loads async, so a maximized first render is enough.
- `SK3TCH_ASPECT.compact.below` is 4:3-only (545×456). sk3tch's host compact rule depends on the art's aspect (`fitLayout`/`artMin` in `fit.ts`: art min h = max(350, 372 × h/w), w = h × w/h; host compact below art min + 78×106). Compute `below` per ratio so a 9:16 or 16:9 window refits with the right chrome; 4:3 must still give 545×456.
- `useDragResize`'s aspect effect fits only on `aspect.ratio` change and skips position while maximized; switching Full Screen → 4:3 when the last fixed ratio was also 4:3 won't refit by itself. Check un-maximizing lands on a fitted size.
- Phones (`isMdScreen`) keep every window maximized; fixed shapes there letterbox inside it (host CSS already letterboxes).
- `about` in `PaintUiOptions` must survive the cherry-pick; the portfolio still passes it.
- The portfolio's local `Sk3tchApp`/`PaintUiHandle` interfaces only add what `Sk3tch.tsx` uses (`shape`, `onShapeChange`, `shapeRoot`, and `getSimSize` only if needed).

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Host-frame Full Screen area and the sizing option | in the sk3tch worktree: `bun test packages/sketch-engine/src/engine/ui/paint/fit` and the mount test covering the new option | `fullArtArea` with the host frame = root − 78×106 (regular), compact per `fitLayout`'s host rule; the window frame's results unchanged; with the option, a Full Screen shape's base comes from the given size | new tests in sk3tch: the host numbers are the fix and cheap to pin |
| 2 | Fixed shapes reshape the window, canvas flush, no stretch | browser check: dev server, 1440×900 viewport, open Sk3tch, draw a stroke, pick 3:4, 16:9, 9:16, then 4:3 (confirm each); measure the window content box, `.p95-workspace` and `.p95-workspace > canvas` rects; repeat at 1024×640 with 9:16 | window not maximized, content box ratio fits the shape; canvas rect = workspace within 2 px on both axes; canvas CSS aspect = `canvas.width / canvas.height` within 1% (strokes map under the pointer); Edit lists six shapes with the current one checked | browser check |
| 3 | Full Screen maximizes and fills; Native default; remembered | browser check: cleared localStorage, 1440×900, open Sk3tch; then pick Full Screen (Scaled); then pick 16:9 and reload, reopen Sk3tch | first open: Full Screen (Native) checked, window rect = `#window-container`, canvas = workspace within 2 px, canvas pixel size = workspace × devicePixelRatio × canvasScale (even-floored, capped) within 2 px per side; Scaled: still maximized and flush; after reload: 16:9 checked and window at 16:9 | browser check |
| 4 | About still works | browser check: open Sk3tch, click About in the menu bar | About after Help; dialog shows the description, "View the full standalone app here.", link `https://sk3tch.ev3.art`, `target="_blank"` | browser check |
| 5 | Must stay the same: About, theme sync, key gating, minimize start/stop, compact at 4:3 | browser check against main and the branch: switch the portfolio palette; focus another window and press a Sk3tch tool key; minimize and count rAF; at 4:3 resize the window under 545×456 | same results on both: Sk3tch palette follows the theme, keys ignored when inactive, rAF 0 while minimized, `data-p95-layout="compact"` below the threshold with the canvas flush | browser check |

## Hard rules

- Full check (portfolio, worktree root): `yarn test`, `npx tsc --noEmit`, `yarn build`; lint: none in this repo: no ESLint config, `next lint` starts interactive setup.
- Full check (sk3tch worktree): `bun test ./src ./packages ./scripts`, `bunx tsc -b`, `cd server && bun test`; lint: `bun run lint`. Plus `bun run vendor:bake` then `node scripts/check-vendor-bake-drift.mjs` after touching `packages/sketch-engine`.
- Never hand-edit `public/sk3tch/app.js` beyond its header line; its body is `cmp`-identical to the sk3tch dist file.
- Nothing lands on either repo's `main` before the user's check. At wrap the sk3tch branch is merged into sk3tch `main` too (the spec says so); don't push either repo.
- Saved pieces, kiosk and the standalone page in sk3tch keep their behavior: the new option is unset there, and the window frame's `fullArtArea` results don't change.

## Progress

- 2026-12-05 plan written
- 2026-12-05 sk3tch branch `goodaf/SCOTT-1074-sk3tch-canvas-shapes`: About picked over (`6bbc7fd9`, `1b0bf2ef`, `c217d0f8`), host-frame `fullArtArea` + `shapeRoot` option with tests (`04f79a1b`); sk3tch full check, `vendor:bake` and drift guard pass; checks 1
- 2026-12-05 portfolio: `public/sk3tch/app.js` vendored from `04f79a1b` (body `cmp`-identical); `Sk3tch.tsx` passes shape/onShapeChange/shapeRoot, stores the shape, window follows it through a new `maximized` prop on `Window`/`useDragResize`, compact `below` per ratio; checks —
- 2026-12-05 browser checks on :3074 (dpr 2): 1440×900 first open Full Screen (Native) maximized, canvas = workspace 1354×728, 2708×1456 px; Scaled flush; 3:4, 16:9, 9:16, 4:3 each confirmed, window unmaximized at the ratio, canvas = workspace within 0.5 px, CSS aspect = px aspect; pointer→sim within 1 px; Full Screen → 16:9 restores fitted; reload reopens 16:9; 1024×640 9:16 compact and flush; About after Help with text and `here` → https://sk3tch.ev3.art, `_blank`; theme sync, key gating, rAF 0 minimized, 4:3 compact flush at 518×446 — same on main (:3075); checks 2, 3, 4, 5
- 2026-12-05 simplify: 6 edits (sk3tch `d3f0ef33`: one `chrome()` rule for `fitLayout`/`fullArtArea`, orphan test comment; portfolio `fd491b6`: `maximizedBareContent()` in Window with `BARE_FRAME` private again, `SHAPES` + `isShape` guard, re-vendored bundle; a `!isMax.current` guard on `setMax` broke the first open's maximize, since a false guard fell into the restore branch, and was reverted after a browser re-check); checks 1–3 re-run on the result pass
- 2026-12-05 full check: portfolio `yarn test` → 0, `npx tsc --noEmit` → 0, `yarn build` → 0; sk3tch `bun test ./src ./packages ./scripts` → 0 (1507 pass), `bunx tsc -b` → 0, `cd server && bun test` → 0 (476 pass), `bun run lint` → 0 (3 warnings, 0 errors), `node scripts/check-vendor-bake-drift.mjs` → 0

## Decisions

- Normal: stored key `sk3tch-canvas-shape` in the portfolio's localStorage, read with try/catch; an unknown value falls back to `fullNative`. Reverse: rename the key.
- Normal: the portfolio sizes Full Screen shapes for the maximized window through a new sk3tch host option rather than maximizing and re-applying afterwards, so the canvas clears once. Reverse: drop the option and add a re-apply on the handle.
- Normal: fixed shapes on phones (`isMdScreen`) stay maximized and letterbox. Reverse: un-maximize there too.
- Normal: un-maximizing by hand in a Full Screen mode keeps the shape and letterboxes, as resizing does in sk3tch. Reverse: switch the shape on un-maximize.
- Normal: the About cherry-picks keep both dialogs: `DialogId` has `shape` and `about`, and `dialogs` stays a full `Record` (About always built, as SCOTT-1056's second commit does). The vendored sketch bundle's conflicts took HEAD during the picks and were re-baked once at the end. Reverse: redo the picks.
- Normal: the host option is `shapeRoot(): { width, height }`, and `fullArtArea(width, height, frame = 'window')` takes the frame as a third argument. Reverse: rename.
- Normal: in a Full Screen shape the window's aspect keeps the last fixed ratio (4:3 when none was picked), the size it restores to by hand. Reverse: keep a per-shape restore size.
- Elevated: review F1 — a shape pick within the same group (Full Screen → Full Screen, fixed → fixed) after the title bar's Maximize/Restore didn't move the window, since the `maximized` boolean didn't change. Options: also depend on `aspect.ratio` (fails Full Screen → Full Screen, which keeps the last ratio); depend on the `aspect` object's identity (any re-render, such as a title change, would undo a manual maximize); a separate pick-counter prop; a new `{ on: boolean }` object per pick on the existing prop. Chose the per-pick `{ on }` object on `Window`/`useDragResize`'s `maximized`, the smallest change tying the effect to the pick; only Sk3tch passes it. Reverse: go back to `maximized?: boolean` with `maximized={isFull(shape)}` and restore `setShape` (32f2c2e).

## Parked asks

# Plan: SCOTT-1057 Random opens a specific piece, not a selector

Tier: Standard
Branch: goodaf/SCOTT-1057-random-opens-piece · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1057-random-opens-piece

## Approach

Random gets a piece-level picker and the open call learns to carry a piece. `randomArtKey` (`data/groups.ts`) becomes a pick of `{ windowKey, pieceId? }`: the window as today (uniform over `ART_KEYS`, never `exclude`), then, for a multi-piece window, a uniform piece from its list. `handleOpen` (`context/WindowsProvider.tsx`) takes an optional piece id and stores a piece request `{ windowKey, pieceId, nonce }` in context; a plain `handleOpen` (no piece) clears it, so a later icon, folder or Find-list open shows the selector. Each of the five multi-piece components (R3MIX, STEV3, OnBeingHuman, Remember, MediaWindow) reads the request for its own window key through one small shared hook: on mount it seeds its initial state from the request (active id plus the piece view, and Remember's seed) so the selector never renders first, and while mounted it opens the requested piece whenever a new nonce for its key arrives (the already-open case). Each window reuses its own `openWork(id)`.

## Files

- `data/pieces.ts` (new): R3MIX's and 3xGP's work lists moved out of their components, plus a map from window name to piece ids for the eight multi-piece windows (R3MIX, 3xGP, OBH from `components/windows/obh.tsx` `works`, REMEMBER and the ZEUMS galleries with more than one item).
- `data/groups.ts`: `randomArtKey` replaced by a piece-level pick.
- `context/WindowsProvider.tsx`: `handleOpen(windowKey, pieceId?)`, the piece request in context, the shared hook.
- `components/windows/Home.tsx`, `components/windows/Find.tsx`: call the new pick and pass its piece.
- `components/windows/R3MIX.tsx`, `STEV3.tsx`, `OnBeingHuman.tsx`, `Remember.tsx`, `components/MediaWindow.tsx`: initial state and request handling via the hook; R3MIX and STEV3 import their lists from `data/pieces.ts`.
- `components/groups.test.tsx`, `components/windows/windows.test.tsx`: tests below.

## Steps

1. Add `data/pieces.ts` and the piece-level pick in `data/groups.ts`; remove `randomArtKey`. Files: `data/pieces.ts`, `data/groups.ts`, `components/windows/R3MIX.tsx`, `components/windows/STEV3.tsx`. Checks: 1
2. Extend `handleOpen` with the optional piece and the request, add the hook. Files: `context/WindowsProvider.tsx`. Checks: —
3. Wire the five multi-piece windows to the hook, and Home and Find to the new pick. Files: the five window components, `Home.tsx`, `Find.tsx`. Checks: 2, 3, 4, 5

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Random picks a piece of the picked work; Find never repeats only the last window | `yarn test` | the new pick tests pass: every multi-piece window gets a piece id from its own list, single-piece windows get none, `exclude` is never returned, and over many picks with one `exclude` every other window still comes up | new tests in `components/groups.test.tsx`: the picker is pure logic the browser check can't cover across all windows |
| 2 | Random opens a piece, never a selector, for each multi-piece window | `yarn test` | for each of the eight windows, rendering it inside a `WindowsContext.Provider` whose piece request names one of its pieces shows no WorkSelector well and shows the piece's content (title, iframe or media) | new test in `components/windows/windows.test.tsx`: SSR render covers all eight without a browser |
| 3 | Already-open window switches to the picked piece and comes to front | browser check: `http://localhost:<port>`, open R3MIX from its icon (selector shows), then click Welcome's "click here" until R3MIX is picked, or call `handleOpen` with a piece from devtools if that's slow; repeat with R3MIX on another piece | R3MIX comes to the front showing the picked piece each time | browser check |
| 4 | Welcome's link and Find's Randomize open pieces end to end | browser check: click "click here" and Find's Randomize ~10 times each | every click shows a piece in the top window, never a selector | browser check |
| 5 | Icon, folder and Find-list opens still show the selector | `yarn test` (existing "a selector window draws one inset…" and B4 tests) plus browser check: after a random open of R3MIX, close it and reopen from its desktop icon | selector shows | existing tests in `components/windows/windows.test.tsx` + browser check |

## Hard rules

- Full check: `yarn test` and `npx tsc --noEmit -p tsconfig.json`; lint: none in this repo: `next lint` prompts to set up ESLint.
- `data/` files must not import a component that pulls in `next/dynamic` or p5 (R3MIX.tsx, STEV3.tsx): `yarn test` compiles and runs `data/groups.ts` under plain node.

## Progress

- 2026-11-30 plan written
- 2026-11-30 step 1: `data/pieces.ts` (R3MIX, 3xGP lists moved; PIECES for the eight windows), `randomArtPick` replaces `randomArtKey`; Home and Find open `pick.windowKey` until step 3; checks 1 pass
- 2026-11-30 step 2: `handleOpen(windowKey, pieceId?)`, `pieceRequest` in context (cleared by a plain open; nonce from a ref so it never repeats), `usePieceRequest` hook; checks — (yarn test, tsc pass)
- 2026-11-30 step 3: R3MIX, STEV3, OnBeingHuman, Remember, MediaWindow seed initial state from the request and open a newer one; Home and Find pass the pick's piece; new SSR test for all eight windows; checks 2, 3, 4, 5 pass (browser on :3157: Welcome link 40 clicks and Find Randomize 50 clicks, no selector on top, no back-to-back repeat from Find; forced R3MIX picks came to front on "The Monitor" from another piece and "Seeing Beyond this Moment" from its selector; Find-list and 2024-folder opens show the selector)
- 2026-11-30 simplify: 6 edits (request told apart by object identity, nonce dropped; `PieceRequest` unexported; OBH list moved to `data/pieces.ts`, re-exported from obh.tsx; shared `isGallery` in `data/zeums.ts`; Home passes `randomArtPick` directly; Remember's initial seed lazy). Skipped: hook running openWork itself (initial state is what keeps the selector from ever rendering, and the SSR check relies on it); test-only reuse nits. All checks pass (yarn test, tsc, browser checks 3–5 re-run on :3157)

## Decisions

- Normal: piece lists for R3MIX and 3xGP: moved to `data/pieces.ts` rather than imported from their components, since those import p5 via `next/dynamic` and the picker runs in node tests. Reverse: move the arrays back and keep a duplicated id list.
- Normal (simplify: nonce dropped, each request is a new object and identity tells them apart): how a window learns its piece: a request `{ windowKey, pieceId, nonce }` in WindowsContext, cleared by a plain `handleOpen`, read once on mount for initial state and on each new nonce while open. Reverse: drop the request and the optional argument.
- Normal: pick shape: `{ windowKey: string; pieceId?: string }`, `pieceId` only for multi-piece windows. Reverse: return the window key alone as before.
- Normal: Home's "click here" excludes nothing (as today); Find excludes its last pick's window only (as today). Reverse: n/a, unchanged behavior.

- Normal: step 1 points Home and Find at `randomArtPick().windowKey` so the branch typechecks between steps; step 3 passes the piece. Reverse: n/a, superseded in step 3.
- Normal: hook shape: `usePieceRequest(windowKey)` returns `{ initialPiece, request }` and each window runs its own one-line effect calling its `openWork` on a new `request`, since a window's state needs `initialPiece` before its `openWork` exists. Reverse: pass `openWork` into the hook through a ref.

## Parked asks

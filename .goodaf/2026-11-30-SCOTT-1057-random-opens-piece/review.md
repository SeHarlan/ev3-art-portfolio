# Review: SCOTT-1057 Random opens a specific piece, not a selector

Tier: Standard
Reviewed: 2026-11-30 · main at 1e41c3a · reviewed 9996dac · final 9996dac
Panel: general, Codex
Oracle check: no oracles
Rounds: 0 (no admitted findings)
Counts: 0 fixed, 0 asks, 2 tracked, 1 dropped

## Acceptance checks

- 1 Random picks a piece of the picked work; Find never repeats only the last window: pass — `yarn test` → exit 0; groups.test 10/10 pass, including the three SCOTT-1057 pick tests
- 2 Random opens a piece, never a selector, for each multi-piece window: pass — `yarn test` → exit 0; windows.test 25/25 pass, including "SCOTT-1057: a window opened with a piece shows that piece, never its selector, for each multi-piece window"
- 3 Already-open window switches to the picked piece and comes to front: pass — browser check on http://localhost:3157 → R3MIX opened from the 2024 folder (selector), then 6 random R3MIX picks via Welcome's "click here", 4 with R3MIX on its selector and 2 on another piece: each time R3MIX came to the front on a piece (read back via Select Piece: Frame #35, DEGEN DOLLAR, In Bloom), never the selector
- 4 Welcome's link and Find's Randomize open pieces end to end: pass — browser check → 30 + 6 rounds of "click here" and 30 Randomize clicks: 0 selectors on top; Randomize 0 back-to-back window repeats
- 5 Icon, folder and Find-list opens still show the selector: pass — `yarn test` (selector-inset and B4 tests pass) plus browser check → R3MIX from the 2024 folder shows its selector; R3MIX random-opened, closed, reopened from Find's list shows its selector
- Full check: `yarn test` → exit 0, 57 tests, 0 fail; `npx tsc --noEmit -p tsconfig.json` → exit 0; lint: none in this repo (`next lint` prompts to set up ESLint)

## Asks

none

## Tracked follow-ups

- T1. [test coverage of the picked piece in p5 windows] The SSR test for R3MIX and 3xGP checks only that the sketch layer shows, not which piece; assert the active piece id too. From F1.
  Answer: —
- T2. [random pick test coverage] The pick test checks each piece belongs to its window's list but not that different pieces come up; collect piece ids per window and assert each appears. From F2.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1057-random-opens-piece · dev server: http://localhost:3157
- Click Welcome's "click here" quickly several times in a row while R3MIX or 3xGP comes up → in dev a Next.js overlay may show "Cannot read properties of null (reading 'clientWidth')" from a p5 sketch's setup. Not from this change: a sketch unmounted before its image loads crashes on main too; the linked p5-sketch-crashes-if-unmounted session covers it. Random switching just makes it easier to hit.

## Findings

- F1. [tracked T1] components/windows/windows.test.tsx:357 For R3MIX and 3xGP the test checks only the `opacity-100` sketch layer, so a regression leaving the active piece unset would still pass. Found by: general, Codex. Verifier: track — the gap is real but the code is correct today (R3MIX.tsx:40-42, STEV3.tsx:28-30 seed both view and piece), and the test still fails on a selector regression.
- F2. [tracked T2] components/groups.test.tsx:83-92 The pick test would still pass if `randomArtPick` always returned the first piece. Found by: general. Verifier: track — `randomOf(pieces)` at data/groups.ts:62 meets the "at random" requirement; no done-when line asks for variety, so this is a missing test for working code.
- F3. [dropped] context/WindowsProvider.tsx:115 A plain open of an already-open multi-piece window keeps showing its piece rather than switching to the selector. Found by: Codex. Verifier: drop — matches main: `handleOpen` never touched a window's view, so an open R3MIX reopened from its icon, folder or Find's list kept its piece before this change too; a fresh mount still shows the selector, and Select Piece still reaches it.

## Bug notes

none

## Follow-ups

none

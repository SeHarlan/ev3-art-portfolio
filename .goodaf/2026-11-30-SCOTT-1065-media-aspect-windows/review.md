# Review: SCOTT-1065 Size windows to their media's aspect ratio

Tier: Standard (visual diff)
Reviewed: 2026-11-30 · main at 5b1528e · reviewed 76f9342 · final 4eeabea
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 1 (no admitted finding left after round 1; the re-review's one new finding was tracked)
Counts: 1 fixed, 0 asks, 1 tracked, 0 dropped

## Acceptance checks

- 1 Fit keeps the ratio and fits the desktop: pass — `yarn test` → exit 0; "SCOTT-1065: fitAspect gives the largest window at the media's ratio that fits the desktop, pulled back on-screen" passes, and after the fix "SCOTT-1065 F1: a piece of another ratio opened while maximized is fitted when the window is restored" passes too
- 2 Each media window opens with its media flush, as large as fits: pass — browser check at 1440×900 (desktop 1440×864): CEASEFIRE, A Flower Blooms in Autumn, some days, Tune Out, s34s0ns, A Single Path, Noise, Techtonic bars ≤ 0.6px, each window filling the desktop on its limiting axis; Exaltation of Isaac 1.3px (encoder-rounded 2160×1216 display copy); 3xGP canvas ≤ 2px (the sketch floors to even px); remember.exe draws its own ×0.9 margin. At 1024×640 (desktop 1024×604): CEASEFIRE, Flower, Isaac, some days, Noise, Techtonic bars ≤ 1.1px
- 3 R3MIX and OBH refit per piece: pass — browser check at 1440×900: R3MIX selector 800×864 → DEGEN DOLLAR 1438×714 (canvas 1426×636 in 1426×638) → Seeing Beyond 454×863 (canvas 440×786 in 442×787); OBH a 430×863 → c 1335×864, art flush above the 44px bar (≤ 0.3px). OBH c at 1024×640: 872×604, art ≤ 0.3px
- 4 Techtonic 4:3; Sk3tch canvas flush: pass — browser check: Techtonic content 1051×788 (1.3338) at 1440×900, 704×528 at 1024×640; Sk3tch `.p95-workspace>canvas` 970.66×728 in a 971×728 workspace at 1440×900, 624×468 in 624×468 at 1024×640
- Full check: pass — `yarn test` → exit 0, all test files pass; `npx tsc --noEmit -p tsconfig.json` → exit 0

## Asks

none

## Tracked follow-ups

- T1. [test coverage] The F1 regression test checks only `size` and `isMax`, not `position`, so dropping the `!isMax.current` guard on `setPosition` (hooks/useDragResize.tsx:102) would go uncaught: a maximized window would be drawn shifted off the desktop. Assert `position` stays {0,0} while maximized and equals the fitted position on restore. From F2.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1065-media-aspect-windows · dev server: http://localhost:3065
- Open on being human, open A, maximize, Select Piece, open C, then restore (Maximize again) → the window comes back landscape (16:9 art above the action bar), not in A's portrait shape. Same in R3MIX: maximize on the selector, open DEGEN DOLLAR, restore → a wide window.

## Findings

- F1. [fixed 4eeabea] hooks/useDragResize.tsx:98 The fit effect skipped while maximized and restore put back only the position, so a piece of another ratio opened while maximized came back in the previous piece's shape. Found by: general. Verifier: admit — reachable on desktop through Maximize; breaks the done-when line on refitting per piece.
- F2. [tracked T1] components/windows/windows.test.tsx:551-558 The F1 regression test never reads `position`, so it can't catch removal of the guard that keeps a maximized window at (0,0). Found by: re-review (round 1). Verifier: track — the gap is real, but the shipped code is correct, the test fails for the regression it targets, and no done-when line asks for it.

## Bug notes

none

## Follow-ups

none

# Review: SCOTT-1067 Icons follow the selected palette (Monochrome and 1-bit) via filters

Tier: Standard · visual diff
Reviewed: 2026-12-01 · main at 5654a8d · reviewed 38b2872 · final 38b2872
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 0 (no admitted findings)
Counts: 0 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 Monochrome and Standard gray; Classic identical to main: pass — `node capture.mjs http://localhost:3067 out gray,standard,win95,bw,bw-dark 1,2` (exit 0, 40 shots) and `node capture.mjs http://localhost:3102 main win95 1` (exit 0, 4 shots); `pixelcount.mjs --gray` on 16 gray and standard shots: 16 exit 0; `pixelcount.mjs --against main/…` on 4 win95 views: 4 exit 0
- 2 1-bit: only #000/#fff at DPR 1 and 2, art dithered: pass — `pixelcount.mjs` on 16 bw and bw-dark shots: 16 exit 0, every one `colors: #000000 #ffffff`; 76 of 76 art icons in the 1-bit captures are `ev3-icon-dithered`; `yarn test` exit 0 (dither and `iconKindClass` tests pass)
- 3 Firefox and Safari match Chrome: not run — the user's browser check in review (plan Decisions, Elevated)
- Full check: `yarn test` exit 0; `npx tsc --noEmit -p tsconfig.json` exit 0

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1067-icon-palette-filters · dev server: http://localhost:3067
- Open http://localhost:3067 in Firefox and in Safari on a 2× screen; switch Monochrome, Standard, 1-Bit W, 1-Bit B and Classic; look at the desktop, the 2023 folder in Large Icons, DUET's and Maurer Expanse's title bars, and the taskbar → icons gray under Monochrome and Standard; ink and paper with dithered art under the 1-bit palettes (white outlines under 1-Bit B); Classic unchanged
- In Safari under 1-Bit W, reload and watch the art thumbnails as they appear → a brief SVG-filter dither, or nothing odd, before the fine canvas dither; never color art or a blank box that stays

## Findings

none

## Bug notes

none

## Follow-ups

none

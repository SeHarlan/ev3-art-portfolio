# Review: SCOTT-1066 Bring back true one-bit palettes: 1-Bit and 1-Bit Dark

Tier: Standard · visual diff
Reviewed: 2026-11-30 · main at 5b1528e · reviewed 59c7ed0 · final 3ba194e
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 1 (re-review found both fixes good and no new findings; hand-back matched)
Counts: 2 fixed, 0 asks, 1 tracked, 0 dropped

## Acceptance checks

- 1 Both palettes listed, apply, survive reload: pass — Playwright browser check (scratch `check1.mjs`) against `http://localhost:3066` → exit 0; My Computer lists Standard, Classic, 1-Bit, 1-Bit Dark; View menu lists "Palette 1-Bit" and "Palette 1-Bit Dark"; `dataset.p95Theme` is `bw` / `bw-dark` after each reload; button face `rgb(216,216,216)` → `rgb(255,255,255)` (1-Bit) / `rgb(0,0,0)` (1-Bit Dark). Fixer reran it after both fixes: PASS.
- 2 Only #000/#fff in chrome, DPR 1 and 2: pass — `node capture.mjs http://localhost:3066 <dir>` then `node pixelcount.mjs <png> <mask.json>` on 12 shots (Welcome, host View menu with disabled Maximize, Sk3tch Edit menu with 2 disabled items; bw and bw-dark; 1x and 2x) → each `colors: #000000 #ffffff`, exit 0. Fixer reran all 12 after each fix: same.
- Full check: `yarn test` → exit 0, fail 0; `npx tsc --noEmit -p tsconfig.json` → exit 0. Lint: none in this repo (`next lint` prompts to set up ESLint).

## Asks

none

## Tracked follow-ups

- T1. [Sk3tch swatch frames / disabled fade] When Sk3tch is paused, its bundled `.p95-swatch[aria-disabled=true]{opacity:.35}` fades the swatch's sunken frame to gray (`#a6a6a6`) in one-bit, and check 2's mask hides whole swatch boxes, frames included. Fix: override the fade in the one-bit Sk3tch block and mask only swatch fills. From F3.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1066-one-bit-palettes · dev server: http://localhost:3066
- In 1-Bit or 1-Bit Dark, open the Start menu → the side banner is a checker with "EV3" on a paper box.
- In 1-Bit, open Sk3tch and pick Round Brush → the brush-size preview is a crisp round disc, no gray edge.

## Findings

- F1. [fixed ac896cd] styles/globals.css:446-477 Sk3tch's Round Brush draws the size preview as an anti-aliased disc (`border-radius:50%`), leaving gray pixels in Sk3tch's toolbar in one-bit; now thresholded with `filter: contrast(1000)`. Found by: general. Verifier: admit — reproduced 8 gray pixels at 1x in 1-Bit; the toolbar is chrome by the spec and check 2 never changes the brush shape.
- F2. [fixed 3ba194e] components/StartMenu.tsx:114 The Start menu banner (`bg-windowsDarkGray`, a gray fill elsewhere) rendered solid ink in one-bit instead of the checker; now checker with a paper-boxed "EV3" label. Found by: general. Verifier: admit — the spec says every gray fill becomes a dither, and no checker rule covered the banner.
- F3. [tracked T1] .goodaf/2026-11-30-SCOTT-1066-one-bit-palettes/capture.mjs The mask drops whole `.p95-swatch` / `.p95-current` boxes, frames included, so faded swatch frames go uncounted. Found by: general. Verifier: track — the mask follows plan check 2 and is clean in the checked state, but pausing Sk3tch gives gray swatch frames (`#a6a6a6`) the check can't see; the done-when scenario doesn't include pause.

## Bug notes

- B1. 2026-11-30 "make the "gray" dithered areas darker in the dark version"
  Done: 2026-11-30, ecf55e3, small change, no repro test (1-Bit Dark gray fills use a staggered 25% dot pattern; disabled text keeps the 50% checker; check 2 rerun on 12 shots: `colors: #000000 #ffffff`)
- B2. 2026-11-30 "do the lightness equivalent fo the gray in  the light 1bit theme"
  Done: 2026-11-30, 88cf56c, small change, no repro test (1-Bit gray fills use a staggered 25% black dot pattern on white; disabled text keeps the 50% checker; check 2 rerun on 12 shots: `colors: #000000 #ffffff`, exit 0 each)
- B3. 2026-11-30 "good, now just change the order and names so its "monochrome" (was standard), "1-bit B" (dark), "1-bit W" (light), "classic""
  Done: 2026-11-30, 9f9ac5a, small change, no repro test (labels and order now Monochrome, 1-Bit B, 1-Bit W, Classic in My Computer and the View menu; keys unchanged, so saved choices carry over; browser check: order in both places, each applies and survives reload)
- B4. 2026-11-30 "also lets darken the main bg color of monochrome"
  Done: 2026-11-30, 683f216, small change, no repro test (read as Monochrome's desktop: `--p95-desktop` #606060 → #484848, a step above the #404040 workspace; browser check reads #484848)
- B5. 2026-11-30 "just a tiny bit darker" (Monochrome desktop)
  Done: 2026-11-30, c0eb999, small change, no repro test (`--p95-desktop` #484848 → #444444; browser check reads #444444)
- B6. 2026-11-30 "plus darken the "highlighted" areas like the top bar of active windows"
  Done: 2026-11-30, a54e2f1, small change, no repro test (Monochrome `--p95-title-bg` #2a2a2a → #1a1a1a, `--p95-select-bg` #1a1a1a → #0a0a0a; browser check reads both, screenshot of active title and hovered menu item)
- B7. 2026-11-30 "darken them both even more" (read as the Monochrome desktop and highlights; this is the desktop)
  Done: 2026-11-30, 632b44e, small change, no repro test (`--p95-desktop` #444444 → #3c3c3c; browser check reads #3c3c3c)
- B8. 2026-11-30 "darken them both even more" (the highlights)
  Done: 2026-11-30, 9e99e4e, small change, no repro test (Monochrome `--p95-title-bg` #1a1a1a → #0e0e0e, `--p95-select-bg` #0a0a0a → #000000; browser check reads both, screenshot)
- B9. 2026-11-30 "and increase the brightness of the main window color of monochrome just a little bit"
  Done: 2026-11-30, d6d9aad, small change, no repro test (Monochrome `--p95-face` #d8d8d8 → #e0e0e0; browser check reads #e0e0e0)
- B10. 2026-11-30 "for now add another field called "standard" going back to the original gray theme. so I can compare the two"
  Done: 2026-11-30, 9d8a2b8, small change, no repro test (temporary palette key `standard`, label "Standard", last in the list; the original gray tokens, also set on Sk3tch's `.p95-root` so its chrome shows gray, not Classic; Monochrome's changes moved into their own `gray` block; browser check: tokens on page and Sk3tch for both, Standard listed, applies from the View menu, survives reload; `yarn test`, tsc exit 0)
- B11. 2026-11-30 "Yes, match Sk3tch" (Sk3tch's chrome follows Monochrome's tweaks)
  Done: 2026-11-30, 703e810, small change, no repro test (the Monochrome block also targets `:root[data-p95-theme='gray'] .p95-root`, over Sk3tch's bundled gray; browser check: Sk3tch's root reads #e0e0e0 #3c3c3c #0e0e0e #000000 in Monochrome, Standard unchanged)

## Follow-ups

- 2026-11-30 small changes in review: head ecf55e3; did B1; not reviewed
- 2026-11-30 small changes in review: head 88cf56c; did B2; not reviewed
- 2026-11-30 small changes in review: head 683f216; did B3, B4; not reviewed
- 2026-11-30 small changes in review: head a54e2f1; did B5, B6; not reviewed
- 2026-11-30 small changes in review: head 9e99e4e; did B7, B8; not reviewed
- 2026-11-30 small changes in review: head 9d8a2b8; did B9, B10; not reviewed
- 2026-11-30 small changes in review: head 703e810; did B11; not reviewed

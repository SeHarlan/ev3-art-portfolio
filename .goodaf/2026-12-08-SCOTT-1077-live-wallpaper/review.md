# Review: SCOTT-1077 Spike: live window wallpaper with Techtonic movement

Tier: Standard
Reviewed: 2026-12-08 · main at e0260c8 · reviewed a9bccdf · final 3cbf50b
Panel: general, Codex
Oracle check: no oracles
Rounds: 1 (re-review found both fixes right and nothing new)
Counts: 2 fixed, 0 asks, 1 tracked, 0 dropped

## Acceptance checks

- 1 Top window's icon, moving and healing; resets; no flash on close; new seed per reload; plain color with none open: pass — `rm -rf node_modules/.cache/test-build && npx tsc -p tsconfig.test.json && node node_modules/.cache/test-build/components/windows/windows.test.js` → 0, 43/43; browser (headless Chrome 158, 1280x800, after fixes): `data-source` was Noise's, Maurer's, the folder and My Computer's icon in turn; minimizing kept My Computer's; a held pointerdown on Close of the lower Noise window never changed `data-source`; 3 reloads gave 3 distinct `data-params`; all closed showed only `rgb(0, 128, 128)`. Movement between two shots 2 s apart is seed-dependent (all four moved in 2 of 5 runs); a 12 s count showed ~33 steps/s with no stray resets and visible change in 5–12 of 12 one-second windows, so quiet stretches are Techtonic's variance rhythm, not a stall
- 2 Palette treatment at DPR 1 and 2; reduced motion still: pass — browser: Classic in color, Monochrome 0 non-gray samples, both 1-Bit palettes exactly 2 colors (black and white) at DPR 1 (1280x764) and DPR 2 (2560x1528); My Computer's icon in even steps, dither dots 1 device px in a zoomed DPR 2 crop; under `prefers-reduced-motion: reduce` two shots 2 s apart identical
- 3 Rows Group by, Color palette, Background; persists; Plain stops the loop: pass — browser: rows "Group by: Year*/Media/Experience | Color palette: 1-Bit B/1-Bit W/Monochrome/Classic* | Background: Live*/Plain"; Live canvas present, rAF 61/s; Plain stored and survived a reload with no wallpaper canvas, rAF 0/s
- 4 Must stay the same: keys and highlight skip minimized; taskbar minimize and restore: pass — windows.test.js 43/43 (the SCOTT-1055 `activeWindowOf` tests); taskbar minimize of My Computer moved the highlight to Noise and focus left My Computer; after minimizing every window from the taskbar, each of My Computer, Find, Noise and Welcome restored to the top and active. The pixel comparison with main stays dropped at the user's word (plan.md Progress)
- 5 Budget: drag p95 Live within 1.2× of Plain: pass — browser, 3 s drag over running Maurer, two runs each: Live p95 16.8/16.8 ms, Plain 16.7/16.7 ms (≤ 1.01×), headless at its 60 fps cap
- Full check: pass — `yarn test` → 0 (95 pass), `npx tsc --noEmit` → 0, `yarn build` → 0 (before fixes; the fixer reran all three after each fix → 0, build in a copy of the worktree)

## Asks

none

## Tracked follow-ups

- T1. [test coverage of close-button selector] The close-button `changeOrder` test fakes `closest` so it matches any selector; it would still pass if `data-window-close` were removed from the button or the selector misspelled. Rendering the real button as the target would pin the pairing. From F3.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1077-live-wallpaper · dev server: http://localhost:3079
- With Live moving, turn on Reduce motion in macOS System Settings → Accessibility → Display → the wallpaper snaps back to the still icon (F1's fix; only checked headless)
- On a 1-Bit palette, drag the browser between a retina and a non-retina screen → the dither stays crisp, 1 device px dots, no gray edges (F2's fix; only checked by emulating the ratio change)
- On 1-Bit B (the default palette), compare the wallpaper icon with the desktop's My Computer icon → the desktop's pixel icons go through an invert filter on that palette (`styles/globals.css:378`) and the wallpaper doesn't; the reviewer couldn't tell whether "as the icons do" means it should. Say so if you want them to match
- Safari and Firefox (your own check, per the plan) → same wallpaper and palettes as Chrome

## Findings

- F1. [fixed 04a06f9] components/Wallpaper.tsx:125 Turning on reduced motion while Live runs froze the wallpaper on a displaced frame instead of the still icon. Found by: Codex. Verifier: admit — nothing set `pendingReset` when the media query changed mid-visit, and the plan's checks only set reduced motion before load.
- F2. [fixed 3cbf50b] components/Wallpaper.tsx:89 A device pixel ratio change with the same CSS size (moving to a retina screen) never resized the canvas buffer, so 1-Bit dots became 2 device px with soft edges. Found by: general. Verifier: admit — only a content-box ResizeObserver called `gl.resize`; no recorded deferral covered it.
- F3. [tracked T1] components/windows/windows.test.tsx:316 The close-button test's fake `closest` ignores its selector, so it misses a broken attribute/selector pairing. Found by: general. Verifier: track — a real gap, but the test still fails if the close check is removed, and browser check 1 covers the pairing.

## Bug notes

none

## Follow-ups

none

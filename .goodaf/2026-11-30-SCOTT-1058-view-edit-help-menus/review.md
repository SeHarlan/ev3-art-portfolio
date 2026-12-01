# Review: SCOTT-1058 Working View/Edit/Help menus

Tier: Standard (replaces the fallback menu row in `components/Window.tsx`, shown only by Folder, Find and My Computer)
Reviewed: 2026-11-30 · main at cab756b · reviewed 376adf7 · final 376adf7
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 0 (no admitted findings)
Counts: 0 fixed, 0 asks, 1 tracked, 0 dropped

## Acceptance checks

- 1 View/Edit/Help open their lists; outside click or Escape closes: pass — headless Playwright on the dev server (localhost:3058, 1400×900), 2026 folder, My Computer and Find → all 9 window×title pairs open a list right under the title and on top, an outside click closes it, reopen + Escape closes it
- 2 Arrange by / Palette change setting, check moves, My Computer agrees: pass — headless Playwright: 2026 folder View → Arrange by Media closed the 2026 folder (as planned) and the Start menu groups became code/video/image/audio; image folder View → Palette Classic switched `data-p95-theme` gray → win95; reopened View had the bullet on Media and Classic; My Computer's Classic and Media buttons pressed
- 3 Maximize / Minimize all / Close all; Find…, Random piece, Welcome open; Instagram, Twitter new tab: pass — headless Playwright from Find's menu: Maximize 560×420 → 1400×864 → back; Find… from the image folder raised Find, from Find kept one Find; Random piece opened s34s0ns on top; Welcome opened on top of Find; Instagram and Twitter opened new tabs at `https://www.instagram.com/ev3_art/` and `https://twitter.com/EV3_art` (redirected to x.com) with the page unchanged; Minimize all left no window shown, the Find taskbar button restored it on top; Close all left 0 windows and no taskbar buttons
- 4 the row is real menus only where no `menu` is passed: pass — `yarn test` → exit 0, 7 suites, 0 fail, includes `✔ SCOTT-1058: Folder, Find and My Computer show View, Edit and Help as menu buttons, …`
- Full check: pass — `yarn test` → exit 0; `npx tsc --noEmit` → exit 0

## Asks

none

## Tracked follow-ups

- T1. [menu accessibility] Expose the checked Arrange by and Palette choice to screen readers: the rows render as `menuitem`, where `aria-checked` isn't supported, so the current choice isn't announced; making them `menuitemradio` would. From F1.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1058-view-edit-help-menus · dev server: http://localhost:3058
- From a year folder, View → Arrange by Media → that folder closes, since its year isn't a group any more (Settings already does this)
- Shrink the window below the md breakpoint, open View → Maximize is grayed out and does nothing

## Findings

- F1. [tracked T1] components/DefaultMenu.tsx:18 `aria-checked` on a headlessui `menuitem` isn't announced, so assistive tech can't tell which Arrange by / Palette choice is current. Found by: general. Verifier: track — real, but an accessibility gap only; no done-when line covers how the state reaches assistive tech, and the visual check the spec asks for is met.

## Bug notes

none

## Follow-ups

none

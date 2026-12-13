# Review: SCOTT-1112 Glitch cursor: pixelated inverting fake cursor

Tier: Standard
Reviewed: 2026-12-12 · main at b3a3657 · reviewed ba3c17c · final 52ada3a
Panel: general, Codex
Oracle check: no oracles
Rounds: 1 (no admitted finding left open; the re-review confirmed both fixes and found nothing new)
Counts: 2 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 Arrow replaces the native cursor everywhere; hides where another cursor wins, over art iframes, off-page: pass — browser check, Playwright Chromium 145 (ANGLE Metal), 1280x800, 4 palettes, on the final head → exit 0; 64 show checks and 168 hide checks, 0 failures; fill `difference`, outline `normal`, fill z 9999 over the melt's 9998; Techtonic iframe and `mouseleave` hide it, the desktop shows it again. The iframe hide came from the 50 ms fallback (CDP input, as expected). No button or link inside the Welcome window's content was reachable by mouse; the title-bar button and taskbar link stand in.
- 2 Glitches every 2–6 s for 80–200 ms, on press, through a drag; none with reduced motion or Mouse glitches Off: pass — browser check on the final head → exit 0; timed runs 92, 137, 176 ms, gaps 4006 and 3661 ms; press `on` at once, `off` 166 ms after the press held still; drag `on` 20/20, `off` 85 ms after release; reduced motion 0 `on`, arrow visible with `difference`; Mouse glitches Off ends a glitch 10.8 ms after release, then 0 `on`; back On, runs 94, 132, 157 ms.
- 3 Idle melt washes the arrow away; the next move brings it back: pass — browser check on the final head, 2 runs → exit 0; live arrow hidden 38 ms after `running`, 0 ms after the melt's first draw; fill and outline stamped into the 1280x800 capture; 87 frames sampled, 0 with neither; after the move `data-visible` true.
- 4 Touch keeps today's cursor; PNG cursor before the first move and without the script: pass — (a) and (b) browser check, branch :3112 against main :3113 → exit 0; identical on both: no `[data-glitch-cursor]`, no `html` class, `html` cursor `url(".../cursor.4f710f2b.png"), auto`. (c) on the dev servers both show `auto` (the dev server adds CSS by script), so it ran on the branch's production build (`yarn start`, JavaScript off) → exit 0; `html` cursor `url(".../cursor.4f710f2b.png"), auto`, no cursor element, not armed.
- 5 Frame time within 1 ms of main while moving: pass — browser check, headless ANGLE Metal, 3 alternating rounds each → exit 0; branch median 8.30 ms, p95 9.60 ms; main median 8.30 ms, p95 9.70 ms; difference 0.00 ms. Before fixes, headed at 120 Hz: 8.30 vs 8.30 ms.
- Full check on the final head: `yarn test` → 0 (9 suites, 0 fail); `npx tsc --noEmit` → 0; `yarn build` → 0.

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1112-glitch-cursor · dev server: http://localhost:3112
- With a real mouse, move into the Techtonic window's art → the arrow hides right at the iframe's edge (the real-input path; automated checks only reached the 50 ms fallback).
- In Safari, drag a window by its title bar → the native cursor may show during the drag (WebKit bug 53341); it should never show both cursors at rest.
- Right-click the desktop, dismiss the menu, then move the mouse → the arrow glitches only now and then, not on every move.
- Hover a window's scrollbar → only one cursor shows.
- Drag a link (taskbar Instagram link) and drop it → during the drag the fake arrow may sit frozen at the start point beside the browser's drag cursor; after the drop it follows again.

## Findings

- F1. [fixed 985f991] components/GlitchCursor.tsx:210 `recheck` read the cursor of the clicked element after the click removed it (a window's Close, menu items), so the arrow hid and no cursor showed until the next move. Found by: general, Codex. Verifier: admit — reproduced: Close Welcome with no move left `data-visible` false at +50, +300 and +1000 ms over a desktop whose cursor is `none`.
- F2. [fixed 52ada3a] components/GlitchCursor.tsx:270 no `pointercancel` listener, so a native drag (a link) left `pressed` true and every later plain move glitched until the next click. Found by: general. Verifier: admit — reproduced: pointerdown, dragstart, pointercancel, dragend with no pointerup; 20/20 plain moves after the drop glitched.

## Bug notes

none

## Follow-ups

none

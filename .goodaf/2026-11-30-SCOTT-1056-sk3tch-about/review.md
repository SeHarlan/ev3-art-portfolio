# Review: SCOTT-1056 Sk3tch About section

Tier: Standard · visual (the About dialog is checked in the browser) · two repos (the sk3tch change, then a rebuild and a fresh copy of its bundle)
Reviewed: 2026-11-30 · main at 747f9cc · reviewed ac11a24 · final ac11a24; follow-up 1 head 956182f (sk3tch branch `goodaf/SCOTT-1056-sk3tch-about` at 0c5f9718, sk3tch main at 4a242a96)
Panel: general; no Codex pass: visual or device diff (follow-up 1: general; no Codex pass: visual or device diff)
Oracle check: no oracles
Rounds: 0 (no findings to fix; follow-up 1: 0, no findings)
Counts: 0 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 About opens a dialog with the description; link opens sk3tch.ev3.art in a new tab: pass — `bun test packages/sketch-engine/src/engine/ui/paint/mount.about.test.ts` (sk3tch worktree) → exit 0, 3 pass 0 fail; browser on port 3056 at 1280x800: menubar ends Help, About; dialog About reads "An interactive glitchy painting app by EV3" with link `sk3tch.ev3.art`, `href="https://sk3tch.ev3.art"`, `target="_blank"`, `rel="noopener noreferrer"`; clicking the link made the page open a new tab at sk3tch.ev3.art (blocked by the browser pane, which refuses agent-opened tabs), portfolio tab stayed; console errors: only main's known hydration `style` warning
- 2 Sk3tch's keys do nothing while About is open: pass — same test file → exit 0; browser: Round Brush pressed, About open, `c` → Round Brush still pressed; again with Square Brush pressed, `z` → Square Brush still pressed
- 3 Closing shows the same drawing and keys work again: pass — browser: title `486d14d4 · Sk3tch` before and after closing with OK and with Esc; with the engine paused, the canvas's `toDataURL` hash `ec8e9ba32a97` was the same before opening About and after closing it; after OK, `c` → Square Brush
- Full check (sk3tch): pass — `bun test ./src ./packages ./scripts` → exit 0, 1469 pass 0 fail; `bun run --cwd packages/sketch-engine typecheck` → exit 0; `bun run lint` → exit 0 (0 errors, 3 warnings)
- Full check (portfolio): pass — `yarn test` → exit 0, 7 pass 0 fail; `npx tsc --noEmit` → exit 0; `yarn build` → exit 0
- B1 line (follow-up 1): pass — `bun test packages/sketch-engine/src/engine/ui/paint/mount.about.test.ts` → exit 0, 4 pass 0 fail; browser on port 3056: About body reads "An interactive glitchy painting app by EV3" then "View the full standalone app here.", link text `here`, `href="https://sk3tch.ev3.art"`, `target="_blank"`, `rel="noopener noreferrer"`; console: only main's known hydration warning
- Full check after follow-up 1: pass — sk3tch `bun test ./src ./packages ./scripts` → exit 0, 1470 pass 0 fail; typecheck → exit 0; lint → exit 0; portfolio `yarn test` → exit 0, `npx tsc --noEmit` → exit 0, `yarn build` → exit 0
- Bundle (follow-up 1): pass — `bun run --cwd packages/sketch-engine build` at 0c5f9718 (clean tree) → exit 0, body `cmp`-identical to `public/sk3tch/app.js`; drift check → exit 0
- Bundle (review): pass — `bun run --cwd packages/sketch-engine build` at a1bcafd2 → exit 0, `tail -n +2 public/sk3tch/app.js | cmp - packages/sketch-engine/dist/app.js` → identical; `node scripts/check-vendor-bake-drift.mjs` → exit 0, OK

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1056-sk3tch-about · dev server: http://localhost:3056
- Open Sk3tch from the 2026 folder, click About, then click "here" in "View the full standalone app here." yourself → a new tab opens at https://sk3tch.ev3.art and the portfolio tab stays (the browser pane blocks agent-opened tabs, so the follow-up read the link's `href`, `target` and `rel` but didn't click it)

## Findings

none

## Bug notes

- B1. 2026-11-30 "instead of the bare link use "View the full standalone app here." with "here" as the link"
  Done: 2026-11-30, 956182f (sk3tch 0c5f9718), repro `B1: the link is "here" inside a line reading "View the full standalone app here."`

## Follow-ups

- 2026-11-30 follow-up 1: base f90b6d4, head 956182f; did B1; review: general (no Codex pass: visual or device diff), 0 fixed, 0 new asks, 0 tracked, 0 dropped

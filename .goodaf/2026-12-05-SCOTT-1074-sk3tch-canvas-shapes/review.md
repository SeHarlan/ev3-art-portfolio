# Review: SCOTT-1074 Sk3tch window: canvas shape modes (Full Screen, 4:3, 3:4, 16:9, 9:16)

Tier: Standard · visual (two repos: sk3tch branch with About carried over and the host-frame Full Screen fix, then the rebuilt bundle vendored into the portfolio)
Reviewed: 2026-12-05 · main at a93fe3d · reviewed 4dc2c99 · final 32f2c2e (sk3tch branch `goodaf/SCOTT-1074-sk3tch-canvas-shapes`: main at f875efad, reviewed and final d3f0ef33, no fixes there)
Panel: general, Codex
Oracle check: no oracles
Rounds: 1 (the re-review found no new findings and confirmed F1 fixed; hand-back matched: one commit, tree clean)
Counts: 1 fixed, 0 asks, 1 tracked, 1 dropped

## Acceptance checks

- 1 Host-frame Full Screen area and the sizing option: pass — `bun test packages/sketch-engine/src/engine/ui/paint/fit packages/sketch-engine/src/engine/ui/paint/mount.shape-items` (sk3tch worktree) → exit 0, 23 pass, 0 fail
- 2 Fixed shapes reshape the window, canvas flush, no stretch: pass — browser check (Playwright, 1440×900, dpr 1, :3074, rerun after the fix) → 3:4, 16:9, 9:16, 4:3 each restored at the ratio, workspace minus canvas ≤ 0.3 px, canvas CSS aspect = pixel aspect; Edit's six shapes with the current one checked; 1024×640 9:16 compact and flush (0/0.1 px)
- 3 Full Screen maximizes and fills; Native default; remembered: pass — browser check → cleared storage opens Full Screen (Native) checked, host = `#window-container` − 8×30 (1432×834), canvas within 2 px of the workspace, pixel size = workspace × dpr × canvasScale (1354×728 at scale 1 before the fix; 338×182 at sk3tch's adaptive 0.25 in the post-fix run); Scaled maximized and flush (0.5 px); reload reopens the last pick (16:9, then 9:16) at its ratio
- 4 About still works: pass — browser check → About after Help; "View the full standalone app here.", link "here" → https://sk3tch.ev3.art/, `target="_blank"`
- 5 Must stay the same: pass (partly; see Not verified) — browser check → rAF 0 while minimized and running again on restore; 4:3 free-resized by the grip to 514×442 and 497×422 gives `compact` with the same canvas and gray as main (:3075) to the pixel; theme sync and key gating not re-run
- Full check (portfolio): pass — `yarn test` → 0; `npx tsc --noEmit` → 0; `yarn build` → 0 (before the fix; after the fix the fixer and re-review report `yarn test` and `tsc` → 0, and the fixer `yarn build` → 0 on a copy)
- Full check (sk3tch): pass — `bun test ./src ./packages ./scripts` → 0 (1507 pass); `bunx tsc -b` → 0; `cd server && bun test` → 0 (476 pass); `bun run lint` → 0 (0 errors, 3 warnings); `node scripts/check-vendor-bake-drift.mjs` → 0; `public/sk3tch/app.js` body `cmp`-identical to sk3tch `dist/app.js`

## Asks

none

## Tracked follow-ups

- T1. [inherited About test markup assertions] `mount.about.test.ts:75` asserts the About link sits in a `<p>`, a markup check carried over byte-for-byte from SCOTT-1056; rework it with About, not here. From F2.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1074-sk3tch-canvas-shapes · dev server: http://localhost:3074 (Sk3tch at /work/sk3tch)
- Use the title bar's Maximize/Restore, then pick another shape in the same group (Full Screen (Native) → Restore → Full Screen (Scaled); or 16:9 → Maximize → 9:16) → the pick wins: Full Screen maximizes, a fixed shape restores at its ratio, no gray bars
- Restore by the title bar in Full Screen (Native), then pick Full Screen (Native) again → nothing happens (sk3tch ignores a re-pick of the current shape); the window stays restored and letterboxed

## Findings

- F1. [fixed 32f2c2e] hooks/useDragResize.tsx:108-113 The `maximized` effect ran only when the boolean flipped, so after the title bar's Maximize/Restore a pick within the same group left the window wrong (Full Screen (Scaled) after a restore stayed restored with 32 px gray; 16:9 → Maximize → 9:16 stayed maximized with 60 px gray). Found by: general, Codex. Verifier: admit — breaks done-when lines 1 and 2; the plan's Decision covers only the manual un-maximize itself.
- F2. [tracked T1] packages/sketch-engine/src/engine/ui/paint/mount.about.test.ts:75 (sk3tch) The About test asserts the link's container tag and copy, a markup assertion. Found by: Codex. Verifier: track — the file is byte-identical to SCOTT-1056's, carried over as the spec asks; only line 75 is pure markup, and the other assertions test stated requirements.
- F3. [dropped] packages/sketch-engine/src/engine/ui/paint/mount.shape-items.test.ts:130 (sk3tch) The `shapeRoot` test computes its expected size with the same helpers production uses. Found by: Codex. Verifier: drop — the test fails if `shapeRoot` is ignored, cached or framed wrong, and `baseSizeFor` and `fullArtArea` have their own tests against literal values.

## Bug notes

none

## Follow-ups

none

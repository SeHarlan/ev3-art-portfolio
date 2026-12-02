# Review: SCOTT-1070 Palette cleanup: 1-Bit B default, Standard becomes Monochrome, Sk3tch follows portfolio

Tier: Standard
Reviewed: 2026-12-01 · main at 2efba8b · reviewed 345a025 · final 345a025
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 0 (no findings)
Counts: 0 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 Four palettes in order; first-time default 1-Bit B, no flash: pass — browser check → server HTML is `<html lang="en" data-p95-theme="bw-dark">`; with `ev3-p95-theme` cleared and reloaded, `<html>` stays `bw-dark`; My Computer's Color palette and the View menu both read 1-Bit B, 1-Bit W, Monochrome, Classic
- 2 Sk3tch chrome matches each of the four palettes: pass — browser check with Sk3tch open, each palette picked in turn → Sk3tch's `.p95-root` `data-p95-theme` equals `<html>`'s for gray, win95, bw, bw-dark, and 9 chrome tokens (incl. `--p95-face`) equal `:root`'s each time
- 3 No theme items or doubled separator in Sk3tch's View menu: pass — `yarn test` → exit 0, 67 pass, 0 fail (incl. "SCOTT-1070: Sk3tch's View-menu theme items are hidden inside the portfolio"); browser check → Sk3tch's View menu reads Zoom In, Zoom Out, Actual Size, separator, Glow, Warp, one separator, Full View
- Full check `yarn test`: pass — exit 0, 67 pass, 0 fail

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1070-palette-cleanup · dev server: http://localhost:3070
- In the browser console, run `localStorage.setItem('ev3-p95-theme','standard')`, then reload → the page opens in 1-Bit B, not Standard or Classic

## Findings

none

## Bug notes

none

## Follow-ups

none

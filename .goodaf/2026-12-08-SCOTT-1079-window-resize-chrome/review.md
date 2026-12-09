# Review: SCOTT-1079 Window chrome: restore icon, grip moves, resize from edges and corners

Tier: Standard
Reviewed: 2026-12-08 · main at c61fbfd · reviewed 9cf6b47 · final 9cf6b47
Panel: general, Codex
Oracle check: no oracles
Rounds: 0 (no admitted finding)
Counts: 0 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 Maximized button shows restore glyph and "Restore <name>"; restoring brings back maximize: pass — browser check on `yarn dev -p 3179` at 1024×768 → Find: "Maximize Find" (viewBox `0 0 9 8`) → "Restore Find" (viewBox `0 0 8 9`, two overlapping windows) → "Maximize Find"; View item reads Maximize → Restore → Maximize; Sk3tch opens in Full Screen showing "Restore … Sk3tch", and its button flips to Maximize and back
- 2 Dragging the grip moves the window, size unchanged: pass — browser check, grip dragged by (60, 40) → Find and Sk3tch rects change by (60, 40, 0, 0); grip cursor `grab`
- 3 Each of 4 edges and 4 corners resizes from that side, matching cursor: pass — `rm -rf node_modules/.cache/test-build && node_modules/.bin/tsc -p tsconfig.test.json && node node_modules/.cache/test-build/components/windows/windows.test.js` → exit 0, 41 pass, 0 fail, including "SCOTT-1079: dragging an edge or corner moves only that side…"; browser check → on Find and Sk3tch all 12 zones (4 edges, 8 corner halves) have the expected cursor (`ns-resize`, `ew-resize`, `nwse-resize`, `nesw-resize`), a 30px drag in and back out moves only the dragged side(s), and the cursor holds on `body` during the drag
- 4 Must stay the same: pass — browser check → title bar moves both windows (25, 15, 0, 0); left and top edges dragged far in stop at 200×200 with the right and bottom fixed; right, bottom and top-left dragged far out stop at the desktop's edges (1024×732) with the opposite side fixed; a title bar drag far out keeps the window inside the desktop; maximized: no zones rendered, title bar and grip drags leave the rect at 0,0,1024,732, restore returns the earlier rect; mobile preset (375×812): Welcome, Find and Sk3tch stay at 0,0,375,776 under title bar and grip drags, no zones, button disabled; R3MIX opens at 130,0,668,732 and Noise at 0,20,1024,645, the same as main (`localhost:3080`, root checkout at c61fbfd)
- Full check: pass — `yarn test` → exit 0, every suite 0 fail (3, 8, 5, 8, 41, 11, 2, 6, 9 tests); `yarn tsc --noEmit` → exit 0; lint: none in this repo

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1079-window-resize-chrome · dev server: http://localhost:3179
- Resize a window from an edge with a real mouse → the zone is the border's own 4px; see whether it's easy enough to catch (corners are 16px along each side)
- Maximize a window and look at the button → the restore glyph reads as two small overlapping windows at the title bar's pixel size
- Open any window at phone width → its (disabled) button shows the restore glyph, since a phone's window is always maximized

## Findings

none

## Bug notes

none

## Follow-ups

none

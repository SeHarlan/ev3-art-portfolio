# Plan: SCOTT-1079 Window chrome: restore icon, grip moves, resize from edges and corners

Tier: Standard
Branch: goodaf/SCOTT-1079-window-resize-chrome · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1079-window-resize-chrome
Tags: visual: the restore glyph and the cursors

## Approach

All window sizing and moving lives in `hooks/useDragResize.tsx`; `components/Window.tsx` renders the chrome and wires the hook's refs; title bar glyphs are pixel rows in `components/PixelGlyph.tsx` (`GLYPHS`). Add a `restore` glyph there, drawn like `maximize`, and have `Window` pick the glyph and the "Restore"/"Maximize" label from the hook's `isMax`; `components/DefaultMenu.tsx`'s View item takes the same state. The grip (`grip` in `Window`, used by both bare and inset windows) joins the title bar as a second move handle and loses its resize listener. Resizing moves to eight zones on the window's border, each with its direction's cursor, rendered only while the window can be resized. The geometry for an edge drag (start rect, edge, pointer delta, desktop size → new position and size) is a pure exported function beside `fitAspect`, tested in `components/windows/windows.test.tsx` the way `fitAspect` is.

## Watch for

- `useDragResize` `isMax`: a ref, returned by value. The glyph and label only change if every path that flips it also re-renders: the title bar button, the View menu item, Sk3tch's `maximized` prop, and the phone effect.
- `useDragResize` `getResizeDimensions`: sizes from the pointer's viewport position, which assumes the desktop starts at the viewport's origin and the pointer is at the bottom-right. Edge drags need deltas from the mousedown point.
- Top and left edges: position and size change together, and `initPositionRef` must end at the new position, since dragging, restore and `checkResizeBounds` read it. At the 200px minimum or the desktop's edge the moving side stops; the opposite side never moves.
- `.classic-border` is `calc(4 * var(--u))` of padding (`styles/globals.css`), the only strip not covered by content. A bare window's content (Sk3tch's iframe) fills everything inside it, and the close button and the grip sit right at the corners: zones must not take clicks meant for them.
- `Window`'s content wrapper goes `pointer-events-none` while `isDragging || isResizing` so iframes don't swallow mousemove; edge drags and grip moves need the same.
- The cursor should hold its resize shape for the whole drag, also when the pointer leaves the strip.
- `components/DefaultMenu.tsx` is passed a stable `handleMaximize` so it skips drag and resize frames; whatever it's given for the label must not change per frame.
- `components/windows/windows.test.tsx` asserts `aria-label="Maximize DUET"` on a static render and has a comment on the grip being an aria-hidden svg; zones added to the markup must stay out of the accessibility tree and not break those.

## Acceptance checks

Browser checks run on `yarn dev -p <port>` at a desktop viewport, on two windows each: an inset one (Find or a folder) and a bare one (Sk3tch), opened second, not the first window on the page.

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Maximized button shows restore glyph and "Restore <name>"; restoring brings back maximize | browser check: click the maximize button, read its `aria-label` and svg `viewBox`/rects, open View on Find; click again. Also pick a Full Screen shape in Sk3tch | Label and glyph flip to Restore and back; View item reads "Restore" then "Maximize"; Sk3tch's button shows restore after a Full Screen pick | browser check |
| 2 | Dragging the grip moves the window, size unchanged | browser check: mouse-drag the grip by (60, 40), compare `getBoundingClientRect()` before and after | left/top shift by the drag, width/height equal | browser check |
| 3 | Each of 4 edges and 4 corners resizes from that side, matching cursor | `rm -rf node_modules/.cache/test-build && tsc -p tsconfig.test.json && node node_modules/.cache/test-build/components/windows/windows.test.js`; and a browser check: for each zone read the computed `cursor`, drag by 30px, compare rects | Test passes for all 8 edges, including min-size and desktop-edge clamps; cursors are `ns-resize` (top, bottom), `ew-resize` (left, right), `nwse-resize` (top-left, bottom-right), `nesw-resize` (top-right, bottom-left); only the dragged side(s) move | new test in `components/windows/windows.test.tsx`: the clamps and the eight directions aren't reachable reliably by hand; browser check |
| 4 | Must stay the same | browser check, each against main on the same viewport: drag the title bar; drag the left edge far past the 200px minimum and the right edge past the desktop; maximize, then try the title bar, grip and every zone; repeat at the mobile preset; open R3MIX and Noise and read their opening rects | Title bar moves the window; the window stops at 200×200 and at the desktop's edges with the opposite side fixed; maximized and phone windows don't move or resize; R3MIX and Noise open at the same rects as main | browser check |

## Hard rules

- Full check: `yarn test`; `yarn tsc --noEmit`; lint: none in this repo: `next lint` prompts for ESLint setup

## Progress

- 2026-12-08 plan written
- 2026-12-08 restore glyph, "Restore <name>" label and View item from `isMax`; every flip of `isMax` re-renders; checks —
- 2026-12-08 grip is a second move handle; resize from eight border zones via `resizeFromEdge`, with its test; checks 3 (test half)
- 2026-12-08 browser checks on Find (inset) and Sk3tch (bare) at 1024×768 and the mobile preset, R3MIX and Noise opening rects against main; checks 1, 2, 3, 4
- 2026-12-08 simplify: 6 edits; all checks pass
- 2026-12-08 full check: `yarn test` → 0; `yarn tsc --noEmit` → 0

## Decisions

- Normal: resize zone size: the border's own width on edges, corners no larger than leaves the close button and grip fully clickable, the spec says only "invisible strips". Reverse: change the zone sizes in `Window`.
- Normal: zones are not rendered while maximized or on phones, so no resize cursor shows where resizing can't happen. Reverse: render them always and ignore the mousedown.
- Normal: the DefaultMenu item reads "Restore" from the same state as the button. Reverse: drop the prop.
- Normal: a corner zone is the last 16px of each of the two border strips that meet there (an L, 4px thick), so no zone leaves the border. Reverse: change `CORNER` in `components/Window.tsx`.
- Normal: the resize cursor is held for the whole drag by a `body.ev3-resizing` rule in `styles/globals.css` with the cursor in `--ev3-resize-cursor`, set and cleared by the hook. Reverse: drop the rule and the two body lines in `onResizeMouseDown`/`onResizeMouseUp`.
- Normal: a resize zone's mousedown calls `preventDefault`, so dragging across the page selects no text. Reverse: remove the call.
- Normal: `isMax` stays a ref for handlers, with a state set beside it so every flip re-renders (before, a window at the desktop's origin didn't re-render on maximize). Reverse: remove `setMaxRendered`.

## Parked asks

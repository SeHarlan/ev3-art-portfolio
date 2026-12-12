# Spike report: SCOTT-1112 Glitch cursor: pixelated inverting fake cursor

Verdict: keep. Every row a browser can check passes on the code as it stands. You've iterated on the feel through the follow-up round and settled on the smaller arrow and glitches on press and drag. The verdict rests on those choices.

## Keep or discard

| Criterion | Result | Evidence |
|---|---|---|
| No noticeable lag behind the pointer | keep (feel is yours) | The transform is written in the `pointermove` handler, snapped to device pixels, with no rAF hop. Chromium 1280x800, 3 s of moving: rAF interval median 16.7 ms, p95 16.8, with the cursor; 16.7 / 16.8 with it unmounted. |
| Reads on every palette and over desktop, windows, running idle melt | keep (look is yours) | On 1-Bit B, 1-Bit W, Monochrome and Classic (each confirmed in `localStorage`): fill `mix-blend-mode` `difference`, outline `normal`, z 9999 above the melt's 9998, `html` cursor `none`, the arrow shown, no page errors. Crops over a window body show the inverted arrow with its outline. The idle melt now washes the arrow away with the page and brings it back on the next move. |
| Native cursor only where another cursor wins; hidden over iframes and off-page | keep | Every on-screen cursor zone found in a scan hides the arrow: `grab`, `ns-resize`, `ew-resize`, `nwse-resize`, `nesw-resize`. It shows again back on the desktop and hides after `mouseleave`. No pointer hand is left anywhere: buttons, links, labels and the Maurer controls keep the arrow. The iframe fallback is unchanged since the first run, which checked it. |
| Glitches read as intentional | keep (look is yours) | Over 12 s, timed glitches ran 142–199 ms with gaps of 3.1–3.5 s. A press glitches at once. A press held still ends by 400 ms. A drag stayed glitched in 20 of 20 samples. The glitch is off 250 ms after release. With reduced motion: no timed glitches, and none on press or drag. |
| Touch keeps today's behavior | keep | With `hasTouch` + `isMobile` at 390x844, no cursor element exists, `html` has no class and keeps the PNG cursor, and a tap changes nothing. |

## What was tried

- Two fixed canvases, each its own stacking context at the top of the page. The fill is white under `mix-blend-mode: difference` and the outline is black and unblended, both drawn at device resolution. Without that, the blend would reach a transparent wrapper instead of the page.
- The native cursor hides only once a mouse has moved: GlitchCursor sets `ev3-glitch-cursor` on `<html>`, and the CSS sets `cursor: none` under `(hover: hover) and (pointer: fine)`. The arrow shows where the target's computed cursor is `none`.
- Press/release color split (red, green, blue copies with `lighter` compositing): built first, then removed at your request.
- Pointer hand removed site-wide: while armed, buttons, links, labels, selects, checkboxes, radios, ranges and disabled controls get `cursor: none`. Maurer.css's two `cursor: pointer` rules are gone.
- Hover split in place of the pointer hand. It went through several versions: instant, then easing open and closed, then press-to-close, icons added, open slower and close snappier, then an ease-out open. In the end it was removed: you weren't loving it.
- Idle melt integration: the melt stamps the cursor into its capture and hides the live one after the first rendered frame, so the arrow washes away with the page while still and comes back on the next move. Idle trigger only.
- Smaller cursor: 1.5 CSS px an art pixel (was 2), so 15×25.5 CSS px. The canvas box, padding and position all snap to whole device pixels, so a fractional scale stays crisp and the tip stays on the pointer.
- Final: glitches on every press and through every drag, on top of the timed ones.

## Found

- Moving into a cross-origin art iframe (techtonic.ev3.art) gives the page no `pointerout`, nor any other event, in Chromium; same-origin iframes do fire one. So the arrow froze at the iframe's edge until a fallback was added: if moves stop for 50 ms and the point just ahead on the last move is an iframe, the arrow hides. The cost: stopping within ~6 px of an active iframe while moving toward it hides the arrow until the next move.
- A DOM cursor is drawn one frame behind the hardware cursor by nature. The measurements show no added cost, but they can't show that frame. That is what your check is for.
- At scale 1.5 on a 1× screen, blocks alternate 1 and 2 device px; on 2× they're a crisp 3 px. Scale 1 is crisp everywhere.
- Compute: two canvases of 48×69 device px at 2× (24×34.5 CSS px). They redraw only while a glitch runs, every 40 ms, at about 170 rects in one pass. A drag redraws every 40 ms for as long as it moves. Each frame composites one small `difference` layer. Cost is negligible: frame pacing is identical with and without the cursor.
- The idle melt and the cursor share a small module handle (`lib/glitchCursor/handle.ts`). A real build would keep it or fold it into a context.

## Decisions

- Elevated: no event reaches the page when the pointer enters a cross-origin iframe. Chose the stopped-heading-into-an-iframe fallback (50 ms, 6 px), since the art pieces are cross-origin and the arrow otherwise freezes on their edge. Reverse: delete `checkIframeAhead` and its timer in `components/GlitchCursor.tsx`.
- Elevated: the idle melt reaches the cursor through `lib/glitchCursor/handle.ts`. It stamps the cursor into a copy of its capture and hides the live one until the next mouse move. Only the idle trigger: a press's cursor moves with the press, so a stamped copy would leave a second arrow behind. Reverse: drop `withCursor` and `hideCursorOnRender` from `components/IdleMelt.tsx`, and the handle.
- Decided for you:
  - Menus (`cursor-default`) show the fake arrow too.
  - The native cursor hides only after the first mouse move, so the PNG cursor shows until then, and if the script never runs.
  - Two canvases at device resolution rather than DOM blocks.
  - A glitch re-rolls its shifts and drops every 40 ms while it lasts.
  - The arrow stays up on every click target: no pointer hand anywhere while armed.
  - Smaller cursor at 1.5 CSS px an art pixel (scale 1 is the other option).
  - A press glitch lasts 80–200 ms, like a timed one. A drag (any mouse move with a button down, window drags and text selection included) carries the glitch on until 120 ms past each move.
  - A press or drag glitch restarts the 2–6 s wait for the next timed one.
  - Reduced motion turns off every glitch: timed, press and drag.
  - A window blur or leaving the page ends a press.

## Asks

- none

## Not verified

- WebKit: Playwright's WebKit isn't installed here, and installing it is a download. The blend, iframe hiding and press/drag were checked in Chromium only.
- Feel and look with a real mouse:
  - lag against the hardware pointer
  - how press and drag glitches read
  - the 1.5 scale on a 1× screen
  - Classic's salmon inversion
- The iframe fallback with a hardware mouse in headed Chrome: synthetic CDP input may route boundary events differently.
- A possible one-frame blink when the idle melt takes the cursor over from the live arrow.
- The dev server's port wasn't recorded for later sessions: worktree isolation blocked writing `goodaf-port` under `.git/worktrees/`.

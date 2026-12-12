# Spike report: SCOTT-1112 Glitch cursor: pixelated inverting fake cursor

Verdict: keep, pending your feel check. Every row that a browser can check passes: it adds nothing measurable to frame time, it reads on all four palettes, it hides where it should, and the touch behavior is unchanged. Whether it feels lag-free and whether the glitches look intentional can only be judged with a real mouse.

## Keep or discard

| Criterion | Result | Evidence |
|---|---|---|
| No noticeable lag behind the pointer | keep (feel not judged) | The transform is written inside the `pointermove` handler, snapped to device pixels, with no rAF hop. Chromium 1280x800, 5 s of moving: rAF interval median 16.7 ms, p95 16.8, against 16.7 / 16.7 with the cursor unmounted. All pointermove listeners cost 0.008 ms per move, against 0.004 without it. |
| Reads on every palette and over desktop, windows, running idle melt | keep (look is yours) | On 1-Bit B, 1-Bit W, Monochrome and Classic: shown over the desktop, a window body and the taskbar, and over the melt while it's `running`. The fill's `mix-blend-mode` is `difference`, the outline's is `normal`, both are at z 9999 above the melt's 9998, and `html`'s cursor is `none`. In crops, Monochrome's mid-gray desktop is the weakest case: the inverted fill is #999 on #666, and the black outline carries it. Classic's teal inverts to salmon. |
| Native cursor only where another cursor wins; hidden over iframes and off-page | keep | Hidden over a title bar (`grab`), a resize edge (`ns-resize`), Find's text field (`text`), after `mouseleave`, and inside the active Techtonic iframe (fast and 1 px/frame entry). Shown again back on the desktop, and in the Seed menu. |
| Glitches and press/release split read as intentional | keep (look is yours) | Over 16 s: 5 glitches lasted 89–195 ms, with gaps of 2.4–5.4 s. A press set the split for 165 ms and a release for 151 ms. With reduced motion, over 10 s with a press, neither ever set. Switching reduced motion off live brought glitches back. |
| Touch keeps today's behavior | keep | `hasTouch` + `isMobile` at 390x844: no cursor element exists, `html` keeps no class, its cursor is still the PNG, and a tap changes nothing. |

## What was tried

- Two fixed canvases, each its own stacking context at the top of the page. The fill is white under `mix-blend-mode: difference` and the outline is black and unblended. Both are drawn at device resolution, with each art pixel as 2×2 CSS px. That makes the blend reach the page, not a transparent wrapper.
- The color split draws red, green and blue copies into the fill canvas with `lighter` compositing. They sum to white where they overlap, so that part inverts as usual and the edges fringe by channel.
- The native cursor hides only once a mouse has moved: GlitchCursor puts `ev3-glitch-cursor` on `<html>`, and the CSS sets `cursor: none` under `(hover: hover) and (pointer: fine)`. The arrow shows where the target's computed cursor is `none`. This is checked when the target changes and after a press or release.

## Found

- Moving into a cross-origin art iframe (techtonic.ev3.art) gives the page no `pointerout`, nor any event at all, in Chromium; same-origin iframes do fire one. The arrow froze at the iframe's edge until a fallback was added: if moves stop for 50 ms and the point just ahead on the last move is an iframe, it hides. The cost: if you stop within ~6 px of an active iframe while moving toward it, the arrow hides until your next move.
- A DOM cursor is drawn one frame behind the hardware cursor by nature. The measurements above show no added cost, but they can't show the frame. That is what your check is for.
- Compute: two 40×54 CSS px canvases (60×81 device px at 1.5×). They redraw only on a glitch re-roll (every 40 ms for 80–200 ms) or a split, at about 170 rects × up to 3 passes. Each frame composites one small `difference` layer. Cost is negligible: measured +0.004 ms per move, frame pacing unchanged.
- Links keep the native hand, as they do today, and the arrow hides over them.

## Decisions

- Elevated: no event reaches the page when the pointer enters a cross-origin iframe. Chose the stopped-heading-into-an-iframe fallback (50 ms, 6 px), since the art pieces are cross-origin and the arrow otherwise freezes on their edge. Reverse: delete `checkIframeAhead` and its timer in `components/GlitchCursor.tsx`.
- Decided for you: menus (`cursor-default`) show the fake arrow too, not a native one beside it.
- Decided for you: the native cursor hides only after the first mouse move, so the PNG cursor shows until then and if the script never runs.
- Decided for you: two canvases, with the split composited inside the fill canvas, rather than DOM blocks and three blended layers.
- Decided for you: a glitch re-rolls its shifts and drops every 40 ms while it lasts.
- Decided for you: links keep their native hand.

## Asks

- none

## Not verified

- WebKit: Playwright's WebKit isn't installed here, and installing it is a download. Iframe hiding and the blend were checked in Chromium only.
- Feel and look: lag against the hardware pointer, how the glitches and split read, and the Classic salmon inversion. These are your check on the real machine.
- The iframe fallback with a real mouse in headed Chrome: synthetic CDP input may route boundary events differently from a hardware mouse.
- The dev server's port wasn't recorded for later sessions: this session's worktree isolation blocked writing `goodaf-port` under `.git/worktrees/`.

# Spike report: SCOTT-1083 Spike: idle cursor pixel-melt overlay

Verdict: keep, if one of the methods looks right to Scott. Every criterion I can measure passes, and only the look is left to judge.

## Keep or discard

| Criterion | Result | Evidence |
|---|---|---|
| After 3.33 s still, pixels near the cursor move outward in clumps and channels, the area widens, and movement dissolves them | keep | Chromium 1280x800, Noise and My Computer open, Background Live. All three methods reached `data-state=running` about 3.9 s after the last mouse move (3.33 s delay plus capture). The radius grew at the set 60 px/s (maze 576 → 703, flow 140 → 266, techtonic 141 → 268 between screenshots taken 2 s apart). After a mouse move, `dissolving` came right away, then `idle` with the canvas cleared after 2543, 2542 and 2563 ms (dissolve 2500 ms). |
| Panel changes the effect live, switches methods, Copy values pastes back | keep | With Hold on and Trigger now: growth 60 → 300, block 8 → 20 and maze → flow all showed in `data-uniforms`. The state stayed `running` with no new capture, and the radius then grew 305 px/s. Copy values gave JSON with all 15 keys. After Reset, pasting it into the box and pressing Apply gave back exactly the copied values. |
| Frame times with the effect running stay close to the effect off | keep | Chromium 1280x800, Background Live, Noise open, Apple M1 Max GPU. rAF over 5 s with the effect running: median 16.7 ms, p95 16.7 ms. With the setting Off: median 16.7 ms, p95 16.7 ms. The capture stall was 1145 ms the first time (snapdom loading and fonts embedding), then 223 to 463 ms. |
| Discard if no method looks right, or the capture misses enough to read as broken | not judged | Scott's eye. On the capture: a view of the capture alone (the page hidden under the overlay) showed the window chrome, the text, the taskbar, the dithered live wallpaper, the canvases of Maurer (p5 WebGL), DUET and Noise, and Techtonic's iframe as its still. Nothing came out blank. |

## What was tried

- Capture: `@zumer/snapdom` 3.10.0 captures `<main>` once at 1 px per CSS px, through a dynamic import on the client only. A `resolveNode` plugin swaps every iframe for its work's still: the piece's thumb when the iframe's title names a piece, else the work's still, else the window's gray.
- Sim: a WebGL2 ping-pong at one sim pixel per CSS pixel. Each moving pixel pulls from one step closer to the cursor, so content flows outward. Alpha marks pixels that have moved, so live content keeps playing through unmoved pixels. The noise is computed inline per pixel, and pixels outside the radius return early.
- Methods, sharing one shader: maze (each block steps along one of its two outward axes, a hash picking which), flow (the outward heading turned by up to ±deflect by a noise field, rounded to whole pixels per block) and techtonic (Techtonic's L/R/U/D mask cut down to the block's outward directions).
- Dissolve: in the output pass only. A moved pixel drops out where the Bayer value mixed with clump noise falls under a rising level. The sim freezes while it runs.
- Race: activity during the capture cancels it. Checked by moving the mouse while the state read `capturing`: the state went to `idle` and stayed there.

## Found

- The live wallpaper needed `preserveDrawingBuffer: true` to show up in the capture. p5 1.x WebGL canvases already default to it (Maurer's reads true).
- The first capture is slow (about 1.1 s) because snapdom loads and embeds the fonts. Later captures take 0.2 to 0.5 s.
- The pull model smears the content at the cursor itself, since the pixels nearest the center keep pulling from the far side. In flow this reads as a flat blob at the center.
- Sliders can't be tuned during a natural idle run without Hold: reaching the panel moves the mouse across the desktop, and that dissolves the effect.
- The panel is taller than the space above the taskbar at 800 px high, so its last rows scroll.
- If promoted: the panel, the Hold box, the two unused methods and the `data-*` debug attributes go, and the copied values become the defaults.

## Decisions

- Elevated: unmoved pixels show the live page, not a frozen copy. Chose alpha 0 for unmoved pixels so animations under the overlay keep playing. Reverse: write alpha 1 everywhere inside the mask.
- Decided for you: storage key `ev3-p95-idle-effect`, default On during the spike, row "Idle effect" under Background
- Decided for you: the panel's values persist under `ev3-p95-idle-melt-tune`, with Reset to the defaults
- Decided for you: starting values: a 3333 ms delay, a 40 px start radius, 60 px/s growth, a max radius of 100% of the diagonal, and a 2.5 s dissolve
- Decided for you: activity means pointer, wheel, key or touch on `window`; `(hover: none)` and reduced motion never start it; the tab being hidden pauses it
- Decided for you: the canvas exposes `data-state`, `data-uniforms`, `data-radius` and `data-capture-ms` for checking
- Decided for you: My Computer grows from 280 to 330 px tall for the fourth row
- Decided for you: noise is computed inline per pixel, with no block pre-pass
- Decided for you: a "Hold (ignore activity)" checkbox, and events inside the panel never count as activity
- Decided for you: the sim freezes while dissolving
- Decided for you: values paste back through a text box and Apply, since reading the clipboard prompts for permission

## Asks

- none

## Not verified

- How each method looks and moves, left to Scott's check.
- Frame times on a weaker GPU: the only measurement was on an M1 Max, where both runs hit the 60 Hz cap.
- Same-origin iframes (on being human, remember.exe) and the MediaWindow HTML pieces: the stand-in logic is the same as for Techtonic, but these weren't opened.
- Full check: a spike runs none (`tsc --noEmit` passed).

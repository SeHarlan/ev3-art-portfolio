# Spike report: SCOTT-1083 Spike: idle cursor pixel-melt overlay

Verdict: keep. Every row that can be measured passes on the code as it stands, and Scott tuned the effect through about twenty rounds to a design he called done. Whether it looks right is still his call.

## Keep or discard

| Criterion | Result | Evidence |
|---|---|---|
| After 3.33 s still, pixels near the cursor move outward in clumps and channels, the area widens, and movement dissolves them | keep | At Scott's request the delay is now 5 s and techtonic is the only method. Chromium 1280x800. `data-state=running` came 5280 ms after the last mouse move (the 5 s delay plus the capture). `data-radius` grew from 45 to 166 over 2 s, matching the 60 px/s growth. A mouse move gave `dissolving` at once, then `idle` with the canvas cleared 2965 ms later (250 ms release delay + 1.1 × 2500 ms life). No console errors. |
| Panel changes the effect live, switches methods, Copy values pastes back | keep | With Keep running on and Trigger now: growth went 60 → 300 and block 8 → 20 in `data-uniforms` while the state stayed `running`. The method switch is gone (Scott kept techtonic only). Copy values gave JSON with 20 keys, one per slider. After Reset, pasting it and pressing Apply gave back the copied values exactly. |
| Frame times with effect running close to effect off | keep | Chromium 1280x800, Apple M1 Max, rAF over 5 s. Idle run: median 16.7 ms, p95 16.7. Press held on the desktop: median 16.7, p95 33.4, worst 66.7. Setting Off: median 16.7, p95 16.7. The press run's p95 comes from snapdom recapturing 4 times a second on the main thread. A warm capture took 67 ms, and the first capture of a page load about 1.1 s. |
| Discard if no method looks right, or the capture misses enough to read as broken | not judged | Scott's eye. From execute's capture-only view: window chrome, text, the taskbar, the dithered live wallpaper and the p5/WebGL canvases all came through, and iframes came through as their stills. Nothing was blank. |

## What was tried

- Capture: `@zumer/snapdom` 3.10.0 captures `<main>` at 1 px per CSS px. A plugin swaps each iframe for its work's still.
- Sim: WebGL2 ping-pong at one sim px per CSS px. Each pixel pulls from one step closer to the focal point, wrapping at the edges. Unmoved pixels are transparent, so the live page keeps playing underneath.
- Methods: maze, flow and techtonic were built. Scott kept techtonic and the other two were removed.
- One effect, two triggers. The idle delay and a press on the desktop or a window's chrome start the same run.
  - The idle trigger widens its area by Growth.
  - A press holds Start radius, follows the pointer and recaptures at Captures/s.
  - Each trigger has its own Coverage (idle 0.5, press 0.6).
- Lives:
  - Every pixel moves while running, and lives wait for the release.
  - The 8-bit alpha holds each pixel's state. Levels 128–255 mean held, storing the pixel's age as a share of the run. Levels 1–127 mean released, storing the life it has left.
  - Pixels that came live together run out together, oldest first (Spawn stagger).
  - A press during a release catches only dead pixels.
- Release delay: lives start 250 ms after the release, and pixels keep moving meanwhile. This was tried at 1000, 600, 400 and 300 ms first.
- Area edge: blocks cut by noise and a hash (Edge rough, Edge block px), so a run opens in a ragged blocky shape, not a disc.
- Drop-out: execute's first pattern, a 1 px Bayer mixed with clump noise. Two other patterns were tried in turn and reverted at Scott's word: a scaled-up plain Bayer, then generated void-and-cluster blue noise. The dissolve went from 1500 to 500 ms.
- Art rule: the effect won't start while an img, video, iframe or canvas of at least 16 px a side shows in a window's content.
  - Minimized windows and selection windows (`data-work-selector`) don't count.
  - Art appearing mid-run releases the run with no release delay, so what's out dissolves naturally.
  - A per-pixel art mask came first. It was replaced because movement still showed over art and frames dropped.
- Live wallpaper: it settles while art is up. Nothing moves or falls, and every region heals back to the icon.
- Settings row renamed "Mouse glitches". The panel's saved tuning moved to a v2 key.

## Found

- The live wallpaper needed `preserveDrawingBuffer: true` to show in the capture.
- The first snapdom capture of a page load takes about 1.1 s (fonts embed). Later ones take 0.07 to 0.5 s. The main-thread recaptures during a press are the one visible cost (press p95 33 ms).
- Instant-vanish bug:
  - Cause: a tuning saved before Life existed (dissolve 2500 against a 2500 Life) hid about half the released pixels at once, in clump-noise shapes.
  - Fix: a released life now starts at or above the drop-out share, and the saved tuning moved to a new key.
  - A real build should version its stored params.
- A visually hidden 1 px thumbnail on work pages counted as art until the 16 px floor was added.
- Each state gets 127 levels of alpha. At 30 sim fps with a 2500 ms life, that is about 1.7 levels a step. Rounding is stochastic but shared by every pixel, so equal lives stay equal.
- If promoted:
  - These go: the panel, Keep running, the fps readout and the `data-*` debug attributes.
  - The tuned values become the defaults.
  - The wallpaper settle change carries SCOTT-1077's shader and engine with it.

## Decisions

- Elevated: unmoved pixels show the live page, not a frozen copy. Chose alpha 0 for unmoved pixels so animations under the overlay keep playing. Reverse: write alpha 1 everywhere inside the area.
- Elevated: the live wallpaper (SCOTT-1077, already on main) gets a settle mode while art is up. A `u_settle` uniform stops moves and falls and heals every region. It checks the shared `artShowing` every 250 ms. Chose this because Scott asked for the background movement to stop the same way, and it touches SCOTT-1077's shader and engine. Reverse: drop `u_settle` and the `settle` argument.
- Decided for you: setting key `ev3-p95-idle-effect`, default On during the spike. Only the label changed to "Mouse glitches".
- Decided for you: panel values persist under `ev3-p95-idle-melt-tune-v2`, with Reset. The old key is left unread.
- Decided for you: defaults are idle delay 5000 ms, start radius 40, growth 60 px/s, speed 1.5, life 2500 ms, release delay 250 ms, spawn stagger 0.6, dissolve 500 ms, clump 0.6 at 12 px, edge rough 0.6 at 16 px, coverage 0.5 (press 0.6), 4 captures/s.
- Decided for you: activity means pointer, wheel, key or touch on `window`. `(hover: none)` and reduced motion never start it, and a hidden tab pauses it.
- Decided for you: a press counts on the desktop, its icons and a window's title bar, buttons, frame and status row. It does not count on the taskbar, a window's content or its menu row.
- Decided for you: a press recaptures only while it runs, never overlapping. A press during a run carries on with no new capture.
- Decided for you: the effect ends at release delay + 1.1 lives after a release.
- Decided for you: the vanish causes were read from the code, not judged in the browser. Browser checks were limited to states, values and console errors, at Scott's word.
- Decided for you: art is checked every 250 ms while running. Only new starts are blocked.
- Decided for you: values paste back through a text box and Apply, since reading the clipboard prompts.
- Decided for you: My Computer grows from 280 to 330 px tall for the settings row.

## Asks

- none

## Not verified

- How it looks and moves: Scott's eye.
- Frame times on a weaker GPU. The only measurement was on an M1 Max, where the idle run hit the 60 Hz cap.
- Same-origin iframes (on being human, remember.exe) and the MediaWindow HTML pieces in the capture: the stand-in logic is shared, but these pages weren't opened.
- The wallpaper's settle and heal look: only `data-settle` was checked.
- Full check: a spike runs none (`tsc --noEmit` and `yarn test` passed at the last change).

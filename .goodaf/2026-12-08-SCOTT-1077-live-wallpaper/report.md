# Spike report: SCOTT-1077 Spike: live window wallpaper with Techtonic movement

Verdict: keep. All eight keep-or-discard rows passed in the browser. Every p5 and media window copied without blank frames, and dragging cost about 1% at p95.

## Changes after review (2026-12-09)

These were asked for after the first report. The table below is from the first pass, when the copy was stretched and Palette FX existed.

- **No more stretching.** An icon or still keeps its true aspect, centered and fitted to 80% of the desktop, with the plain color around it. Live media keeps its true aspect at the size it shows in its window, centered, with copies tiled out to the edges. Browser: Techtonic and Home show centered with a margin, and Noise and Maurer show centered and tiled.
- **Minimize keeps the background.** The wallpaper follows the top open window even when it's minimized, and keeps reading it: a minimized Maurer kept drawing, and the wallpaper kept copying it. Keys and the highlighted title bar still go to the visible windows. Taskbar minimize no longer sends the window to the bottom.
- **Less movement, more reset.** Blobs move half as often, the reset regions grow from 0.4 to 0.6, and those regions heal 1.5× faster.
- **Palette FX removed.** The palette treatment is always on. Settings now reads Group by, Color palette, Background.

## Keep or discard

Run in Playwright Chromium 158 (ANGLE Metal, Apple M1 Max) at 1280x800 against this worktree's dev server.

| Criterion | Result | Evidence |
|---|---|---|
| Active p5 piece or media item, stretched, moving in Techtonic blobs, healing toward the live window | keep | Ten sources, each screenshotted twice 2 s apart: Noise, DUET, Maurer, SomeDays (video), ITB (WEBGL), an R3MIX piece (WEBGL), GP, Sk3tch, a zeums image and a zeums video (cross-origin, read with CORS). None read back blank. Blobs moved between shots and reset regions matched the window's current frame. The share of pixels that changed over 2 s ran from 0.001 (DUET, flat colors) to 0.11 (Noise) and 0.30 (Maurer) |
| Switching windows resets to the new window | keep | Noise → My Computer: within 500 ms the whole background was My Computer's art, with nothing left of Noise |
| Iframe and text windows show their art | keep | Techtonic showed `techtonic.jpg`, Remember `remember-exe.jpg`, Home `static-icon.png` and My Computer `my-computer-icon.svg`, all stretched and moving. With every window closed there were 0 dialogs and the background was the plain `rgb(0, 128, 128)` |
| Four palettes match the icons; palette FX off shows the copy's own colors | keep | Classic was in full color and Monochrome in grayscale. 1-Bit B showed a 1 device px ordered dither (zoomed screenshot) and 1-Bit W pure black and white. With FX Off under 1-Bit W the copy was in color |
| New seed on reload; settings persist | keep | Three reloads gave three seeds, each with a different speed, shape scale, drift and pattern, and each looked visibly different. Plain and FX Off, set in Settings, survived a reload (buttons pressed, localStorage set) |
| Plain color brings back today's desktop | keep | With Plain there was no wallpaper canvas in the DOM. With only Settings open, rAF ran 0 times a second on Plain against 127 on Live |
| Reduced motion shows the still copy | keep | With `prefers-reduced-motion: reduce` emulated, two screenshots 2 s apart differed in 0.000 of pixels and showed the stretched, gray-themed copy |
| Desktop stays responsive | keep | A 3 s window drag, live vs plain, rAF interval p50 / p95 / max in ms. Noise: 8.2 / 8.6 / 9.8 vs 7.9 / 8.5 / 9.3. Maurer: 7.8 / 8.7 / 9.3 vs 7.8 / 8.6 / 10.3. SomeDays: 7.8 / 8.5 / 9.5 vs 7.9 / 8.4 / 9.0. Live p95 is about 1.01× plain, with no visible stutter |

## What was tried

- The Techtonic 2.0 movement was ported to plain WebGL2 in `lib/wallpaper/`: block-noise resets, the four-direction movement mask, the stepped texel shift, the variance oscillators and the seeded parameters. `initColor` is now a read of the live source, so reset regions heal back to the window.
- The source is the active window's largest visible canvas, video or image, uploaded once per 30 fps sim step. In Chromium this read p5's WEBGL canvases without `preserveDrawingBuffer` and without touching any sketch.
- `crossOrigin="anonymous"` was added to MediaWindow's own `<img>` and `<video>`. The blob host's `access-control-allow-origin: *` makes them readable.
- A palette pass runs at device pixels: unchanged, luma gray, or an 8×8 Bayer dither.
- At first, movement looked almost still on load. The variance oscillators start in a trough at t = 0, so the clock now starts at 33 s, as Techtonic's does.
- In dev, the canvas failed with "shader compile failed": React's StrictMode remount reused a canvas whose context had been lost. Dispose no longer calls `loseContext`.

## Found

- The discard risk didn't happen in Chromium: no p5 WEBGL canvas read back blank. Safari and Firefox weren't tried, and they are where `preserveDrawingBuffer` behavior differs most.
- How much movement shows depends on the art. Flat-color pieces such as DUET barely look like they move, because displaced pixels match their neighbors. A real build may want stronger settings for low-detail sources.
- In the 1-Bit palettes the gallery selectors' thumbnails are dithered canvases. Until a piece opens, the wallpaper copies the thumbnail grid. When the piece opens in the same window, the copy heals over to it gradually instead of resetting.
- Cost is small on this machine: the sim runs at half CSS resolution and 30 fps, and the output pass at device pixels.
- Cross-origin iframes (Techtonic, Remember) can only show their art without `getDisplayMedia`, as planned.

## Decisions

- Elevated: the size of the sim grid. Chose half the desktop's CSS size (2 CSS px blocks) over full size, which costs 4× the sim work. Drag p95 stayed within 1.01× of plain. Reverse: set `CSS_PX_PER_SIM_PX` to 1 in `lib/wallpaper/engine.ts`.
- Elevated: what happens when a window's media element changes but the active window doesn't, as when a gallery thumb becomes the opened piece. Chose to let it heal in through the reset regions rather than fully resetting, because the spec only calls for a reset when the window changes. Reverse: set `pendingReset` when `largestMedia` returns a different element.
- Elevated: "stay active" when minimized is applied to the wallpaper only. Keys and the title-bar highlight still skip a minimized window, so an invisible window never takes keys. Reverse: drive the wallpaper from `activeWindow` again.
- Elevated: a capture's "true" size is the size it's laid out at in its window, not its pixel resolution, which is doubled for p5 at pixel density 2. Reverse: `mediaLayout` in `components/Wallpaper.tsx`.
- Elevated: the icon margin (80%) and the movement and reset odds (0.5×, 0.6, 1.5×) are taste values. Reverse: `ART_SCALE` in `components/Wallpaper.tsx`; `MOVEMENT_CHANCE`, `RESET_THRESHOLD` and `RESET_EDGE_CHANCE` in `lib/wallpaper/engine.ts`.
- Decided for you: the storage key is `ev3-p95-wallpaper` (live / plain).
- Decided for you: the row is labeled "Background" (Live / Plain).
- Decided for you: the source is the largest visible canvas, video or image by area. Text and iframe windows use the work's still, else the window's icon.
- Decided for you: Sk3tch counts as a canvas window.
- Decided for you: the seed is random on each load and can't be seen or set.
- Decided for you: the sim clock starts at 33 s.
- Decided for you: dispose keeps the GL context.
- Decided for you: the canvas carries `data-params` and `data-source` attributes for checking. Drop them in a real build.
- Decided for you: the Settings window is 280 px tall, up from 230.
- Decided for you: media under 64×64 CSS px is ignored, and the source is re-picked every 15 sim frames.
- Decided for you: `crossOrigin` goes on MediaWindow's own media, not on hidden copies.

## Asks

- none

## Not verified

- After the 2026-12-09 changes, the drag timing, reduced motion and 1-Bit dither weren't measured again. Those code paths didn't change, but the layout uniform is new in the sim pass.
- How much less the blobs move wasn't measured. The share of changed pixels also counts healing toward a live source, so it can't separate the two.
- Row 6 wasn't compared pixel for pixel with main's desktop. It's argued from the DOM: on Plain the component renders nothing, so `#window-container`'s own color shows.
- The art windows' own frame rate during the drag wasn't measured apart from the desktop's rAF intervals.
- Only Chromium was tested, on one fast GPU at DPR 1 and 120 Hz. Safari, Firefox, Retina DPR 2 and low-end GPUs weren't tried.
- `yarn build` wasn't run. A spike skips the full check, and the build would share `.next` with the running dev server. `yarn test` (92/92) and `npx tsc --noEmit` (exit 0) pass.

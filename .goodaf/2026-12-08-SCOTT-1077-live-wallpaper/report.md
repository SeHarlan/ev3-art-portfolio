# Spike report: SCOTT-1077 Spike: live window wallpaper with Techtonic movement

Verdict: keep, as an icon wallpaper. The live window copy worked, but after seeing it the user dropped it. The desktop now shows the top window's icon, large and centered, moved and healed by the Techtonic engine.

## What the desktop does now

- The background is the top open window's icon: a folder window shows the folder icon, and a collection window shows its collection icon. A minimized window counts, so minimizing keeps its background. With no window open, the plain color shows.
- The icon is the original file, centered at the largest whole-number scale that fits in 80% of the desktop. It's scaled with nearest neighbor and aligned to the pixel grid, so every icon pixel is the same size. On a 1280x800 screen, a 32 px icon gets 19×, and a 192 px icon gets 3×. Maurer's 1000 px logo is larger than the space, so it shrinks to fit.
- Techtonic's movement runs over it. Blobs move half as often as in Techtonic, the reset regions are bigger (0.6 against Techtonic's 0.4), and they heal 1.5× faster.
- The palette treatment is always on: Classic unchanged, Monochrome gray, and both 1-Bit palettes an 8×8 Bayer dither.
- In My Computer, the rows are Group by, Color palette, then Background (Live / Plain). Both settings persist. Reduced motion shows the still icon.

## Keep or discard

The first pass (2026-12-08) judged the live window copy. The table keeps those results. Rows marked "superseded" describe behavior that has since been removed.

| Criterion | Result | Evidence |
|---|---|---|
| Active p5 piece or media item, stretched, moving in Techtonic blobs, healing toward the live window | keep, superseded | Ten sources copied with no blank frames, including the WEBGL p5 canvases and a cross-origin zeums video. The live copy was later removed at the user's request |
| Switching windows resets to the new window | keep | First pass: Noise → My Computer filled the whole background within 500 ms. Now: Noise, Maurer, Techtonic, Home, My Computer, Find and the 2024 folder each showed their own icon |
| Iframe and text windows show their art | keep | Every window now shows its icon. With every window closed, the plain `rgb(0, 128, 128)` showed |
| Four palettes match the icons; palette FX off shows the copy's own colors | keep, FX part superseded | All four palettes matched in the first pass. Palette FX was later removed at the user's request |
| New seed on reload; settings persist | keep | Three reloads gave three different movements, and Plain survived a reload |
| Plain color brings back today's desktop | keep | On Plain there's no canvas, and rAF runs 0 times a second against 127 on Live |
| Reduced motion shows the still copy | keep | First pass: identical over 2 s. Now: the still My Computer icon showed, in even 19 px steps |
| Desktop stays responsive | keep | A 3 s drag of Maurer, rAF interval live vs plain. With the sim at full resolution: p50 8.2 vs 8.0 ms, p95 8.7 vs 8.6 ms, max 9.3 vs 9.4 ms. The first pass was within the same 1% |

## What was tried

- Techtonic 2.0's movement, ported to plain WebGL2 in `lib/wallpaper/`, with resets that heal back to a source texture.
- A live copy of the active window's canvas, video or image: first stretched, then centered at its true size with tiled copies around it. It worked in Chromium, but was dropped for the icon.
- Keeping a minimized window as the source: its canvas keeps drawing while it fades out, so it never needed pushing off screen.
- Whole-number icon scaling. With the sim at half resolution, a whole-number scale left most icons small, so the sim now runs at full CSS size.

## Found

- No p5 WEBGL canvas read back blank in Chromium. That would matter if live capture ever comes back; Safari and Firefox weren't tried.
- A copy of flat-color art (DUET) barely shows the movement. The icons have more edges, so the movement reads better on them.
- Several sources don't animate on their own: Noise draws once, SomeDays doesn't autoplay, and DUET waits for input.

## Decisions

- Elevated (your ask): live capture removed, and the source is always `iconFor(window)`. Reverse: restore `components/Wallpaper.tsx` and `components/MediaWindow.tsx` from `7548b20`.
- Elevated: "crisp" means a whole-number scale on the pixel grid, with the sim at full CSS size (`CSS_PX_PER_SIM_PX` 1). An icon larger than the space shrinks with nearest neighbor. Reverse: `iconSize` in `components/Wallpaper.tsx`.
- Elevated (your ask): a minimized window stays the wallpaper's source, but keys and the title-bar highlight still go to the visible windows, so an invisible window never takes keys. Taskbar minimize no longer sends the window to the bottom. Reverse: drive the wallpaper from `activeWindow`, and restore the `unshift` in `components/Footer.tsx`.
- Elevated: taste values. The icon fills 80% of the desktop (`ICON_SCALE`). Movement is 0.5× (`MOVEMENT_CHANCE`), the reset threshold is 0.6 (`RESET_THRESHOLD`), and healing is 1.5× (`RESET_EDGE_CHANCE`).
- Decided for you: "original version" means the icon file itself, still with the palette treatment.
- Decided for you: with no window open, the plain color shows.
- Decided for you: the storage key is `ev3-p95-wallpaper` (live / plain), labeled "Background".
- Decided for you: the seed is random on each load and can't be seen or set.
- Decided for you: the clock starts at 33 s.
- Decided for you: dispose keeps the GL context.
- Decided for you: the canvas carries `data-params` and `data-source` for checking.
- Decided for you: the Settings window is 280 px tall.

## Asks

- none

## Not verified

- The 1-Bit dither and gray on icons (the output pass didn't change).
- Plain wasn't compared pixel for pixel with main's desktop.
- Only Chromium at DPR 1 was tested.
- `yarn build` wasn't run (a spike skips the full check).

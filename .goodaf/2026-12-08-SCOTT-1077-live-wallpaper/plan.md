# Plan: SCOTT-1077 Spike: live window wallpaper with Techtonic movement

Tier: Standard · spike
Branch: goodaf/SCOTT-1077-live-wallpaper · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1077-live-wallpaper
Tags: visual: the wallpaper canvas and shaders, the two My Computer rows

## Approach

A new full-size WebGL2 `<canvas>` sits in `#window-container` (`components/Desktop.tsx`), behind `Icons` and every window, with `pointer-events: none`. The container's `bg-windowsBG` stays as the plain color underneath, so the wallpaper can draw nothing and the desktop looks exactly as it does today. The wallpaper reads `activeWindow` from `useWindowsContext` (`activeWindowOf`, `context/WindowsProvider.tsx`). It finds that window's element through its `role="dialog"` + `aria-labelledby={titleId(windowKey)}` (`components/Window.tsx`) and picks its largest visible `canvas`, `video` or `img` as the source. That source is uploaded as a texture every frame, the portal, and stretched to the full canvas without keeping aspect. Iframe-only and text windows fall back to their art: the window icon from `ICONS` (`data/windows.ts`), or the work's thumb via `workByWindowKey` (`data/works.ts`) when it has one. With no art, or no active window, nothing is drawn.

The movement is ported from Techtonic engine 2.0, vanilla WebGL2, in `/Users/scottharlan/Scottys art/Techtonic/packages/techtonic/src/engine/`. Read these:
- `shaders/main.frag` sections 2 and 4 (movement) and the reset decision.
- `shaders/movementShape.frag` (the four-direction blob mask).
- `shaders/blockNoise.frag`, R channel only (the reset noise).
- `shaders/chunks/blockNoiseDomain.glsl`.
- `renderer.ts`: `renderNoisePasses`, `drawSimPass`, `blockGridFor`, and the ping-pong FBO setup.
- `variance.ts`, for threshold breathing.
- `parameters.ts`: `xmur3`/`mulberry32`, plus the movement and reset parameter ranges.

The port makes `initColor` a read of the source texture at the pixel's original position. Reset regions then heal back to the live window, and a full reset (when `activeWindow` changes) copies the source into the feedback. Everything that only builds `initColor` stays behind: section 5's paints, black holes, gems, palette static, hue and resolve, bloom, title mode and freeze. A fresh random seed on each page load picks the movement parameters from Techtonic's own ranges. The palette treatment is a final output pass in the shader:
- `win95`: unchanged.
- `gray`: luma with `LUMA_WEIGHTS` (`data/dither.ts`).
- `bw` and `bw-dark`: the 8×8 Bayer dither to pure black and white at device pixels, matching `ditherPixels`, not inverted for `bw-dark`, as the art icons are.

The palette FX setting skips that pass. Both settings follow the `groupBy` pattern in `WindowsProvider` (state, a localStorage key, an `isX` guard), and show as `OptionRow`s in `components/windows/Settings.tsx` below Group by.

- Research: drawing a same-origin `canvas`/`video`/`img` into WebGL is prompt-free in every browser. A cross-origin `img`/`video` taints unless it is loaded with `crossOrigin="anonymous"` and the host sends CORS headers. The media blob host sends `access-control-allow-origin: *` (curl, 2026-12-08). Cross-origin iframe pixels are only reachable through `getDisplayMedia` tab capture, which prompts on every visit and works in desktop Chrome and Edge only (https://w3c.github.io/mediacapture-screen-share/, https://developer.chrome.com/docs/web-platform/element-capture, checked 2026-12-08); the user chose not to use it. Chrome 157's HTML-in-canvas excludes cross-origin iframe content.

## Watch for

- Source capture of WebGL p5 canvases (Maurer in shader mode; SomeDays and ITB draw through WEBGL graphics): without `preserveDrawingBuffer`, the drawing buffer can read back blank outside the frame that drew it. Check every p5 window in the browser. If one is blank, try uploading in the same rAF tick after p5 draws, before patching any sketch. This is the spike's discard criterion, so record what you find.
- `components/MediaWindow.tsx`: its `<img>`/`<video>` load without `crossOrigin`, so uploading them throws a SecurityError. Give the uploaded source `crossOrigin="anonymous"`, on the element itself or as a hidden copy of the same `src`; the hidden copy would drift out of sync for video. Its `next/image` path and local `/images/thumbs` are same-origin.
- Upload failures: one window that throws (tainted, not yet loaded, zero size) must not stop the loop. Fall back to the window's art.
- Sim vs output resolution: the feedback stays NEAREST-filtered, as Techtonic's does, at a sim size that keeps frame time low. The palette pass runs at device pixels, so the Bayer dots are 1 device px, as `DitheredIcon` does.
- Techtonic's GLSL uses `#include` (vite-plugin-glsl) and GLSL ES 3.00 (`pcg3d` needs `uvec3`). Inline the chunks into strings; nothing in this repo loads `.glsl` that way.
- Hydration: the settings default on the server and load from localStorage in an effect, as `groupBy` does. Read `prefers-reduced-motion` on the client only.
- Lifecycle: pause the loop while the tab is hidden, and release the GL context on unmount. When the window list changes, close or minimize, drop the stale source element.
- `Settings.tsx`: the window's `initSize` height of 230 may clip two more rows. Grow it if it does.

## Keep or discard (spike, in place of Acceptance checks)

| Criterion (the ticket's line, in a few words) | How it's judged |
|---|---|
| Active p5 piece or media item, stretched, moving in Techtonic blobs, healing toward the live window | Browser check at 1280x800 in Chrome (Playwright Chromium), on this worktree's dev server. Open Noise, DUET, Maurer, SomeDays, ITB, a R3MIX and a STEV3 piece, Sk3tch, one zeums image and one zeums video, each in turn as the active window. Screenshot the desktop twice about 2 s apart. Keep: each shows the window's content stretched behind the icons, with blobs displaced between shots and regions matching the window's current frame |
| Switching windows resets to the new window | Same session: activate one window, then another. Keep: within a second the whole background is the new window's content, with no leftover of the old one outside moving blobs |
| Iframe and text windows show their art | Activate Techtonic, Remember, Home and My Computer. Keep: each shows its icon or thumb stretched and moving. With every window closed, the plain color |
| Four palettes match the icons; palette FX off shows the copy's own colors | Switch Color palette through all four, then turn palette FX off. Keep: Classic in full color; Monochrome gray; both 1-Bit palettes pure black and white with an ordered dither at device px (zoomed screenshot); FX off is in color under every palette |
| New seed on reload; settings persist | Reload three times and screenshot. Keep: blob size, speed or coverage visibly differ, and both settings come back as left |
| Plain color brings back today's desktop | Background → plain color. Keep: a screenshot matches main's desktop at the same state, and no wallpaper canvas is drawing (no rAF loop running) |
| Reduced motion shows the still copy | Emulate `prefers-reduced-motion: reduce`. Keep: two screenshots 2 s apart are identical and show the stretched, themed copy |
| Desktop stays responsive | Drag a window for about 3 s over a running p5 piece, measuring rAF intervals, with the background live and then plain, on the same machine. Keep: the live p95 interval is within about 1.5× of plain and the art windows' own animation doesn't visibly drop. Report both numbers. Discard if it visibly stutters |

## Hard rules

- Full check: `yarn test`, `npx tsc --noEmit` and `yarn build`; lint: none in this repo (`next lint` starts interactive setup).
- No new dependencies: plain WebGL2, as Techtonic is.
- Don't touch the Techtonic repo. Read it only.
- Never use `getDisplayMedia` or any capture prompt.

## Progress

- 2026-12-08 plan written
- 2026-12-08 live wallpaper built: Background and Palette FX settings, the Techtonic movement port (lib/wallpaper), the Wallpaper canvas in Desktop, crossOrigin on MediaWindow media; checks —
- 2026-12-08 fixes from the browser check: the sim clock starts at 33 s as Techtonic's does (the variance oscillators sit in a trough at 0, so movement looked near still), dispose keeps the GL context (React's dev double-mount reused the canvas and failed with "shader compile failed"), data-params and data-source on the canvas for checking; yarn test 92/92, tsc 0
- 2026-12-08 keep-or-discard judged in Playwright Chromium 158 (ANGLE Metal, M1 Max), 1280x800: rows 1–8 keep. Row 1: all ten sources read back non-blank (Noise, DUET, Maurer, SomeDays video, ITB, R3MIX piece, GP, Sk3tch, a zeums img, a zeums video), blobs moved and healed. Row 2: Noise → My Computer filled within 500 ms. Row 3: Techtonic, Remember, Home and My Computer showed their art; every window closed showed rgb(0,128,128). Row 4: four palettes as specified, FX off in color. Row 5: three reloads, three seeds; Plain and FX Off came back. Row 6: Plain has no canvas, rAF/s 0 vs 127 live. Row 7: reduced motion, 0.000 changed over 2 s. Row 8: drag p95 live 8.6/8.7/8.5 ms vs plain 8.5/8.6/8.4 ms (Noise, Maurer, SomeDays)
- 2026-12-08 spike report written: verdict keep
- 2026-12-09 changes from the user's look at the report: no more stretching (art centered at its true aspect in 80% of the desktop, live media centered at its on-screen size and tiled to the edges); a minimized window stays the wallpaper's source and keeps being read; blobs move half as often and reset regions grow (0.4 → 0.6) and heal 1.5× faster; Palette FX removed (always on); Group by moved to the top of My Computer. Browser: Techtonic and Home art centered with the plain color around; Noise and Maurer tiled; minimized Noise keeps data-source "canvas" and the wallpaper keeps moving (0.039 changed over 3 s); minimized Maurer's canvas keeps drawing; Settings rows Group by, Color palette, Background; yarn test pass, tsc 0
- 2026-12-09 live capture removed at the user's ask: the wallpaper is always the top open window's icon (`iconFor`: a folder's folder icon, a collection's own icon, minimized windows included), centered at the largest whole-number scale that fits 80% of the desktop, nearest-neighbor, on the sim pixel grid; sim now at full CSS size; MediaWindow's crossOrigin reverted to main. Browser: Noise, Maurer, Techtonic, Home, My Computer, Find and the 2024 folder each showed their icon, kept after minimizing; My Computer's 32 px icon ran in 19 px steps on a 762 px desktop; tsc 0
- 2026-12-09 a close click no longer brings its window to the front first (the wallpaper flashed the closing window's icon): `changeOrder` in `components/Window.tsx` skips pointerdown and focus on the close button. Browser: a 200 ms click on Close Welcome behind Find left Welcome's z-index at 5 until it closed; a 200 ms click on Maximize Welcome still raised it 5 → 6; yarn test pass, tsc 0

## Decisions

- Normal: storage keys `ev3-p95-wallpaper` (values `live` | `plain`, default `live`) and `ev3-p95-palette-fx` (`on` | `off`, default `on`), alongside `ev3-p95-theme` and `ev3-p95-group-by`. Reverse: rename the keys.
- Normal: row labels "Background" (Live / Plain) and "Palette FX" (On / Off). Reverse: change the labels.
- Normal: the source is the active window's largest visible `canvas`, `video` or `img`, found by area; text and iframe windows use the work thumb when there is one, else the window icon. Reverse: change the selection rule.
- Normal: Sk3tch's window draws to its own canvas, so it counts as a canvas window, not a text window. Reverse: treat it as art-only.
- Normal: the seed is random per load and not shown or settable. Reverse: expose it.
- Elevated: the sim runs at half the desktop's CSS size (`CSS_PX_PER_SIM_PX = 2`, `lib/wallpaper/engine.ts`), so blob edges are 2 CSS px blocks; options were 1 (sharper, 4× the sim work) or 2. Chose 2 for frame time; drag p95 stayed within 1.01× of plain. Reverse: set the constant to 1.
- Elevated: when the active window's media element changes without the window changing (a gallery thumb → the opened piece), the copy heals toward the new source through the reset regions instead of a full reset; the spec only says reset on a window change. Reverse: set `pendingReset = true` when `largestMedia` returns a different element.
- Normal: the sim clock starts at 33 s (`START_SECONDS`), as Techtonic's does, so the variance oscillators aren't in their trough on load. Reverse: start at 0.
- Normal: `dispose` doesn't call `loseContext`; React's dev double-mount reuses the canvas and a lost context can't be restored synchronously. Reverse: call it on unmount outside StrictMode.
- Normal: the canvas carries `data-params` (the seeded draw) and `data-source` (what it copies) for checking in the browser. Reverse: drop the two assignments in `components/Wallpaper.tsx`.
- Normal: Settings window `initSize` height 230 → 330 so the four rows fit. Reverse: set it back.
- Normal: media under 64×64 CSS px isn't a source, and the source is re-picked every 15 sim frames. Reverse: `MIN_SOURCE_AREA`, `PICK_EVERY_FRAMES` in `components/Wallpaper.tsx`.
- Normal: `crossOrigin="anonymous"` sits on MediaWindow's own `<img>` and `<video>`, not a hidden copy, so video stays in sync. Reverse: remove the attribute.
- Elevated (user's ask, 2026-12-09): "let a minimized window stay active so its background doesn't go away". The wallpaper follows the top open window, minimized included, while `activeWindow` (title highlight, keys to p5 sketches) still skips minimized windows, so keys don't go to an invisible window. The taskbar's minimize no longer moves the window to the bottom of the order. The window still fades in place: its canvas keeps drawing, so it isn't pushed off screen. Reverse: drive the wallpaper from `activeWindow` again and restore the `unshift` in `components/Footer.tsx`.
- Elevated: "true capture" is the media's size as laid out in its window (`clientWidth`/`clientHeight` at its own aspect), fitted to the desktop when larger; the other reading was its pixel resolution, which for p5 canvases at pixel density 2 doubles it. Reverse: `mediaLayout` in `components/Wallpaper.tsx`.
- Elevated: icon margin is 80% of the desktop (`ART_SCALE`). Reverse: change the constant.
- Elevated: "less movement, more reset" as `MOVEMENT_CHANCE` 0.5 on every movement threshold, `RESET_THRESHOLD` 0.4 → 0.6, `RESET_EDGE_CHANCE` 1.5 on the heal rate (`lib/wallpaper/engine.ts`). Reverse: set them to 1, 0.4, 1.
- Normal (user's ask): Palette FX removed with its state, storage key and row; the treatment always follows the palette. Settings rows now Group by, Color palette, Background; window height 280. Reverse: revert this commit's `WindowsProvider` and `Settings` changes.
- Normal: a media element counts as visible unless display none, visibility hidden, or faded to 0 between it and its window; the window's own fade doesn't count. Reverse: `visibleIn` in `components/Wallpaper.tsx`.
- Elevated (user's ask, 2026-12-09): live capture dropped; the source is always the window's icon from `iconFor`, so the capture, tiling, `crossOrigin` and visibility decisions above no longer apply. Reverse: restore `components/Wallpaper.tsx` and `components/MediaWindow.tsx` from 7548b20.
- Elevated: "crisp pixels" as a whole-number scale (each icon pixel the same number of screen pixels) and the sim at full CSS size (`CSS_PX_PER_SIM_PX` 2 → 1), since at half size a whole-number scale would have left most icons small. An icon larger than 80% of the desktop (Maurer's 1000 px logo) shrinks by nearest neighbor instead. Reverse: `iconSize` in `components/Wallpaper.tsx`, the constant in `lib/wallpaper/engine.ts`.
- Normal: "original version" read as the icon file itself at its own resolution, with the palette pass still on (the palette treatment is always on since Palette FX was removed). Reverse: skip the output pass's palette modes.
- Normal: with no window open, the plain color shows, as before. Reverse: keep the last icon in `components/Wallpaper.tsx`.

## Parked asks

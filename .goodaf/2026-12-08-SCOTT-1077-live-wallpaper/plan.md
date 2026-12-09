# Plan: SCOTT-1077 Spike: live window wallpaper with Techtonic movement

Tier: Standard
Branch: goodaf/SCOTT-1077-live-wallpaper · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1077-live-wallpaper
Tags: visual: the wallpaper canvas and shaders (`components/Wallpaper.tsx`, `lib/wallpaper/`), the Background row

## Approach

A full-size WebGL2 `<canvas>` (`components/Wallpaper.tsx`) sits in `#window-container` (`components/Desktop.tsx`), behind `Icons` and every window, over the container's plain `bg-windowsBG`, so drawing nothing shows today's desktop. Its source is the top open window's icon, minimized included: the last open key in `orderList`, through `iconFor` (`data/groups.ts`), centered by `iconSize`. This is deliberately not `activeWindowOf`, which skips minimized windows for keys and the title highlight. The movement is Techtonic engine 2.0's, ported to `lib/wallpaper/` (engine, shaders, params) from `/Users/scottharlan/Scottys art/Techtonic/packages/techtonic/src/engine/` (`shaders/main.frag` sections 2 and 4, `movementShape.frag`, `blockNoise.frag`, `renderer.ts`, `variance.ts`, `parameters.ts`). Its `initColor` reads the icon texture, so reset regions heal back to the icon, and a new top window is a full reset. The palette treatment is the shader's output pass: `win95` unchanged, `gray` with `LUMA_WEIGHTS` (`data/dither.ts`), `bw` and `bw-dark` the 8×8 Bayer dither at device pixels matching `ditherPixels`. The Background setting follows the `groupBy` pattern in `WindowsProvider` and is an `OptionRow` in `components/windows/Settings.tsx`. The spike built all of this; the acceptance checks below are what's left.

## Watch for

- Sim vs output resolution: the sim runs at full CSS size (`CSS_PX_PER_SIM_PX` 1, NEAREST), the palette pass at device pixels. The spike only ran at DPR 1. At DPR 2, check that icon pixels stay even and 1-Bit dots are 1 device px.
- The gray and 1-Bit passes were never checked on icons once the source became the icon (the report's Not verified).
- Plain was never compared with main pixel for pixel. Run main's dev server on its own port for check 4.
- Hydration: the setting defaults on the server and loads from localStorage in an effect, as `groupBy` does. Read `prefers-reduced-motion` on the client only.
- Lifecycle: the loop pauses while the tab is hidden; `dispose` keeps the GL context (Decisions). A lost WebGL context leaves the canvas blank over the plain color, which is fine, but it mustn't throw or log every frame.
- Leftovers from live capture: `UploadResult`'s `unreadable` path in `lib/wallpaper/engine.ts`, and comments that call it a spike or a "live copy of the top window" (`components/Wallpaper.tsx`, the `wallpaper` doc in `context/WindowsProvider.tsx`, the `lib/wallpaper/*` headers). Drop what an icon can't hit, and make the comments describe the icon wallpaper.
- Untested behavior, by `execute`'s lean test rules: `iconSize` (whole-number scale, shrinks when larger than 80%) is pure and gets a unit test. `changeOrder` ignoring the close button (`components/Window.tsx`) gets one beside the SCOTT-1055 focus tests in `components/windows/windows.test.tsx`. Nothing else needs a new test.
- `components/Footer.tsx`: taskbar minimize now returns without reordering. Check that restore still brings each window to the top and makes it active.
- `.playwright-mcp/` stays uncommitted (the user's answer): never `git add -A` or `git add .`.
- Browsers: execute checks Chromium only (the user's answer). Safari and Firefox are the user's own check.

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Top window's icon, whole-number scale in 80%, moving and healing; resets on a new top window; no flash on close; new seed per reload; plain color with none open | `rm -rf node_modules/.cache/test-build && npx tsc -p tsconfig.test.json && node node_modules/.cache/test-build/components/windows/windows.test.js`, then a browser check at 1280x800 on this worktree's dev server, Background Live. Open Noise, Maurer, the 2024 folder and My Computer in turn, screenshotting twice 2 s apart. Minimize the top one. Click Close on a window behind another. Reload three times. Close every window | Tests pass. `data-source` on the canvas is the top window's icon each time, centered at a whole-number scale (Maurer's 1000 px logo shrunk to fit), with blobs moved between shots. Minimizing keeps it. `data-source` never becomes the closing window's icon. `data-params` differs on each reload. With all closed, `rgb(0, 128, 128)` | new tests for `iconSize` and the close-button `changeOrder`, in `components/windows/windows.test.tsx` (untested logic); browser check |
| 2 | Palette treatment as the icons, at DPR 1 and 2; reduced motion still | Browser check: My Computer on top, each of the four palettes at DPR 1 and then DPR 2, with a zoomed screenshot of the icon. Then emulate `prefers-reduced-motion: reduce` and take two screenshots 2 s apart | Classic in color; Monochrome gray; both 1-Bit pure black and white, ordered dither in 1-device-px dots; icon pixels even at both DPRs. The reduced-motion shots are identical and show the themed icon | browser check |
| 3 | Rows Group by, Color palette, Background; persists; Plain stops the loop | Browser check: open My Computer and read the rows. Set Plain and reload. Count rAF calls per second on Plain and on Live | Rows in that order, Background Live by default. Plain survives the reload with no wallpaper canvas, and rAF runs 0/s on Plain against about 60+ on Live | browser check |
| 4 | Must stay the same: Plain matches main; keys and highlight skip minimized windows; taskbar minimize and restore | `node node_modules/.cache/test-build/components/windows/windows.test.js` (after check 1's build), then a browser check: the same window state on this worktree on Plain and on main's dev server on its own port, screenshotted. Then minimize the top window from the taskbar and press a key, and restore every open window from the taskbar | The SCOTT-1055 `activeWindowOf` tests pass. The two screenshots match pixel for pixel. The title highlight and keys go to the next visible window. Each restored window comes to the top and becomes active | existing tests `components/windows/windows.test.tsx`; browser check |
| 5 | Budget: drag p95 on Live within 1.2× of Plain | Browser check at 1280x800: drag a window for 3 s over running Maurer, recording rAF intervals, on Live and then on Plain, same machine | Live p95 ≤ 1.2× Plain p95. Report both | browser check |

## Hard rules

- Full check: `yarn test`, `npx tsc --noEmit` and `yarn build`; lint: none in this repo (`next lint` starts interactive setup).
- No new dependencies: plain WebGL2, as Techtonic is.
- Don't touch the Techtonic repo. Read it only.

## Progress

- 2026-12-08 plan written
- 2026-12-08 live wallpaper built: Background and Palette FX settings, the Techtonic movement port (lib/wallpaper), the Wallpaper canvas in Desktop, crossOrigin on MediaWindow media; checks —
- 2026-12-08 fixes from the browser check: the sim clock starts at 33 s as Techtonic's does (the variance oscillators sit in a trough at 0, so movement looked near still), dispose keeps the GL context (React's dev double-mount reused the canvas and failed with "shader compile failed"), data-params and data-source on the canvas for checking; yarn test 92/92, tsc 0
- 2026-12-08 keep-or-discard judged in Playwright Chromium 158 (ANGLE Metal, M1 Max), 1280x800: rows 1–8 keep. Row 1: all ten sources read back non-blank (Noise, DUET, Maurer, SomeDays video, ITB, R3MIX piece, GP, Sk3tch, a zeums img, a zeums video), blobs moved and healed. Row 2: Noise → My Computer filled within 500 ms. Row 3: Techtonic, Remember, Home and My Computer showed their art; every window closed showed rgb(0,128,128). Row 4: four palettes as specified, FX off in color. Row 5: three reloads, three seeds; Plain and FX Off came back. Row 6: Plain has no canvas, rAF/s 0 vs 127 live. Row 7: reduced motion, 0.000 changed over 2 s. Row 8: drag p95 live 8.6/8.7/8.5 ms vs plain 8.5/8.6/8.4 ms (Noise, Maurer, SomeDays)
- 2026-12-08 spike report written: verdict keep
- 2026-12-09 changes from the user's look at the report: no more stretching (art centered at its true aspect in 80% of the desktop, live media centered at its on-screen size and tiled to the edges); a minimized window stays the wallpaper's source and keeps being read; blobs move half as often and reset regions grow (0.4 → 0.6) and heal 1.5× faster; Palette FX removed (always on); Group by moved to the top of My Computer. Browser: Techtonic and Home art centered with the plain color around; Noise and Maurer tiled; minimized Noise keeps data-source "canvas" and the wallpaper keeps moving (0.039 changed over 3 s); minimized Maurer's canvas keeps drawing; Settings rows Group by, Color palette, Background; yarn test pass, tsc 0
- 2026-12-09 live capture removed at the user's ask: the wallpaper is always the top open window's icon (`iconFor`: a folder's folder icon, a collection's own icon, minimized windows included), centered at the largest whole-number scale that fits 80% of the desktop, nearest-neighbor, on the sim pixel grid; sim now at full CSS size; MediaWindow's crossOrigin reverted to main. Browser: Noise, Maurer, Techtonic, Home, My Computer, Find and the 2024 folder each showed their icon, kept after minimizing; My Computer's 32 px icon ran in 19 px steps on a 762 px desktop; tsc 0
- 2026-12-09 a close click no longer brings its window to the front first (the wallpaper flashed the closing window's icon): `changeOrder` in `components/Window.tsx` skips pointerdown and focus on the close button. Browser: a 200 ms click on Close Welcome behind Find left Welcome's z-index at 5 until it closed; a 200 ms click on Maximize Welcome still raised it 5 → 6; yarn test pass, tsc 0
- 2026-12-08 promoted: Standard · spike → Standard; checks 1–5 added
- 2026-12-09 live-capture leftovers dropped (upload's `unreadable` path, spike and live-copy comments); `iconSize` exported on natural sizes; tests for `iconSize` and the close-button `changeOrder` in `components/windows/windows.test.tsx`; windows.test.js 42/42 (Welcome typing-pace test flaked once in the full file, then passed 6/6 alone and 3/3 full: random waits, untouched); checks — (1 needs its browser half)
- 2026-12-09 movement and reset back to Techtonic's (user's ask): no movement or heal multipliers, reset threshold 0.4; tsc 0; checks —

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
- Elevated (user's ask, 2026-12-09, after their look at the running app): movement and reset back to Techtonic's own values: `MOVEMENT_CHANCE` and `RESET_EDGE_CHANCE` removed (were 0.5 and 1.5), `RESET_THRESHOLD` 0.6 → 0.4. This undoes the "less movement, more reset" decision above. Reverse: restore the constants from 5f8f6fd in `lib/wallpaper/engine.ts`.

## Parked asks

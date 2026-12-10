# Plan: SCOTT-1083 Spike: idle cursor pixel-melt overlay

Tier: Standard · spike · visual
Branch: goodaf/SCOTT-1083-idle-pixel-melt · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1083-idle-pixel-melt
Tags: visual: all

## Approach

A fixed, full-viewport WebGL2 canvas outside `<main>` in `components/Desktop.tsx`, with no pointer events, sits above everything, taskbar included. It cycles through four states: waiting for idle, capture, running, and dissolving. When the idle time runs out (the spec's 3.33 s), `@zumer/snapdom` captures `<main>` once at CSS-pixel size. The overlay and the tuning panel are excluded from the capture. The capture is uploaded as the source texture of a ping-pong feedback.

The sim follows the live wallpaper engine (`lib/wallpaper/engine.ts`, `shaders.ts`): a block-noise field picks the moving regions, as in Techtonic, over a ping-pong pair at one sim pixel per CSS pixel. Reuse that module's compile, link and texture helpers and its PCG and noise GLSL by exporting them; don't copy them.

What's new:

- **Mask:** a radius around the last cursor position that grows with time, from a start radius up to a max. Only pixels inside it move.
- **Direction:** always away from the cursor and never a straight ray. Three switchable methods, sharing one sim shader through a method uniform:
  - **maze:** block-aligned cells, each stepping along whichever of its two outward-facing axes a hash picks, which makes rigid corridors.
  - **flow:** a noise flow field. The angle is the outward angle plus a noise deflection kept under 90°, so pixels melt continuously.
  - **techtonic:** Techtonic's four-direction movement mask, limited to each block's outward-facing directions.
- **Alpha marks moved pixels.** Unmoved pixels stay transparent, so live content under the overlay keeps playing and only displaced pixels cover it.
- **Dissolve:** after activity, moved pixels drop to transparent where a dithered threshold (Bayer from `data/dither.ts`, offset by block noise so they go in clumps) passes a level that rises over the dissolve time. Then the loop stops and the canvas clears.

The setting copies the `wallpaper` pattern in `context/WindowsProvider.tsx` and adds an `OptionRow` in `components/windows/Settings.tsx`.

The temporary tuning panel is a floating Win95-styled component, shown while the setting is On. It has sliders for every parameter, a method picker, a "Trigger now" button and "Copy values" (JSON to the clipboard).

- Research: snapdom 3.10.0 (2026-12-06, about 1.26M weekly downloads, no OSV advisories) is the fastest maintained DOM rasterizer and documents feeding a WebGL texture. It copies `<canvas>` through `toDataURL`, so raw WebGL canvases need `preserveDrawingBuffer: true` or come out blank. Cross-origin iframes come out blank. https://github.com/zumerlab/snapdom/blob/main/README.md, https://github.com/zumerlab/snapdom/blob/main/BENCHMARKS.md, https://api.osv.dev/v1/query (checked 2026-12-09)
- Research: `getDisplayMedia`, Element Capture and Region Capture all prompt every time and need a user gesture, so none can start from an idle timer. HTML-in-Canvas only paints descendants of its canvas. https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia, https://github.com/WICG/html-in-canvas (checked 2026-12-09)

## Watch for

- `lib/wallpaper/engine.ts`: add `preserveDrawingBuffer: true` to its context, or the live wallpaper comes out blank in the capture. Change nothing else in the wallpaper.
- p5 pieces in this repo run p5 ^1.6: check in the browser that Noise, Maurer and DUET show in the capture, whether they're 2D or WebGL.
- Iframes (Techtonic, OBH, Remember, MediaWindow embeds): replace each in the capture with the work's thumbnail where one exists, else the window gray (snapdom's placeholder/replace hook, or a clone filter).
- Capture race: activity while snapdom runs cancels the run and discards the result. Never upload a capture taken after the cursor moved.
- Self-capture: the overlay canvas and the panel must be excluded, or a second cycle captures the old effect.
- SSR: import snapdom with a dynamic `import()` on the client only. It touches `document` and has no place in the server bundle.
- No cursor position yet (no pointer event since load): don't start.
- Hydration and storage: the setting defaults on the server and loads from localStorage in an effect, as `wallpaper` does.
- React StrictMode double mount: don't call `loseContext` in dispose. That's the wallpaper's lesson in its Decisions.
- `#window-container` vs viewport: capture `<main>` (it's `h-screen`), so capture coordinates match the viewport and the cursor.
- SCOTT-1080 (parked, its own worktree) also edits `Settings.tsx` and `WindowsProvider.tsx`. Keep these edits to one row and one setting so a later merge stays small.
- `.playwright-mcp/` stays uncommitted: never `git add -A` or `git add .`.

## Keep or discard

| Criterion (the ticket's line, in a few words) | How it's judged |
|---|---|
| After 3.33 s still, pixels near the cursor move outward in clumps and channels, the area widens, and movement dissolves them | Browser check, Chromium 1280x800, Noise and My Computer open, Background Live. Put the cursor mid-desktop and wait 4 s: the overlay's state attribute reads running, and two screenshots 2 s apart show displaced pixels with the moved area larger in the second. Then move the mouse: the state goes dissolving, then idle, with the canvas clear within the dissolve time. Repeat for each method. Keep: all three methods run and dissolve. How they look is Scott's. |
| Panel changes the effect live, switches methods, Copy values pastes back | Browser check: move the radius-growth and block-size sliders and switch the method while running. The uniform values the canvas exposes change without restarting. Copy values gives JSON that parses and has every slider key. Keep: all three hold. |
| Frame times with effect running close to effect off | Chromium 1280x800, Background Live, Noise open. Record rAF intervals over 5 s with the effect running (after Trigger now), then with the setting Off. Keep: the running median is within 2 ms of Off. Report p95 and the capture time too. The stall isn't a discard line. |
| Discard if no method looks right, or the capture misses enough to read as broken | Scott's eye. The report lists what the capture missed (iframes, any canvas that came out blank). |

Not verified: how each method looks and moves, left to Scott's check.

## Hard rules

- Full check: `yarn test`, `npx tsc --noEmit` and `yarn build`; lint: none in this repo (`next lint` starts interactive setup)
- The one new dependency is `@zumer/snapdom` pinned to exactly `3.10.0` (`yarn add @zumer/snapdom@3.10.0 --exact`). Re-check the install rule at install time: npm downloads, the release date, OSV, and that the name matches the `zumerlab/snapdom` repo. Report the evidence.

## Progress

- 2026-12-09 plan written
- 2026-12-09 snapdom 3.10.0 installed; Idle effect setting, overlay engine (three methods, dissolve), capture with iframe stand-ins, tuning panel; maze runs, widens and dissolves in the browser; checks —
- 2026-12-09 browser checks: all three methods run, widen and dissolve; panel live and round trip; frame times on and off both median 16.7 ms; capture race discards; spike report written; checks — (spike)
- 2026-12-09 follow-up: click and hold push (desktop and window chrome only; pixels sent out along the chosen method for a pixel's life, then dithered out; holding keeps sending from the cursor, dragging moves the focal point), recaptures at a set rate while pushing, an fps and capture readout in the panel, and the idle melt now wraps round the edges; "clicks and holds made outside the internal windows (so exclude individual window content and nav menu buttons but include the panelling and title bar and main window buttons) to trigger a single push out ... we can buffer the rate at which screenshots are taken, make it a changeable parameter ... give me a FR counter ... make the delayed activation single capture wrap around the edges"
- 2026-12-09 follow-up: idle delay 10 s; pushed pixels each get their own life and a moving pixel takes what's behind it, so a clicked patch disperses at once; the push shares speed, radius and the drop-out dissolve with the idle melt, its own sliders cut to life, life spread and captures; "lets increase the delay time to 10 seconds ... make the click movement pixels each have a life of thier own ... immediately disprses instead of holding the center ... rename fizzle to drop out disolve ... they should be sharing every parameter they can"
- 2026-12-09 follow-up: one effect, two triggers: the idle delay or a press both capture, move pixels out from the focal point over the widening radius with lives on hold, wrap, and release on activity (idle) or letting go (press), then every pixel's life ticks down by the same amount, so pixels sent out together run out together and drop out at their own dither threshold; life spread removed; "dont start ticking down the life till the mouse has been released, So if I hold the mouse down in one place it should behave just like the delayed FX" / "again these should basically be the same effect just with different triggers" / "stop assigning random life values, make them consistent so pixels sent out at the same time end up at the end of their life together, the dissolve reset will still be applied randomly at a random dither pattern"

- 2026-12-09 follow-up: every pixel moves while running, not just inside the radius; the radius now only sets which pixels come live, and lives still wait for the release; "the pixels should all still move as the mouse is held, just dont start counting down the life counter till its released"
- 2026-12-09 follow-up: techtonic locked in, maze and flow (and Flow deflect) removed with the method buttons; the live area and the start area get a ragged edge cut in blocks (Edge rough, Edge block px), so a press or idle start opens in a blocky noise shape instead of a disc; "lets lock in the techtonic pattern, remove the two other flow types" / "is there a way to go straight into the noise shape? if not then lets change the edges of the circle to be chunky and blocky in random ways"
- 2026-12-09 follow-up: the drop-out is a plain Bayer dither by default (Clump 0) with its cells scaled up by a new Dither px slider (default 4), so a batch dithers out in a visible ordered pattern; "I want a more interseting pattern for the dissolve/reset somethike like a bayer dither"
- 2026-12-09 follow-up: the drop-out is blue noise: a 64×64 void-and-cluster tile made at start (about 50 ms), one CSS px a texel, offset anew each run; Bayer, Clump, Clump px and Dither px removed; "ok not that, maybe lets go more pure random, total blue noise"
- 2026-12-09 follow-up: Drop-out dissolve default 1500 → 500 ms, so with a 2500 ms life the drop-out starts 2 s after release, not 1 s, and lasts 0.5 s; "that desolves starts too early and takes too long"
- 2026-12-09 follow-up: drop-out back to the 1 px Bayer mixed with clump noise (Clump 0.6, Clump px 12), as at b71a025; blue noise and Dither px removed; the 500 ms dissolve kept; "no I dont like it revert to the first dissolve type before I asked for a bayer dithering pattern"
- 2026-12-09 follow-up: pixels drop out in the order they came live: while running, each live pixel's life holds its age as a share of the run (first caught at 1 − Spawn stagger, newest at 1), nothing dying; on release all lose the same life a step, so the first caught go first and the newest last; Spawn stagger slider (default 0.6); "500 is ok, but all the pixels are dissolving at once. they should be dissolving based on when they were spawned right?"
- 2026-12-09 follow-up: release fully lets go: alpha now marks a pixel held (128–255, its age) or released (1–127, its life), so a press during a release leaves the released pixels dissolving and catches only dead ones; nothing new comes live over art (images, videos, iframes and canvases in a window's content, found each frame); "when I release and then click again I'm getting the movement back at full power as if the life has been reset to full. we should be fully clearing the movement space on release" / "also I want to prevent new movement from being created over any of the art"
- 2026-12-09 follow-up: a press holds its start radius; only the idle trigger widens, and Growth and Max radius move under Idle trigger; "lets also prevent the radius of movement from increasing for the mouse click and drag triggers"
- 2026-12-09 follow-up: Release delay (default 1000 ms) before any life ticks after a release, pixels moving meanwhile; the effect is off while art is up (an image, video, iframe or canvas in a window's content): it won't start, and stops at once if art comes up mid-run; the per-pixel art mask removed; "increase the time between when I release a click and the first pixels start dying off" / "I'm still seeing pixel movement over art. and also droping frame rates. lets go ahead and turn all the pixel movement effects off once art is up on the page"
- 2026-12-09 follow-up: Release delay default 1000 → 600 ms; "reduce that buffer time a little"
- 2026-12-09 follow-up: selection windows no longer block the effect: WorkSelector's root carries `data-work-selector` and its thumbs are skipped, as is anything under 16 px a side (a work page's visually hidden 1 px thumbnail was blocking it); "dont include selection windows in the blocker flags, only actual art itself"
- 2026-12-09 follow-up: running catches every dead pixel in the area, moving or not; before, blocks the gate held still stayed dead inside the area, and on release every moving pixel pulling from one died at the first step; "something is happening where as soon as I release the mouse a subset of the pixels are immediately going away. this shouldn't happen." (visual judgment left to Scott: "stop using screen shots for this, its glitch effects, so only my eyes can judge it")
## Decisions

- Normal: storage key `ev3-p95-idle-effect`, values `on` | `off`, default `on` during the spike, row label "Idle effect" (On / Off) under Background, because it follows `ev3-p95-wallpaper`. Reverse: rename the key or flip the default.
- Normal: the panel's values persist in localStorage under `ev3-p95-idle-melt-tune`, so tuning survives reloads, with a "Reset" to the defaults. Reverse: drop the persistence.
- Normal: starting values are a 3333 ms idle delay, a 40 CSS px start radius, 60 CSS px/s growth, a max radius of the viewport diagonal, and a 2.5 s dissolve. They're all panel sliders. Reverse: change the defaults.
- Normal: activity is `pointermove`, `pointerdown`, `wheel`, `keydown` or `touchstart` on `window`. Devices matching `(hover: none)` and `prefers-reduced-motion: reduce` never start. The loop pauses while the tab is hidden. Reverse: edit the listener list.
- Normal: the canvas exposes `data-state` and `data-uniforms` (the live parameter values) for checking in the browser. Reverse: drop the two assignments.
- Elevated: unmoved pixels stay transparent, not a frozen copy, so animations under the overlay keep playing. The other option was showing the whole capture while running, which freezes anything animated inside the radius. Reverse: write alpha 1 everywhere inside the mask.

- Normal: My Computer's height goes 280 → 330 px for the fourth row. Reverse: set `h` back in `components/windows/Settings.tsx`.
- Normal: the sim computes its noise inline per pixel, no block pre-pass as the wallpaper has; pixels outside the radius return early. Reverse: add a grid-size field pass.
- Normal: the panel's "Hold (ignore activity)" checkbox, and events inside the panel never count as activity, so sliders can move while the effect runs. Reverse: drop the checkbox and the panel check in `onActivity`.
- Normal: the sim freezes while dissolving; only the output pass runs. Reverse: keep stepping in the dissolving branch of `tick`.
- Normal: "Copy values" pastes back through a textarea and Apply, since reading the clipboard prompts. Reverse: drop the textarea.
- Normal: the taskbar doesn't push; the desktop, its icons and a window's title bar, buttons, frame and status row do. Window.tsx marks the menu row and content with `data-window-part`. Reverse: drop the `#window-container` check in `pushesAt` to include the taskbar, or remove a marker.
- Normal: a push waits for a capture unless the last one is fresher than the capture interval, so the first press after a quiet spell lags by one capture (50–450 ms here). Reverse: keep capturing at the capture rate while idle.
- Normal: screenshots are taken at the capture rate only while a push runs, never overlapping; between pushes, nothing is captured. Reverse: run the recapture in `tick` outside the pushing branch.
- Normal: push mode keeps each pixel's life in alpha, 8-bit, spending decays under one level stochastically per pixel, which also staggers the fizzle. Reverse: move the feedback to RGBA16F.
- Normal: a push has its own speed (Push speed, default 4 px/step) and shares the method, block, coverage and noise sliders with the idle melt; the fizzle reuses the clump sliders. Reverse: drop `pushSpeed` and use `speed`.
- Normal: a press while the idle melt runs dissolves it, then the push replaces it as soon as its capture is in. Reverse: let the dissolve finish before the push starts.
- Normal: the push doesn't wrap at the edges, only the idle melt does, as asked. Reverse: pass `wrap: true` for push steps.
- Normal: the readout turns underlined below 55 fps. Reverse: drop the class.
- Normal: the idle delay defaults to 10000 ms, its slider now up to 30000 (the spec's 3.33 s, changed at Scott's word). Reverse: set `idleDelay` in `DEFAULT_PARAMS`.
- Normal: shared by both effects: method, speed, start radius (the push's send-out radius too), sim fps, block, coverage, noise, deflect, drop-out dissolve and clump; idle only: delay, growth, max radius; push only: life, life spread, captures a second. This supersedes the earlier Push speed and Push radius decisions. Reverse: add the push's own sliders back.
- Normal: a pushed pixel dissolves over the last Drop-out dissolve ms of its life (all of it when the dissolve is longer than the life), so one slider sets both drop-outs. Reverse: give the push its own share-of-life slider.
- Normal: each pushed pixel starts at a life up to Life spread (default 0.5) shorter than a whole one, from a hash. Reverse: set the spread to 0.
- Normal: in push mode a moving pixel takes the pixel behind it even when that one is dead, so a clicked patch empties as it moves; pixels the gate holds still keep theirs. Reverse: take only a live source in the push branch of `SIM_FRAG`.
- Normal: one effect for both triggers: run (pixels within the radius move, lives full and on hold), then release (every live pixel keeps moving, lives tick down, dithered drop-out). The idle melt's end now disperses by life instead of the frozen dissolve, and a press wraps. This supersedes the frozen-dissolve, push-doesn't-wrap and shared-vs-own slider decisions. Reverse: restore the two modes in `SIM_FRAG` and the pushing state in `IdleMelt.tsx`.
- Normal: only the idle delay and captures a second are trigger-specific; Life (default 2500 ms) and Drop-out dissolve (1500 ms) now apply to both. Reverse: split the sliders again in `params.ts`.
- Normal: every moved pixel gets a full life and every released pixel loses the same amount a step (the 8-bit rounding draws one random number per step for all pixels), so a batch sent out together runs out together; the drop-out stays per pixel through the Bayer and clump threshold. Life spread is gone. This supersedes the per-pixel life and stochastic-per-pixel decay decisions. Reverse: hash the life per pixel again in `SIM_FRAG`.
- Normal: both triggers make the start radius live at once, then widen it by Growth while running. Reverse: drop the emit for the idle trigger in `run`.
- Normal: a press while the effect is running or releasing carries on from what's there, with no new capture: its focal point and radius restart, pixels inside come live at full life, and those already released keep going (a live pixel under full life counts as released). Reverse: reset in `startPress` as from idle.
- Normal: the effect ends 1.1 lives after its release. Reverse: change `RELEASE_TAIL`.
- Normal: the panel checkbox is "Keep running (ignore activity)". Reverse: rename it in `IdleMeltPanel.tsx`.
- Normal: running moves every pixel, as releasing does; the radius only decides which pixels come live at full life, so pixels carried past it keep going rather than stopping at its edge. Applies to the idle trigger too. Reverse: gate the move by the radius in mode 0 of `SIM_FRAG`.
- Normal: techtonic is the only movement; `method` and `deflect` are gone from the params, and a saved tuning or pasted values with them are ignored. The gate is per block, as techtonic's was. Reverse: restore the maze and flow branches in `moveStep` from git history.
- Normal: the circle came from the live area itself, so its edge is now the noise: an edge block (Edge block px, default 16) is in when its centre is within the radius cut short by up to Edge rough (default 0.6), by a smooth noise mixed half and half with a hash per block. It's fixed in screen space for a run and new each run. Edge rough 0 gives the disc back. Reverse: set Edge rough to 0, or drop `inArea` for the distance test.
- Normal: the drop-out defaults to the 8×8 Bayer alone (Clump 0, was 0.6) at 4 CSS px a cell (Dither px, 1–32); since a batch shares one life, it steps through the Bayer order together. Clump still mixes noise in. Reverse: set Clump back to 0.6 and Dither px to 1.
- Normal: the blue noise is generated in the browser by void-and-cluster (σ 1.5, cut off at 6 px) into a 64×64 R8 texture on unit 2, rather than shipping an image; it tiles seamlessly and is shifted by a random whole-texel offset each run so the same pixels don't drop first every time. This supersedes the Bayer, clump and Dither px decisions. Reverse: restore the Bayer and clump threshold in `OUTPUT_FRAG` from git history.
- Normal: Drop-out dissolve defaults to 500 ms, keeping Life at 2500 ms, so pixels travel longer before thinning and thin faster. Reverse: set `dissolveMs` in `DEFAULT_PARAMS` back to 1500.
- Normal: the drop-out pattern is back to the Bayer and clump threshold as it stood before the Bayer and blue-noise changes, superseding those two decisions; the 500 ms Drop-out dissolve default stays, since the revert named the pattern, not the timing. Reverse: set `dissolveMs` back to 1500 for the original timing too.
- Normal: the age order lives in the 8-bit alpha, not a second texture: running, a live pixel's age as a share of the run so far is rescaled each step, (age × t + dt) / (t + dt), rounded the same way for every pixel, so pixels that came live together stay equal. Only a dead pixel inside the area comes live; a live one inside it keeps its age rather than being refreshed. With a 2500 ms life and 0.6 stagger, the first caught run out 1 s after release and the newest at 2.5 s, whatever the hold's length. Reverse: Spawn stagger 0 gives the all-at-once drop-out back.
- Normal: a press during a release holds every live pixel again as older than anything it catches, and they show in full while held; this supersedes "pixels already released keep going". Reverse: treat a live pixel under its held floor as released in `SIM_FRAG`.
- Normal: the drop-out only runs once released (the output pass takes the mode again), so no held pixel thins, whatever the stagger. Reverse: drop `u_mode` from `OUTPUT_FRAG`.
- Normal: held and released share the 8-bit alpha, half the levels each (127 for the age order, 127 for the life left), so a released pixel keeps its own countdown through a later press and never turns held again; this supersedes the "a press during a release holds every live pixel again" decision. Reverse: go back to one range in `SIM_FRAG` and `OUTPUT_FRAG`.
- Normal: art is every img, video, iframe and canvas inside a window's `[data-window-part="content"]`, cut to that box, up to 32 rects, re-read each frame that can catch pixels (windows drag and scroll); desktop icons and the window's own title-bar icon don't count. Only coming live is blocked: content already moving can pass over art. Reverse: drop the `overArt` checks in `SIM_FRAG`, or widen the selector in `artRects`.
- Normal: a press's live area stays at Start radius however long it's held or dragged; Growth and Max radius apply to the idle trigger only and sit under its heading in the panel. Reverse: drop the trigger check on `radius` in `tick`.
- Normal: the canvas exposes `data-art`, the count of art rects, for checking in the browser. Reverse: drop the assignment.
- Normal: the release delay is its own slider (Release delay ms, default 1000, 0–10000) rather than a lower Spawn stagger, so the order and spread stay as tuned; it applies to both triggers, and the effect ends Release delay + 1.1 lives after a release. Reverse: set it to 0.
- Normal: with art up, nothing starts (idle, press or Trigger now) and a run in progress is cleared at once, checked every 250 ms while running; this supersedes the per-pixel art mask decisions, and the mask's uniforms and per-frame rect reads are gone. Art is the same set as before: img, video, iframe or canvas with a size inside `[data-window-part="content"]`, so an open folder of thumbnails counts. Reverse: drop the `artShowing` checks in `IdleMelt.tsx`.
- Normal: Release delay defaults to 600 ms. Reverse: set `releaseDelay` in `DEFAULT_PARAMS` back to 1000.
- Normal: every selection window (folders, Find, a work's Select Piece) renders through `WorkSelector`, so one `data-work-selector` marker on its root covers them all; an element under 16 CSS px a side never counts as art. Reverse: drop the marker check or `ART_MIN_PX` in `artShowing`.
- Normal: the cause was read from the code, not judged in the browser: catching needed a pixel to move, so gated blocks in the area stayed dead holes that moving pixels refilled from while held and died pulling from once released. Catching every dead pixel in the area leaves no holes; a pixel caught without moving shows the capture where it stands, so it looks the same until it moves. Reverse: move the catch back inside the `moveStep` branch of `SIM_FRAG`.
- Normal: no more screenshots or pixel reads to judge the effect, at Scott's word; browser checks are limited to states and console errors.

## Parked asks

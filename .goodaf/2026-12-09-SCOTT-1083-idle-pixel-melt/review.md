# Review: SCOTT-1083 Spike: idle cursor pixel-melt overlay

Tier: Standard · visual: shaders only
Reviewed: 2026-12-10 · main at fa94e47 · reviewed fcecb1c · final cdf44d1; follow-up 1 2026-12-11 · reviewed aab1175..1a82218 · final 1a82218
Panel: general, Codex, optimization pass (Hard rule: Fable branch-performance reviewer and Fable verifiers for its findings, Opus quick pass over the rest of the codebase); follow-up 1: general, Codex
Oracle check: no oracles
Rounds: 1 (re-review found no new findings; F1, F6 and F8 declined: no look-identical fix exists); follow-up 1: 0 (nothing admitted)
Counts: 5 fixed, 4 asks, 19 tracked, 1 dropped

## Acceptance checks

Follow-up 1, on 1a82218 (production build, Chrome for Testing headless on the GPU, display at 120 Hz):

- 1 Mouse glitches On by default, idle and press start it, activity or release dissolves it, Off stops both, no panel: pass — browser check 1280x800 → (a) `running`/`idle` 5187 ms after the move; (b) `dissolving` at once, `idle` after 3006 ms (limit 3500); (c) desktop and Welcome title bar `running`/`press` 4 ms after the press and throughout the hold, `idle` about 3008 ms after release; (d) content press stays `idle`; (e) Off stores `off`, no overlay, nothing starts; no `[data-idle-melt-panel]`; only console error the `/_vercel/insights/script.js` 404 main also has.
- 2 Touch press runs through a drag, lifting dissolves it, no idle trigger: pass — 390x844 `hasTouch`/`isMobile`, CDP touch → desktop and title bar `running`/`press` through the hold and a 100 px drag, no `pointercancel`; `dissolving` about 6 ms after lifting, `idle` about 3000 ms later; untouched 7 s stays `idle`.
- 3 Art up blocks both the effect and the wallpaper's movement, minimizing frees both: pass — s34s0ns piece open (841x688 img) → `data-settle=true`, overlay `idle` through the wait and a press; minimized → `data-settle=false` within 400 ms, idle trigger `running` at 6150 ms (cold capture 1146 ms), press `running`; restored mid-press → `dissolving` 216 ms later, `idle` 2758 ms after that.
- 4 Budget at 1280x800: pass — Welcome open, Background Live, 3 runs of 5 s each against a `git archive` copy of main at fa94e47 → main median 8.3, p95 9.1–9.2; idle run median 8.3, p95 9.1–9.3; press held median 8.3, p95 9.1 (window includes the start capture). One long task per press, the start capture, 61–69 ms, none during the hold. Warm capture: idle 84–183 ms, press 72–84 ms.
- Full check: pass — `yarn test` → 0 (9 suites); `npx tsc --noEmit` → 0; `yarn build` → 0.

## Asks

- A1. [must-fix] The press still hitches: each recapture during a press is a 50–74 ms main-thread task, 4 a second, so the press p95 misses the budget. No fix that keeps the look identical gets it under. Measured: taking the wallpaper out of the capture (the cheap half of the GPU-composite idea) only brings captures to 50–57 ms, because the Welcome window's blinking cursor animation keeps snapdom from reusing anything (about 830 style reads a capture). Which trade-off do you want? If left, holding a press stutters about 4 times a second for as long as it's held, plus about 3 s after release. From F1, plan.md's Parked ask, F4. Recommend: change — try snapdom `fast: false` first (same pixels; each capture lands 1–3 frames later, about 15–50 ms), re-measure check 4, and stop there if it passes; if it doesn't, come back with the numbers before touching the capture rate (4 → 2 a second: half the hitches, dead pixels can lag a change by up to 500 ms), the capture size (about 4× less work, softer melting pixels) or a capture clipped around the cursor (a fast drag can outrun it and catch stale content).
  Answer: 2026-12-11 "lets try just taking one screenshot like we do with the idle effect" → change: one capture when a press starts, no recaptures while it is held, as the idle trigger does
  Done: 2026-12-11, f77a7d1
- A2. [parked: look-changing optimization] Stop recapturing during the dissolve? The 3 s dissolve after each release keeps recapturing 4 times a second (about 10 more 50–70 ms tasks), though nothing captured then is ever shown. The only visible change: a new press during a dissolve starts from the release-time capture, up to 3 s old, until its next recapture lands (about 250–320 ms). If left, every release is followed by about 3 s of the same hitches as the press. From F4. Recommend: change — skip recaptures while dissolving.
  Answer: 2026-12-11 "bring in, we should stop capturing as soon as the trigger ends (mouse is released from a drag, or mouse starts moving after idle)" → change: stop capturing as soon as the trigger ends (a press released, or activity after the idle trigger)
  Done: 2026-12-11, f77a7d1
- A3. [parked: look-changing optimization] Cut high-DPI work? On a 2× screen (a) the wallpaper is PNG-encoded at device size on every capture, about 4× the pixels a 1× capture needs; a CSS-size stand-in would save about three quarters of that encode, and (b) the overlay renders at device size though the sim is CSS size; a CSS-size canvas with pixelated scaling would save 75% of its fill. Both need the browser to scale the same way, which may differ by a level at fractional ratios, and neither is measured. If left, Retina visitors pay the extra encode and fill; 1× screens see no difference. From F10, F14. Recommend: leave — unmeasured, and only your eye can check the look; worth a try only if A1's fix doesn't land.
  Answer: 2026-12-11 "lets try it" → change
  Done: 2026-12-11, e5abfa9
- A4. [parked: look-changing optimization] Warm up the capture after load? The first press after load waits on a cold capture, about 216 ms in one block (on a title bar, the start of a drag). A warm-up capture when the page goes idle would make the first press about 150 ms quicker, but every visitor would then pay a 216 ms task after load, including those who never press. If left, the first press of a visit lags by about a fifth of a second. From F11. Recommend: leave — it costs every visitor to help one press.
  Answer: 2026-12-11 "leave" → leave

## Tracked follow-ups

- T1. [art check vs capture race] A press whose capture is still in flight when art opens (a tap or double-click on a work icon) starts and is released on its first frame, so a 40 px patch moves over the new art window for about 2.75 s; one `artShowing()` check after the await would stop it. From F2.
  Answer: —
- T2. [wallpaper settle heal] With art up, the wallpaper's heal draw repeats every 30 steps, so on slow-heal visits (about 1 in 33) about 13% of displaced pixels never heal until the art goes; seeding the settle draw from non-wrapping time would fix it without changing the normal look. From F28.
  Answer: —
- T3. [sim shader GPU cost] The sim runs up to three noise lookups per pixel for values constant per 8 px cell; an exact per-cell pre-pass would cut about 98% of that, but it adds a pass, texture and framebuffer. Matters on weak GPUs only. From F6.
  Answer: —
- T4. [wallpaper GPU work while settled] With art up the wallpaper keeps stepping 30 times a second after healing; stopping it isn't provably identical (see T2), so any cut-off is a look change. From F8.
  Answer: —
- T5. [capture cost] The wallpaper's `preserveDrawingBuffer: true` costs every Background Live visitor a buffer copy per frame, Mouse glitches Off included; removing it needs the wallpaper composited outside snapdom. From F9.
  Answer: —
- T6. [idle timer micro-optimizations] Every pointermove while idle clears and resets the idle timer; microseconds per event. From F15.
  Answer: —
- T7. [codebase: SCOTT-1090] Pause p5 sketches while their window is minimized or off the sketch view (DUET's music would pause too: your call). From F16.
  Answer: —
- T8. [codebase: SCOTT-1091] Stop re-uploading static p5.Graphics textures every frame (Maurer, STEV3). From F17.
  Answer: —
- T9. [codebase: SCOTT-1092] WorkDetails' screen-reader image downloads the full-size still on every work window. From F18.
  Answer: —
- T10. [codebase: SCOTT-1093] The Google Fonts stylesheet blocks first paint but is only used inside art. From F19.
  Answer: —
- T11. [codebase: SCOTT-1094] `loadLargeImage` requests each RMX image twice. From F20.
  Answer: —
- T12. [codebase: SCOTT-1095] Maurer leaks a tab listener and its whole sketch on every Refresh. From F21.
  Answer: —
- T13. [codebase: SCOTT-1096] The taskbar clock re-renders the whole taskbar every second. From F22.
  Answer: —
- T14. [codebase: SCOTT-1097] The live wallpaper's rAF loop keeps spinning with nothing to draw. From F23.
  Answer: —
- T15. [codebase: SCOTT-1098] Window drag and resize force a layout on every mousemove. From F24.
  Answer: —
- T16. [codebase: SCOTT-1099] The WindowsContext value changes every render, re-rendering every window on focus. From F25.
  Answer: —
- T17. [codebase: SCOTT-1100] RMX sketches allocate two unused full-size buffers. From F26.
  Answer: —
- T18. [codebase: SCOTT-1101] Image work windows request images at 100vw, about 2× the bytes needed. From F27.
  Answer: —
- T19. [capture cost / snapdom memoization] The wallpaper stand-in plugin isn't `pure`, so snapdom never reuses an unchanged capture; that reuse could only happen with Background static and no art open, about 10 ms a press. Adding the plugin only when the wallpaper canvas is larger than its CSS box would restore it. From F30.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1083-idle-pixel-melt · dev server: none (wrap runs next)
- Hold a press about 2 s or more, let go and keep the mouse still → once the dissolve ends, the idle trigger starts again on its own, since the press was the last activity (measured: `running`/`idle` about 3 s after the dissolve reaches `idle`).
- On a 2× screen, press and hold → the overlay and the wallpaper in it should look as before (A3: both now at CSS size, scaled up pixelated).

## Findings

- F1. [ask A1] components/IdleMelt.tsx:233 Each press recapture is a 50–74 ms main-thread snapdom task, 4 a second, so the press p95 misses the Budget line. Found by: general, Codex, Fable performance reviewer, acceptance rerun. Verifier: admit — the Budget is a stated requirement; "one frame (16.7 ms)" is a 60 Hz frame, where the press p95 measured 49.9–50.0 against 33.5, and the 128 Hz rerun shows the same long tasks. Fixer: declined — no look-identical change gets it under; excluding the wallpaper canvas from the capture took captures to 50–57 ms (time-weighted p95 50.0 against main's 9.6–10.2), since snapdom never memoizes while Welcome's `animate-blink` runs (components/Lines.tsx:37, about 830 getComputedStyle calls a capture; 220 calls, 13–30 ms with Welcome closed); the wallpaper `toDataURL` is about 6 ms of each task.
- F2. [tracked T1] components/IdleMelt.tsx:184-189 `startPress` doesn't recheck art after its capture await. Found by: general, Codex. Verifier: track — the outcome matches plan.md's decision that art coming up mid-run releases it with the release delay skipped; `startIdle`'s side is already covered by the activity token.
- F3. [fixed 1b3b143] components/IdleMelt.tsx:184-189, :235 After the overlay unmounts (Mouse glitches Off), a pending press capture started a render loop on the disposed canvas that never stopped, and a dissolve's recapture uploaded to a deleted texture. Found by: general, Codex. Verifier: admit — no disposed flag; breaks "with it Off, neither starts" and leaves main-thread and GPU work running. Repro f3.js: before, 9 captures and 257 WebGL `INVALID_OPERATION` warnings in the 3 s after Off; after, 0 and 0.
- F4. [ask A2] components/IdleMelt.tsx:233 Recaptures continue through the 3 s dissolve, where nothing captured is shown. Found by: Fable performance reviewer. Verifier: track — real, no wrong output; the one-line fix changes the look on a re-press during a dissolve, which the spec routes to Scott.
- F5. [fixed c41d8a9] lib/idleMelt/shaders.ts:74-80 `inArea` ran the edge noise for every dead pixel before the distance test. Found by: Fable performance reviewer. Verifier: track — real and look-identical, no defect; applied under the plan's Hard rule (look-identical optimizations go in). Re-review: identical, since `reach` is in (0.4r, r] and rounding is monotonic.
- F6. [tracked T3] lib/idleMelt/shaders.ts:83-100 `moveStep` computes per-cell noise per pixel. Found by: Fable performance reviewer. Verifier: track — the inline noise is a recorded decision and no budget line fails because of it. Fixer: declined — exact, but needs a new program, texture and framebuffer.
- F7. [fixed ba45e3c] components/Wallpaper.tsx:142 `data-settle` was rewritten every 250 ms, dirtying snapdom's mutation observer. Found by: Fable performance reviewer. Verifier: track — harmless alone, a precondition for capture fixes; applied under the Hard rule.
- F8. [tracked T4] components/Wallpaper.tsx:147-153 The wallpaper keeps stepping after healing while art is up. Found by: Fable performance reviewer. Verifier: track — not a new cost, and the fix adds code. Fixer: declined — healing is a per-pixel random draw whose phase repeats, so the sim never provably reaches a healed fixed point; any cut-off can freeze a displaced pixel.
- F9. [tracked T5] lib/wallpaper/engine.ts:123 `preserveDrawingBuffer: true` costs a buffer copy per wallpaper frame for every visitor. Found by: Fable performance reviewer. Verifier: track — required for the capture; plan.md defers it to the composite option.
- F10. [ask A3] lib/idleMelt/capture.ts:42 At dpr 2 every recapture PNG-encodes the device-size wallpaper canvas. Found by: Fable performance reviewer. Verifier: track — near-identical only; needs a pixel check, so it's Scott's call.
- F11. [ask A4] components/IdleMelt.tsx:184 The first press after load waits on a cold 216 ms capture. Found by: Fable performance reviewer. Verifier: track — plan.md records the first-press lag; a warm-up costs every visitor.
- F12. [fixed 62c466c] components/IdleMelt.tsx:103-107 A rejected capture never advanced `lastCaptureAt`, so a press retried a full capture every frame. Found by: Fable performance reviewer. Verifier: track — real by trace, only on a failure path; applied under the Hard rule (same pixels on the success path). Repro f12.js: 36 failed captures in 2 s before, 6 after.
- F13. [fixed cdf44d1] components/IdleMelt.tsx:302-307 The cleared overlay canvas stayed a composited full-viewport layer while idle. Found by: Fable performance reviewer. Verifier: track — unmeasured, look-identical; applied under the Hard rule. Now `visibility: hidden` in idle and capturing.
- F14. [ask A3] lib/idleMelt/engine.ts:100-103 The overlay renders at device size though the sim is CSS size. Found by: Fable performance reviewer. Verifier: track — may differ at fractional dpr; Scott's call.
- F15. [tracked T6] components/IdleMelt.tsx:253 Every idle pointermove resets the idle timer. Found by: Fable performance reviewer. Verifier: track — microseconds; the fix needs re-arm logic.
- F16–F27. [tracked T7–T18] Codebase quick pass, outside this diff (components/Window.tsx:210, components/p5/Maurer.jsx:184 and STEV3, components/WorkDetails.tsx:20, pages/_document.tsx:19, components/p5/utils.js:13, components/p5/Maurer.jsx:148, components/Footer.tsx:25, components/Wallpaper.tsx:114, components/Window.tsx:124 with hooks/useDragResize.tsx:185, context/WindowsProvider.tsx:227, components/p5/RMX/RMX-7Years/RMX-7Years.jsx:113, components/MediaWindow.tsx:43). Found by: Opus codebase reviewer. Verifier: none — tracked and filed as Backlog tickets SCOTT-1090 to SCOTT-1101 by the Hard rule (answer 3a); each ticket says how to confirm it.
- F28. [tracked T2] lib/wallpaper/shaders.ts:279 With art up, the settle heal's random draw repeats every 30 steps, so some displaced pixels never heal. Found by: review fixer. Verifier: track — real (a float32 simulation leaves 13.3–13.5% unhealed on slow-heal seeds, about 1 visit in 33), but movement does stop, so the done-when line holds.

- F29. [dropped] lib/idleMelt/params.ts:70 `spawnStagger` 0.6 → 1 changes the ending B2 kept. Found by: Codex. Verifier: drop — Scott's own hand tuning (B3), recorded in plan.md's Decisions; B2's words came before it.
- F30. [tracked T19] lib/idleMelt/capture.ts:40-64 The wallpaper stand-in plugin has no `pure`, which turns off snapdom's capture reuse. Found by: general. Verifier: track — real, but reuse was only possible with Background static and no art open, about 10 ms a press; no done-when or budget line breaks.

## Bug notes

- B1. [change] 2026-12-11 "yah one screen shot is fine, get rid of any code for the multiple screenshot mechanics we had."
  Done: 2026-12-11, 7f0df48
- B2. [change] 2026-12-11 "After I release the mouse new movement keeps getting spawned in, I'd like to control how long that is ... Just the beginning of the movements life cycle needs to be adjusted, how things end is perfect as is" / "I only want pixels around the mouse to stop moving outward. right now clicking once creates a filled circle, but what I want is a ring with a center thats clean"
  Done: 2026-12-11, becc342
- B3. [change] 2026-12-11 "Where are the Constants for the settings of the mouse trigger? I want to adjust some things by hand" (Scott's own edits to `DEFAULT_PARAMS`: Spawn stagger 0.6 → 1, Center feed ms 0 → 10)
  Done: 2026-12-11, 1a82218

## Follow-ups

- 2026-12-11 follow-up 1: base aab1175, head 1a82218; did A1, A2, A3, B1, B2, B3; review: general, Codex, 0 fixed, 0 new asks, 1 tracked, 1 dropped

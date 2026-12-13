# Plan: SCOTT-1112 Glitch cursor: pixelated inverting fake cursor

Tier: Standard
Branch: goodaf/SCOTT-1112-glitch-cursor · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1112-glitch-cursor
Tags: visual: the cursor's glyph and glitch drawing in `components/GlitchCursor.tsx` and its CSS

## Approach

The spike built the cursor; this task brings it up to the acceptance checks below. `components/GlitchCursor.tsx` mounts in `components/Desktop.tsx` beside `<IdleMelt />`, outside `<main>`. It draws today's 10×17 arrow (hard-coded `GLYPH`) into two fixed canvases at device resolution: the fill is white under `mix-blend-mode: difference`, and the outline is black and unblended. Its position is written to `transform` in the `pointermove` handler, snapped to device pixels. Tunables live in `lib/glitchCursor/params.ts` (`DEFAULT_PARAMS`). `styles/globals.css` sets `cursor: none` under `(hover: hover) and (pointer: fine)` once `html.ev3-glitch-cursor` is set (after the first mouse move), including on click targets, so the pointer hand never shows. The arrow shows where the target's computed cursor is `none`. `components/IdleMelt.tsx` stamps the cursor into its idle capture through `lib/glitchCursor/handle.ts`, and hides the live one until the next move.

Settings' Mouse glitches (`idleEffect` in `context/WindowsProvider.tsx`; `IdleMelt` unmounts its overlay when it's Off) also governs the cursor's glitches: Off stops timed, press and drag glitches, and the arrow stays and still inverts.

- Research: with real mouse input, Chromium routes boundary events across frames (`RenderWidgetHostInputEventRouter::SendMouseEnterOrLeaveEvents`), so the parent gets `pointerout` with `relatedTarget` set to the `<iframe>` or null when the pointer enters a cross-origin iframe. CDP's `Input.dispatchMouseEvent`, which Playwright uses, skips that routing, which is why the spike saw no event. https://chromium.googlesource.com/chromium/src/+/main/components/input/render_widget_host_input_event_router.cc , https://chromium.googlesource.com/chromium/src/+/main/content/browser/devtools/protocol/input_handler.cc , https://github.com/web-platform-tests/wpt/pull/63991 (checked 2026-12-12)
- Research: WebKit bug 53341 (open) — the cursor may not update while a mouse button is held, so `cursor: none` could fail to apply during a drag in Safari. https://bugs.webkit.org/show_bug.cgi?id=53341 (checked 2026-12-12)
- Research: a DOM cursor can't catch the hardware cursor. `pointermove` already lands before rAF in Chromium, and only `getPredictedEvents()` could hide the frame; rejected for this task (Decisions). https://developer.chrome.com/blog/aligning-input-events (checked 2026-12-12)

## Watch for

- `components/GlitchCursor.tsx`: Mouse glitches isn't wired in yet. Read `idleEffect` and `ready` from `useWindowsContext()`. Turning it Off must stop a running glitch and the timed schedule, and press and drag must not start one. Turning it On restarts the schedule. Reduced motion stays a separate gate.
- `onOut` and `checkIframeAhead`: real input takes the `pointerout` path (`relatedTarget` an iframe or null); Playwright only exercises the 50 ms fallback. Keep both, and don't read the Playwright result as proof of the real-input path.
- Blend and stacking: each canvas must stay its own fixed, top-level stacking context. A wrapper with `transform` or `position` would make `difference` blend with a transparent layer, and nothing would invert. The outline must stay unblended (black under `difference` vanishes).
- `styles/globals.css` `:is()` list: a click target the list misses shows its native cursor, and the arrow hides there. Maurer.css's id selectors beat the override, which is why its two `cursor: pointer` rules were removed.
- Hybrid devices: only `pointerType === "mouse"` shows the arrow. A pen or touch event hides it until the next mouse move.
- Hot spot and device pixels: the tip must sit on the pointer at 1× and 2× DPR. `padDev` snapping keeps the canvas box, padding and position in whole device pixels at scale 1.5.
- Idle melt handoff: the report flagged a possible one-frame blink when the melt takes over the cursor. Check it in the browser before calling done-when 3 met.
- Safari drags (WebKit 53341): don't work around it without evidence. It's for Scott's Safari check in review.
- `.playwright-mcp/` stays uncommitted: never `git add -A` or `git add .`.

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Arrow replaces the native cursor everywhere; hides where another cursor wins, over art iframes, off-page | Browser check, Chromium 1280x800, `http://localhost:<port>/`. On each palette (`ev3-p95-theme`: bw-dark, bw, gray, win95), move over the bare desktop, a window body, the taskbar, a button, a link, a Maurer checkbox and tab, a desktop icon and a menu, and over the running idle melt. Then move over every on-screen element whose computed cursor isn't `none` (resize edges, title bar, Find's text field). Then into an active art iframe (Techtonic). Then fire `mouseleave` on `<html>`, then move back to the desktop | First group: fill `data-visible` true, fill `mix-blend-mode` `difference`, outline `normal`, fill z-index above the melt canvas, target's computed cursor `none`. Other-cursor zones, iframe and `mouseleave`: `data-visible` false. Back on the desktop: true | browser check |
| 2 | Glitches every 2–6 s for 80–200 ms, on every press, through a drag; none with reduced motion or Mouse glitches Off | Browser check, Chromium 1280x800. Log fill `data-glitch` changes for 12 s with the pointer still. Then press and hold still 400 ms, drag 20 moves 30 ms apart, release. Repeat in a `reducedMotion: 'reduce'` context, and again with Settings' Mouse glitches set Off (in Settings, then off again mid-glitch) | Timed runs 80–200 ms, gaps 2–6 s. Press: `on` at once, `off` by 400 ms held still. Drag: `on` in every sample, `off` within 250 ms of release. Reduced motion and Mouse glitches Off: never `on`, and `data-visible` true with `difference` blend. Mouse glitches back On: timed glitches resume | browser check |
| 3 | Idle melt washes the arrow away; the next move brings it back | Browser check: rest the pointer on the desktop past `idleDelay` until the melt runs, sample the fill each frame across the handoff, then move the mouse once | While the melt runs, the live fill's `data-visible` is false and the capture holds the stamped arrow (no frame with neither). After the move, `data-visible` true | browser check |
| 4 | Must stay the same: touch keeps today's cursor; PNG cursor before the first move and without the script | Browser check, this branch against main's dev server on a fresh port: (a) `hasTouch` + `isMobile` at 390x844, tap the desktop; (b) fine pointer, before any mouse move; (c) JavaScript disabled | Same on both: (a) no `[data-glitch-cursor]` element, `html` has no `ev3-glitch-cursor` class, computed cursor is the PNG `url(...)`, the tap behaves as on main. (b) and (c): `html` computed cursor is the PNG `url(...)` | browser check |
| 5 | Budget: frame time within 1 ms of main while moving | Browser check, Chromium 1280x800: 3 s of continuous mouse moves, rAF interval median and p95, on this branch and on main's dev server, same machine | Branch median within 1 ms of main's | browser check |

Not verified: how the arrow and its glitches look and feel, lag against the hardware pointer, the Safari check, and the real-mouse iframe path. All are Scott's checks in review.

## Hard rules

- Full check: `yarn test`, `npx tsc --noEmit` and `yarn build`; lint: none in this repo (`next lint` starts interactive setup)
- No new dependency.
- `yarn build` writes `.next`, which a dev server running from this worktree also uses: stop that server before the build and start it again after.

## Progress

- 2026-12-12 plan written
- 2026-12-12 built GlitchCursor (two fixed canvases: fill under difference, outline unblended), params, CSS gated on html.ev3-glitch-cursor, mounted in Desktop; cross-origin iframe fallback added after the browser check found no pointerout into an out-of-process iframe; checks: all five keep-or-discard rows' browser evidence gathered (see report.md)
- 2026-12-12 spike report written; verdict keep, pending Scott's feel check
- 2026-12-12 follow-up: no pointer hand anywhere while armed; buttons, links, labels, selects, checkboxes, radios, ranges and disabled controls set to `cursor: none` so the arrow stays up on them; Maurer.css's two `cursor: pointer` rules removed; "remove or disable pointer cursors so that the custom cursor stays up on buttons"
- 2026-12-12 follow-up: press/release split removed; the split now shows while hovering where the pointer hand used to be (enabled buttons, `[role='button']`, links, Maurer's checkboxes and tabs), not on desktop icons and menu items that kept the arrow; "remove the chromatic glitch on click/release, if possible can we try adding it when hovering over buttons and links (so it replaces the old pointer icon everywhere it was with this chromatic effect)"
- 2026-12-12 follow-up: the idle melt stamps the glitch cursor into its capture and hides the live one after the run's first frame, until the next mouse move; the press melt is unchanged; "is it possible to make the mouse be included in the mouse pixel movement glitches? or at least the idle triggered one so the cursor starts to get washed away when its still but comes right back when moved"
- 2026-12-12 follow-up: the hover split eases open and closed over `splitMs` (160 ms, smoothstep, in whole device pixels) instead of switching; a press closes it, a release over the target opens it again; "for the hover effect can we make it a smooth transition instead of instant. and on click I want the split to close"
- 2026-12-12 follow-up: `splitMs` split into `splitOpenMs` 400 and `splitCloseMs` 70; "make the spreading out slower and the close in faster"
- 2026-12-12 follow-up: the hover split and press-close also run on clickable icons: desktop icons and folder-window icons (`.ev3-icon`, and `.custom-cursor` targets holding an image); Start menu entries stay plain; "make this hover/click effect happen for icon images as well" / "clickable icon images"
- 2026-12-12 follow-up: cursor scale 2 → 1.5 CSS px an art pixel (20×34 → 15×25.5 CSS px); the canvas box, padding and position now snap to whole device pixels, so a fractional scale stays crisp and the tip stays on the pointer; "can we reduce the size of the cursor"
- 2026-12-12 follow-up: split opens over 700 ms (was 400) and closes over 50 ms (was 70), the close now linear so it moves from its first frame; "make the rgb hover spread even slower, and the close in a little faster/snappier"
- 2026-12-12 follow-up: opening eases out (quadratic) instead of smoothstep, whose slow start held the first pixel step back ~200 ms; now it moves at ~40 ms and settles by ~500 ms of the 700; "I dont want a delay in the spread, just that it takes longer to fully open, right now it seems like theres a delay, maybe thats just the easing method you chose though"
- 2026-12-12 follow-up: hover split removed entirely (targets, easing, RGB passes, `splitOffset`/`splitOpenMs`/`splitCloseMs`); instead every mouse press starts a glitch (80–200 ms), and a drag keeps one running until 120 ms (`dragGlitchMs`) after its last move; browser check: press → on at once, held still → off by 400 ms, drag → on 20/20 samples, off 250 ms after release, reduced motion → never on; "ok I'm not loving it as the hover effect, lets revert those changes. instead lets trigger the glitch effect with every click down and during drags"
- 2026-12-12 follow-up: report refreshed
- 2026-12-12 promoted: Standard · spike → Standard; checks 1–5 added
- 2026-12-12 Mouse glitches gates the cursor's glitches (`ready && idleEffect === "on"`): Off stops a running glitch and the schedule, press and drag start none; On restarts the schedule; checks 2
- 2026-12-12 browser checks (Playwright Chromium 145, scripts in the session scratchpad): 1 — 4 palettes × desktop, Maurer (guide panel tabs and checkboxes), Find and Techtonic (Seed menu open): 816 points with cursor `none` all show the arrow with `difference` blend, 308 points with another cursor (grab, resize, text) all hide it; fill z 9999 over the melt's 9998; iframe and `mouseleave` hide it and the return shows it. 3 — melt `running` then the live arrow hidden at its first rendered frame (~120 ms in SwiftShader), 0 frames with neither, next move shows it. 4 (a) touch and (b) before the first move match main; (c) left for the production build (the dev server adds CSS by script, so without JS both branch and main show `auto`). 5 — Metal GPU: median 8.3 vs main 8.3 ms, p95 9.1 vs 9.1; software compositing (plain headless) 8.3 vs 8.3; SwiftShader GL 24.9 vs 8.3 (the `difference` layer is costly in emulated GL); checks 1, 3, 4a–b, 5
- 2026-12-12 simplify: 9 edits (dead compositing reset, stale "spike"/"2×" comments, `onMotionChange` → `endGlitch`, `placed` out of `isShown` and the armed-class read, stamp keeps the position instead of parsing the transform, `isShown` on the handle so the melt skips its canvas copy when the cursor is hidden, visibility writes only on change, style read before transform writes); skipped: a cursor CSS variable in place of the `:is()` list (reaches into Tailwind config), dropping the iframe fallback (Elevated decision), an iframe CSS rule, decoding the glyph from cursor.png, timer pooling, pausing timed glitches while hidden (changes behavior), restoring Maurer's pre-arm pointer hand (Scott's follow-up removed it). All checks rerun and pass: 1 (820/0 and 308/0), 2 (five runs; one run's Off click missed, `aria-pressed` false, so harness), 3, 4a–b, 5 (8.3 vs 8.3 ms). Seen in check 2 with the melt live: a timed glitch that overlaps the melt's capture ends late (257 ms), since the capture blocks the main thread; no frame paints during the block either
- 2026-12-12 check 4 (c) on the production build (`yarn start`): without JS, `html` cursor is the PNG `url(...)`, no cursor element, not armed; checks 4c
- 2026-12-12 full check: `yarn test` → 0 (9 suites, 96 tests, 0 fail); `npx tsc --noEmit` → 0; `yarn build` → 0

## Decisions

- Normal: params location: `lib/glitchCursor/params.ts` `DEFAULT_PARAMS`, matching `lib/idleMelt/params.ts`. Reverse: inline the constants in the component.
- Normal: no Settings toggle; the spec doesn't ask for one. Reverse: add a row like Mouse glitches in `components/windows/Settings.tsx`.
- Normal: fake cursor runs only under `(hover: hover) and (pointer: fine)` and for mouse pointer events; everywhere else the CSS keeps today's cursor. Reverse: widen the media query.

- Elevated: entering a cross-origin art iframe (techtonic.ev3.art) gives the page no pointerout or any other event in Chromium, so the arrow froze at the iframe's edge; same-origin iframes do fire pointerout. Chose a fallback: 50 ms after the last move, if the point at least 6 px (or two steps) ahead along the last move is an iframe, the arrow hides. Trade-off: stopping within ~6 px of an active iframe while moving toward it hides the arrow until the next move. Reverse: delete `checkIframeAhead` and its timer in `components/GlitchCursor.tsx`.
- Normal: menus (`cursor-default`, MenuDropdown and SeedDropdown) become `cursor: none` while armed, so the fake arrow shows there too. Reverse: drop `.cursor-default` from the CSS rule in `styles/globals.css`.
- Normal: the native cursor hides only after the first mouse move, by a class GlitchCursor sets on `<html>`; until then, and if the script never runs, today's PNG cursor shows. Reverse: drop the `html.ev3-glitch-cursor` qualifier from the CSS.
- Normal: the glyph draws into two small canvases at device resolution; the split is three copies added with canvas `lighter` compositing inside the fill canvas, rather than three DOM layers blended by `screen`. Reverse: rebuild the fill as three blended elements. (Superseded: hover split removed.)
- Normal: a glitch re-rolls its shifts and drops every 40 ms (`glitchStepMs`) while it lasts. Reverse: set `glitchStepMs` above `glitchMax`.
- Normal: links keep their native pointer hand (the UA's `cursor: pointer` wins, as it does today) and the arrow hides there. Reverse: add `a` to the CSS rule. (Superseded by the follow-up below.)
- Normal: the arrow stays up on every click target: while armed, `a`, `button`, `[role='button']`, `:disabled`, `label`, `select`, `summary` and checkbox, radio and range inputs get `cursor: none`; Maurer.css's `.custom-checkbox` and `#tabs label` lose `cursor: pointer` outright, since their id selector would beat the override. Reverse: trim the `:is()` list in `styles/globals.css` and restore the two Maurer.css lines.

- Normal: the hover split stays on under reduced motion: it's a still state that replaces the pointer hand, not motion; glitches stay off. Reverse: return `false` from `wantsSplit` when `reducedMotion.matches`. (Superseded: hover split removed.)
- Normal: the hover split's targets are where the pointer hand showed before: `a:any-link, button:not(:disabled), [role='button'], .custom-checkbox, #tabs label`, minus `.custom-cursor` (desktop icons, Start and selection items kept the arrow). Reverse: edit `POINTER_TARGETS` in `components/GlitchCursor.tsx`. (Superseded: hover split removed.)
- Elevated: the idle melt reaches the glitch cursor through a small module handle (`lib/glitchCursor/handle.ts`): it draws the cursor (fill by `difference`, outline over it) into a copy of the idle capture, and hides the live cursor after the run's first rendered frame, until the next mouse move. Only the idle trigger: a press's cursor moves with the press, so a stamped copy would leave a second arrow behind. Reverse: drop `withCursor` and `hideCursorOnRender` from `components/IdleMelt.tsx`, and the handle.

- Normal: the split's opening ease is quadratic ease-out: it moves from the first frame. Smoothstep (tried) read as a delay, and cubic ease-out at 160 ms packed every step into ~65 ms. Reverse: change `eased` in `drawLayer`. (Superseded: hover split removed.)
- Normal: under reduced motion the split opens and closes at once, with no ease. Reverse: drop the `reducedMotion.matches` check in `splitFrame`. (Superseded: hover split removed.)
- Normal: a window blur or leaving the page ends a press, since its release never reaches the page. Reverse: drop `pressed = false` from `onAway`.

- Normal: "clickable icon images" read as the whole clickable icon (image and label), on the desktop and in folder windows; Start menu entries, which kept the arrow and have no icon image, stay plain. Reverse: drop `.ev3-icon` from `POINTER_TARGETS` and the image check from `wantsSplit`. (Superseded: hover split removed.)

- Normal: smaller cursor at 1.5 CSS px an art pixel: 3 device px a block on a 2× screen, crisp; on a 1× screen blocks alternate 1 and 2 px. 1 (the old native size, crisp everywhere) is the other option. Reverse: set `scale` in `lib/glitchCursor/params.ts`.

- Normal: the close runs linear rather than smoothstep, so it starts moving at once; reversing mid-way can jump a pixel between the two curves, unseen at 50 ms. Reverse: drop `splitClosing` from `eased` in `drawLayer`. (Superseded: hover split removed.)

- Normal: a press glitch lasts a random 80–200 ms, the same as a timed one; a press held still ends it then. A drag is any mouse move with a button down (window drags and text selection included), and each move carries the glitch on to 120 ms past it. Reverse: drop the `glitchFor` calls in `onButton` and `onMove`, or retune `dragGlitchMs`.
- Normal: a press or drag glitch restarts the 2–6 s wait for the next timed one, so timed glitches don't land right after one. Reverse: drop `clearTimeout(waitTimer)` from `glitchFor`.
- Normal: press and drag glitches stay off under reduced motion, like the timed ones. Reverse: drop the `reducedMotion.matches` check in `glitchFor`.

- Normal: Mouse glitches Off also stops the cursor's glitches; the arrow and its inversion stay (Scott's answer at promotion). Reverse: drop the `idleEffect` gate in `components/GlitchCursor.tsx`.
- Normal: Safari is Scott's check with a real mouse in review; no Playwright WebKit install (Scott's answer at promotion). Reverse: install WebKit (a download, needs his yes) and repeat checks 1–2 in it.
- Normal: no pointer prediction (`getPredictedEvents()`); frame time is unchanged and prediction can overshoot on direction changes (Scott's answer at promotion). Reverse: offset the transform by the last predicted event in `onMove`.

## Parked asks

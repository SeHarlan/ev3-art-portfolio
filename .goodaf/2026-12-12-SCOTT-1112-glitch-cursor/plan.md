# Plan: SCOTT-1112 Glitch cursor: pixelated inverting fake cursor

Tier: Standard · spike
Branch: goodaf/SCOTT-1112-glitch-cursor · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1112-glitch-cursor
Tags: visual: the cursor's glyph, glitch and color-split drawing in the new component and its CSS

## Approach

A new client component, `components/GlitchCursor.tsx`, is mounted in `components/Desktop.tsx` beside `<IdleMelt />`, outside `<main>`, so the idle melt's snapdom capture of `<main>` never sees it. It's a fixed, `pointer-events: none` layer above the idle melt canvas (`z-[9998]`). The pointer position is written to its `transform` straight from the `pointermove` handler, with no rAF hop and no React state per move, since every frame of delay shows as lag.

The glyph is today's `public/images/cursor.png` (10×17 art pixels), read once into an outline mask and a fill mask. Hard-code them in the component as a small bitmap, taken from the PNG. Each art pixel draws as a 2×2 CSS px block. The fill is white under `mix-blend-mode: difference`, so it inverts whatever is behind it. The outline is black, drawn without the blend. On press and on release, the fill splits into pure red, green and blue copies, offset a few px for about 150 ms. Under the same difference blend, that fringes the inverted area by color channel. Random glitches (row shifts, jitter, dropped pixels) fire about every 2–6 s and last 80–200 ms. Every timing and offset lives in `lib/glitchCursor/params.ts` as `DEFAULT_PARAMS`, the way `lib/idleMelt/params.ts` holds the melt's.

Native cursor: `styles/globals.css` sets `cursor: url(../public/images/cursor.png), auto` on `html, body` and `.custom-cursor`. Those rules become `cursor: none` for fine hover pointers (`@media (hover: hover) and (pointer: fine)`), where the fake cursor runs. Wherever another cursor wins, such as resize zones (`EDGE_CURSOR`, inline), `body.ev3-resizing *`, title-bar `cursor-grab`/`active:cursor-grabbing`, text fields, or the menus' `cursor-default`, the native cursor stays and the fake one hides. The fake one shows only where the computed `cursor` of the pointer's target is `none`.

## Watch for

- Blend and stacking contexts: `position: fixed` and `transform` each make a stacking context, so `mix-blend-mode` on a child of the fixed layer blends with that transparent layer, not the page, and nothing inverts. The fill group must carry `mix-blend-mode: difference` on the element that is itself the top of the page-level stacking order, or the R/G/B copies sit inside a container that blends `difference` with the page while they combine among themselves by `screen`/`lighten`. Check that the inversion really shows over the desktop, a window and the running idle melt.
- Outline over the fill: the outline must be its own layer above the fill group, unblended. A black outline under `difference` is a no-op and vanishes.
- `cursor-default` menus (`MenuDropdown`, `SeedDropdown`) show a native arrow today. Decide (Normal, logged) whether they become `none` so the fake arrow shows there too. An arrow beside a different arrow in the same UI looks like a bug.
- Iframes: once the pointer is inside an active window's iframe, the page gets no more `pointermove`, so the fake cursor would freeze at the iframe's edge. Hide it when the pointer enters an `IFRAME` (`pointerover`/`pointerout` relatedTarget), and check in both Chromium and WebKit. An inactive window's iframe has `pointer-events: none` (globals.css), so the page still gets events there and the fake cursor shows over it.
- Leaving the page: hide on `documentElement` `mouseleave` and on window `blur`, and show again on the next `pointermove`.
- Hybrid devices: show it only for `pointerType === "mouse"`. A pen or touch event hides it until the next mouse move.
- Device pixels: snap the transform to whole device pixels (`devicePixelRatio`), so 2×2 blocks stay crisp at 1.5× and 2× DPR.
- Hot spot: the PNG's hot spot is its top-left pixel. The fake cursor's tip must sit exactly on the pointer, or clicks feel off.
- Reduced motion: `prefers-reduced-motion: reduce` turns off the glitch timer and the color split. Listen for changes, as `IdleMelt.tsx` does.
- No position yet: before the first `pointermove` after load, the cursor stays hidden. Don't draw it at 0,0.
- `.playwright-mcp/` stays uncommitted: never `git add -A` or `git add .`.

## Keep or discard (spike, in place of Acceptance checks)

| Criterion (the ticket's line, in a few words) | How it's judged |
|---|---|
| No noticeable lag behind the pointer | Scott's check on the real machine. Evidence: the transform is written in the `pointermove` handler itself (code read), and a 5 s rAF-interval median with the cursor moving stays within 1 ms of main at 1280x800 (browser check) |
| Reads on every palette and over desktop, windows, running idle melt | Browser check, Chromium 1280x800: on each palette in Settings, move over the bare desktop, a window's body and the taskbar, and hold a press on the desktop to run the melt. The fill layer's computed `mix-blend-mode` is `difference`, the outline layer's is `normal`, the cursor's z-index is above the melt canvas, and `html`'s computed cursor is `none`. How it reads is Scott's check |
| Native cursor only where another cursor wins; hidden over iframes and off-page | Browser check: over a resize edge, a title bar and a text field, the fake cursor is hidden and the computed cursor isn't `none`. Inside an active art iframe, it's hidden. After `mouseleave`, it's hidden. Back on the desktop, it's shown |
| Glitches and press/release split read as intentional | Scott's check. Evidence: over 10 s, the glitch state attribute toggles within the 2–6 s / 80–200 ms bounds, and a press and a release each set the split state for about 150 ms. With `reducedMotion: reduce`, neither ever sets |
| Touch keeps today's behavior | Browser check, a `hasTouch` + `isMobile` context at 390x844: no fake cursor element is shown, and nothing changes on tap |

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

## Parked asks

# Plan: SCOTT-1067 Icons follow the selected palette (Monochrome and 1-bit) via filters

Tier: Standard · spike · visual diff
Branch: goodaf/SCOTT-1067-icon-palette-filters · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1067-icon-palette-filters
Tags: visual: all of it (icon filters, CSS, render-site classes)

## Approach

Icons are `<img>`s, so they can't read the `--p95-icon-*` tokens that recolor the chrome glyphs (`components/PixelGlyph.tsx`). Instead, each icon `<img>` gets a class that names its kind, and `styles/globals.css` sets a `filter` per palette on those classes, keyed off `:root[data-p95-theme=…]` like the existing palette rules.

**Icon kinds:**
- **Pixel icons:** `/svg/*-icon.svg` and `/images/static-icon.png`.
- **Art icons:** everything else from `ICONS` (`data/windows.ts:30`) and Maurer's `small-alt-logo.png`.
- **Helper:** add one `iconKindClass(src)` to `data/groups.ts` beside `iconFor`, returning `ev3-icon-pixel` or `ev3-icon-art`.

**Render sites:**
- `components/Icons.tsx` (desktop)
- `components/Footer.tsx` (taskbar)
- `components/Window.tsx:162` (title bar)
- `components/StartMenu.tsx:109` (static icon)
- `components/WorkSelector.tsx:94` (Large Icons)

**Filters:** one hidden inline `<svg>` with `<filter>` defs, a new `components/IconFilters.tsx`, mounted once in `pages/index.tsx`. Inline, not a data-URI `url()`: Safari didn't support data-URI filters until July 2026.
- `#ev3-threshold`: `feColorMatrix` luminance (0.2126 0.7152 0.0722), then `feComponentTransfer` discrete `tableValues="0 0 0 1 1"` (step at 0.6), and alpha discrete `0 1`. All with `color-interpolation-filters="sRGB"`.
- `#ev3-threshold-invert`: the same, with RGB table `1 1 1 0 0`.
- `#ev3-dither`: a 4×4 Bayer tile (`feImage` with a data-URI SVG of 16 crispEdges gray rects, 4×4 user units, so one cell is 1 CSS px), `feTile` over the element, `feComposite operator="arithmetic" k2=1 k3=1 k4=-0.5` onto the luminance, then a discrete threshold. Restore the alpha with `feComposite operator="in"` against the thresholded source alpha. Filter region `x=0 y=0 width=100% height=100%`.

**CSS:**
- `gray`: both kinds get `grayscale(1)`.
- `bw`: pixel icons get `url(#ev3-threshold)`; art gets `url(#ev3-dither)`.
- `bw-dark`: pixel icons get `url(#ev3-threshold-invert)`; art gets `url(#ev3-dither)`.
- `win95` and `standard`: no rule.

**Fallback:** if the dither shows nothing or stale output in Safari (WebKit has a history of `feImage` not rendering on HTML elements), replace it in Safari only with a canvas Bayer dither. Thumbnails are same-origin, so the canvas isn't tainted. Record it as Elevated.

**Research** (checked 2026-11-30, nothing run in a browser yet):
- **Threshold:** discrete transfer steps at k/n. `tableValues="0 1"` maps #808080 (luma 0.502 in sRGB) to white, so the step goes at 0.6 to split Win95 darks from lights like the chrome's glyph tokens (`styles/globals.css:176-186`). Sources: https://www.w3.org/TR/filter-effects-1/
- **Dither chain:** the `feImage` Bayer tile, arithmetic add and threshold is an established technique (https://github.com/tomren1/dither-with-css/blob/main/README.md). Firefox supports `feImage` with data URIs but not `#fragment` refs (https://bugzilla.mozilla.org/show_bug.cgi?id=455986).
- **WebKit:** `feImage` on HTML elements and async-load staleness (https://bugs.webkit.org/show_bug.cgi?id=189499, https://github.com/WebKit/WebKit/pull/68614). Data-URI `url()` filters: https://bugs.webkit.org/show_bug.cgi?id=104169
- **Device pixels:** filter primitives run in device space, so at DPR 2 one Bayer cell is 2×2 device px. Whether the tile gets smoothed when scaled is unknown; the pixel count checks it.

## Files

- `data/groups.ts`: `iconKindClass(src)`.
- `components/IconFilters.tsx` (new): the hidden `<svg>` filter defs.
- `pages/index.tsx`: mount `IconFilters` once.
- `components/Icons.tsx`, `components/Footer.tsx`, `components/Window.tsx`, `components/StartMenu.tsx`, `components/WorkSelector.tsx`: add the kind class to the icon `<img>`.
- `styles/globals.css`: per-palette icon filter rules.
- `.goodaf/2026-12-01-SCOTT-1067-icon-palette-filters/capture.mjs`, `pixelcount.mjs`: copied and adapted from `.goodaf/2026-11-30-SCOTT-1066-one-bit-palettes/` on main (task folder, not shipped).

## Steps

1. Add the `iconKindClass` helper and the classes on all five render sites. Update `components/icons.test.tsx` only if it breaks.
   - **Maurer's title-bar icon:** its `invert(1)` is an inline style (`components/Window.tsx:69,162`) that would override the palette filter. Make it a class, `ev3-icon-invert`. In Classic and Standard it inverts as now; under gray and the 1-bit palettes, the palette filter is prefixed with `invert(1)` for that class.
   - Files: `data/groups.ts`, the five components.
2. Build `IconFilters.tsx` with the three filters, mount it, and add the CSS rules (gray, bw, bw-dark). Files: `components/IconFilters.tsx`, `pages/index.tsx`, `styles/globals.css`.
3. Pixel check in Chrome at DPR 1 and 2:
   - Adapt `capture.mjs` so the mask is inverted: count only pixels inside icon `<img>` boxes (`.ev3-icon-pixel, .ev3-icon-art`).
   - Open the desktop, a work window (title icon), a folder in Large Icons and the Start menu.
   - Fix any non-#000/#fff pixels found.
4. Firefox and Safari: computer-use gets only read access to browsers, so the executor can't switch palettes there. These two are judged in the user's own check at the spike report, with the dev server running. The report asks the user to view 1-Bit W, 1-Bit B and Monochrome in both browsers. If the Safari dither fails there, the canvas fallback is that reply's follow-up. Before the report, the executor confirms in the Chrome check that the filter fails gracefully (an icon whose filter errors still shows) by pointing one rule at a missing `#id`.
5. Classic and Standard: screenshot against main at DPR 1. Icon regions must be pixel-identical.

## Keep or discard (spike, in place of Acceptance checks)

| Criterion (the ticket's line, in a few words) | How it's judged |
|---|---|
| Monochrome: every icon gray | Chrome shot under `gray`: `pixelcount.mjs` in a gray mode (every pixel has R=G=B) on icon boxes exits 0; Firefox and Safari by eye |
| 1-bit: only #000/#fff in icons, DPR 1 and 2 | `node .goodaf/2026-12-01-SCOTT-1067-icon-palette-filters/pixelcount.mjs <png> <mask.json>` on Chrome shots under `bw` and `bw-dark` at DPR 1 and 2 prints `colors: #000000 #ffffff` (plus transparent-area desktop/chrome colors excluded by the mask) and exits 0; Firefox and Safari by eye at DPR 2 (Retina) |
| Pixel icons crisp, art recognizably dithered | By eye at 16 px (title bar), 20 px (taskbar, Start) and 56/96 px (desktop, Large Icons) in all three browsers; screenshots go in the spike report |
| Classic and Standard unchanged | Chrome shots under `win95` and `standard` diffed against main's at DPR 1: zero differing pixels |
| Discard signal | No filter or fallback holds pure #000/#fff in one browser, or the art is unrecognizable at 16–20 px |

## Hard rules

- Full check: `yarn test` and `npx tsc --noEmit -p tsconfig.json`; lint: none in this repo: `next lint` prompts to set up ESLint.
- No new image files and no edits to existing icon images; filters only (the canvas fallback is the one exception, Safari only).
- No new packages. Playwright comes from the global `@playwright/cli` (as in SCOTT-1066's `capture.mjs`) and drives installed Chrome. Installing Playwright's Firefox or WebKit builds is a download and needs the user's yes, so Firefox and Safari are checked through the installed apps.
- `public/sk3tch/app.js` is untouched; Sk3tch's in-app icons are out of scope.

## Progress

- 2026-12-01 plan written
- 2026-12-01 step 1: `iconKindClass` helper, kind classes on the five render sites, Maurer title-bar invert moved to `.ev3-icon-invert`; `yarn test` and `tsc` pass
- 2026-12-01 step 2: `IconFilters.tsx` (threshold, inverted threshold, Bayer dither) mounted in `pages/index.tsx`; gray, bw, bw-dark icon rules in `globals.css`; `tsc` and `yarn test` pass, bw@1x smoke capture all #000/#fff
- 2026-12-01 step 3: `capture.mjs` (icon-only hit-tested masks) and `pixelcount.mjs` (one-bit, `--gray`, `--against`); Chrome gray/bw/bw-dark at DPR 1 and 2, 24 shots, all exit 0; Maurer's logo reclassified as a pixel icon after it vanished under 1-Bit B
- 2026-12-01 step 4: missing-filter probe (`url(#ev3-missing)` on bw pixel icons) leaves icons unfiltered in color, so failure is graceful; DPR 2 dither probe: 2×2 cells with near-threshold flips and a 1-px seam, still pure 1-bit; Firefox and Safari left to the user's check
- 2026-12-01 step 5: Classic and Standard against main (root checkout on a fresh port) at DPR 1, 8 shots: `pixelcount.mjs --against` exit 0, zero differing icon pixels; control pair fails as expected
- 2026-12-01 spike report: `report.md` and `shots/` crops; verdict keep, pending the user's Firefox and Safari check
- 2026-12-01 user change: Standard gets Monochrome's icon rules (`grayscale(1)`, Maurer title-bar `invert(1) grayscale(1)`); Chrome `pixelcount.mjs --gray` on standard × 4 views × DPR 1, 2: 8 exit 0; Classic against main: 4 exit 0
- 2026-12-01 user ask, finer dither on 2× screens: tried a half-px Bayer tile (`feImage` 2 CSS px) and an 8×8 Bayer in a 4 px box; Chrome renders any `feImage` cell under 1 CSS px blank (art went solid black), so reverted; an 8×8 Bayer at 1 CSS px cells works
- 2026-12-01 user change, canvas dither: `components/DitheredIcon.tsx` draws art under the 1-bit palettes as an 8×8 Bayer dither at device pixels (taskbar, title bar, Large Icons), SVG filter showing until it's ready; `tsc`, `yarn test` pass; Chrome gray/bw/bw-dark × 4 views × DPR 1, 2: 24 `pixelcount.mjs` exit 0, every visible 1-bit art icon is the canvas one; live switch bw → Monochrome → 1-Bit B swaps 5/5 art icons each way

## Decisions

- Normal: icon kind marked by a class from one helper (`iconKindClass`), not by `src` attribute selectors: next/image rewrites PNG `src` to `/_next/image?url=…`, which would make the selectors brittle. Reverse: delete the helper and select on `src`.
- Normal: pixel-icon threshold at 0.6 in sRGB, matching the chrome glyph tokens' dark/light split. Reverse: change `tableValues`.
- Normal: Maurer's `small-alt-logo.png` counts as art (dithered), not pixel. It's a scaled raster logo, not palette pixels. Reverse: add it to the pixel set in `iconKindClass`.
- Normal: 1-Bit B inverts through a second threshold filter with an inverted table, not by chaining `invert(1)`: one pass, and alpha is untouched. Reverse: use `url(#ev3-threshold) invert(1)`.
- Elevated: Firefox and Safari are judged in the user's check at the spike report, not by the executor. Options: install Playwright's Firefox/WebKit builds (a download, needs the user's yes), drive Safari with AppleScript (needs a Safari setting change), or the user's check. Chose the user's check: no download, no settings change, and visual correctness is the user's E2E. The Safari canvas fallback becomes a follow-up if it's needed. Reverse: approve the Playwright browser install and add them to `capture.mjs`.
- Normal: the `--p95-bitmap-filter` EV3-logo rule on `.classic-button` stays. The new rules out-specify it on taskbar icons (`:root[attr] .class` beats `.classic-button img[src]`); confirm in step 3. Reverse: n/a.
- Elevated: Maurer's `small-alt-logo.png` is a pixel icon after all, reversing the Normal line above. Situation: in the Chrome check under 1-Bit B, dithered as art (not inverted), the black-ink logo vanished on the black folder background and taskbar button, and its inverted title-bar copy vanished on the white active title bar. Options: keep it art and add Maurer-only invert rules, or class it with the pixel icons so it follows ink like them. Chose pixel: one list entry, and a dither of a solid black logo is a threshold anyway. The title-bar `.ev3-icon-invert` rules now invert first, then threshold (bw) or threshold-invert (bw-dark), so the logo matches the title text. Reverse: drop it from `PIXEL_ICONS` in `data/groups.ts` and restore the art-invert rules.

- User's direction (2026-12-01, after the report): Standard also gets the Monochrome icon filter, so Standard icons are no longer unchanged; only Classic is. Reverse: drop `[data-p95-theme='standard']` from the two `:is()` icon selectors in `styles/globals.css`.

- User's direction (2026-12-01): art under the 1-bit palettes is dithered on a canvas at device pixels with an 8×8 Bayer matrix, in every browser, not only as Safari's fallback; this departs from the hard rule "filters only". The `#ev3-dither` SVG filter stays as what shows until the canvas is ready, or if it fails. Reverse: unwrap the three `DitheredIcon` uses and delete `components/DitheredIcon.tsx` and the `.ev3-icon-dithered` rule.

## Parked asks


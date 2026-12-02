# Spike report: SCOTT-1067 Icons follow the selected palette (Monochrome and 1-bit) via filters

Verdict: keep, if your Firefox and Safari check agrees. In Chrome, every icon is gray under Monochrome and pure #000/#fff under both 1-bit palettes at DPR 1 and 2: filters for pixel icons, and for art a canvas 8×8 dither at device pixels (your change; filters alone can't dither finer than 1 CSS px). Classic stays pixel-identical to main, and Standard now takes Monochrome's gray icons (your change after the first report).

## Keep or discard

| Criterion | Result | Evidence |
|---|---|---|
| Monochrome: every icon gray | keep (Chrome) | `pixelcount.mjs <shot> <mask> --gray` on 8 Chrome shots (desktop, folder Large Icons, DUET and Maurer open; DPR 1 and 2): all exit 0, every icon pixel R=G=B. Firefox and Safari: your check |
| 1-bit: only #000/#fff in icons, DPR 1 and 2 | keep (Chrome) | `pixelcount.mjs <shot> <mask>` on 16 Chrome shots (bw and bw-dark × the same 4 views × DPR 1, 2): all exit 0, `colors: #000000 #ffffff`, 18k–250k icon pixels each. Firefox and Safari: your check |
| Pixel icons crisp, art recognizably dithered | keep (Chrome, by eye) | Pixel icons threshold cleanly at 16, 20 and 56 px (`shots/*-desktop@2x.png`, `*-title-bars@2x.png`, `*-taskbar@2x.png`). Light art reads well at 96 px (A Single Path, T3RRA, "Progress"). Dark art (DUET, it's just noise) dithers to sparse dots on black. At 16–20 px DUET is a dark textured square, as it is in Classic. Your eye decides this one |
| Classic and Standard unchanged | keep (Classic); Standard changed by your direction | `pixelcount.mjs <branch shot> <mask> --against <main shot>` on 8 Chrome shots (win95 and standard × 4 views, DPR 1): all exit 0, zero differing icon pixels. A win95-vs-standard control fails as it should (7342 px). After your change, Standard: `--gray` on 8 shots (DPR 1 and 2) all exit 0; Classic against main again 4 exit 0 |
| Discard signal | not hit in Chrome | Filters hold pure #000/#fff everywhere checked; no canvas fallback was needed in Chrome |

## What was tried

- Your change: art under the 1-bit palettes is now drawn by `components/DitheredIcon.tsx` on a canvas at device pixels with an 8×8 Bayer matrix (64 tones), in the taskbar, title bars and Large Icons. The SVG filter shows until the canvas is ready, and stays if it fails. Chrome: 24 shots across Monochrome, 1-Bit W and 1-Bit B at DPR 1 and 2 all pass `pixelcount.mjs`, and a live palette switch swaps all 5 art icons each way. At DPR 2, A Single Path's trail and T3RRA's figure now read at 96 px (`shots/canvas-vs-filter@2x.png`, filter left, canvas right).
- `iconKindClass(src)` in `data/groups.ts` marks each icon `ev3-icon-pixel` or `ev3-icon-art`. It's on all five render sites: desktop, taskbar, title bar, Start button, folder Large Icons.
- `components/IconFilters.tsx`: a hidden inline `<svg>`, mounted once in `pages/index.tsx`, with three filters. `#ev3-threshold` and `#ev3-threshold-invert` are a luminance matrix plus a discrete step at 0.6, with alpha stepped at 0.5. `#ev3-dither` is a 4×4 Bayer `feImage` tile plus an arithmetic add and a step at 0.5, with alpha restored by `in`.
- `styles/globals.css`: Monochrome uses `grayscale(1)` on both kinds. 1-Bit W thresholds pixel icons; 1-Bit B uses the inverted threshold. Both 1-bit palettes dither art. Classic gets no rule; Standard shares Monochrome's `grayscale(1)` (your change).
- Maurer's title-bar `invert(1)` moved from an inline style to `.ev3-icon-invert`, so palette rules can chain it.
- Chrome shots through Playwright with hit-tested masks: only the CSS pixels where an icon `<img>` is topmost are counted, so windows over desktop icons don't count.

## Found

- **Maurer's logo isn't art:** under 1-Bit B, dithered as art and not inverted, it vanished. Black on the black folder and taskbar, and its inverted title-bar copy white on the white active title bar. As a thresholded pixel icon, with the title-bar invert applied before the threshold, it reads in all three places (`shots/bw-dark-*`).
- **DPR 2 dither isn't a clean Bayer:** a flat #7a7a7a box at DPR 2 gives 2×2-device-px cells, but cells right at the threshold flip compared with DPR 1, and one tile column shows a 1-device-px seam. Making the tile image 16 px instead of 4 px changed nothing. Output stays pure 1-bit and the art still reads.
- **No device-pixel dither through SVG filters in Chrome:** Chrome rasterizes `feImage` at CSS-px scale. Bayer cells under 1 CSS px (a 2 px tile, or an 8×8 matrix in a 4 px box) render blank and the art goes solid black, so on a 2× screen a filter dither is at best 2×2 device px per cell. An 8×8 Bayer (64 tones, still 1 CSS px cells) does work.
- **Missing filter fails gracefully:** pointing the bw pixel rule at `url(#ev3-missing)` in Chrome leaves the icons in full color, not blank.
- **Dark thumbnails dither to near-black:** DUET and it's just noise mostly vanish into black under 1-Bit B. They're dark images, and art isn't inverted, per the spec.
- The old `.classic-button img[src='/images/small-alt-logo.png']` rule never matches: next/image rewrites `src` to `/_next/image?url=…`. The new class rules cover that icon now.

## Decisions

- Your direction: canvas dither with an 8×8 Bayer at device pixels for art in every browser, not only Safari's fallback, so this is no longer "filters only". Reverse: unwrap the three `DitheredIcon` uses and delete `components/DitheredIcon.tsx` and its CSS rule.
- Your direction: Standard also gets the Monochrome icon filter. Reverse: drop `[data-p95-theme='standard']` from the two `:is()` icon selectors in `styles/globals.css`.
- Elevated: Maurer's `small-alt-logo.png` vanished under 1-Bit B when treated as art. Chose to class it with the pixel icons (thresholded, inverted in 1-Bit B), with the title-bar rules inverting first, so it matches ink elsewhere and the title text in title bars. Reverse: drop it from `PIXEL_ICONS` in `data/groups.ts` and restore art-invert rules.
- Elevated: Firefox and Safari are judged in your check, not by the executor (no Playwright browser download, no Safari setting change). Reverse: approve the Playwright Firefox/WebKit install and add them to `capture.mjs`.
- Decided for you: icon kind marked by a class from one helper, not `src` selectors (next/image rewrites `src`).
- Decided for you: pixel-icon threshold at 0.6 in sRGB, matching the chrome glyphs' dark/light split.
- Decided for you: 1-Bit B inverts pixel icons through a second threshold filter with an inverted table, not a chained `invert(1)`.
- Decided for you: the `--p95-bitmap-filter` button-logo rule stays; the new class rules out-specify it.

## Asks

- none

## Not verified

- Firefox and Safari: computer-use only reads browsers, so palettes can't be switched there. Open the app in each and view Monochrome, Standard, 1-Bit W and 1-Bit B, at DPR 2 (Retina) for the 1-bit ones. Look at the desktop, a folder in Large Icons, an open work's title bar and the taskbar. Art now dithers on a canvas in every browser, so Safari's SVG `feImage` risk only touches the brief moment before the canvas is drawn.

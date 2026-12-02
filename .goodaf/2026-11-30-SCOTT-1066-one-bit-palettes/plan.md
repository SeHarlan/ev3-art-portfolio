# Plan: SCOTT-1066 Bring back true one-bit palettes: 1-Bit and 1-Bit Dark

Tier: Standard · visual diff
Branch: goodaf/SCOTT-1066-one-bit-palettes · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1066-one-bit-palettes
Tags: visual: all of it (palette CSS, bevels, dithers, Sk3tch chrome override)

## Approach

Palettes are token sets on `:root[data-p95-theme=…]` in `styles/globals.css`. Every chrome surface already reads the `--p95-*` tokens through Tailwind colors (`tailwind.config.js`) and the bevel/dither vars, so the build is two token blocks plus 1-bit overrides of the few derived vars that can't be expressed as two colors. `f0c6af6` shows the shape of the removed `bw` block and its arrow-glyph and bitmap-filter overrides; reuse that wiring, but with only `#000000` / `#ffffff` values.

- Theme keys: `bw` ("1-Bit", white surfaces, black ink) and `bw-dark` ("1-Bit Dark", inverse). Add to `THEMES` and `PALETTES` in `context/ThemeProvider.tsx`; the View menu (`components/DefaultMenu.tsx`), My Computer (`components/windows/Settings.tsx`) and `_document`'s pre-paint script all read those lists already.
- Bevels: in both 1-bit palettes, redefine `--p95-bevel-raised` / `--p95-bevel-sunken` / `--p95-bevel-window` as ink-only insets: a 1px outline all round plus a second ink line bottom-right (raised, window) or top-left (sunken/pressed). The base sunken bevel's `color-mix` must not apply in 1-bit.
- Grays become patterns: desktop, workspace, scrollbar track, toggled buttons (`.classic-button.active`, `.p95-dithered`) and the inactive title bar (`components/Window.tsx:133` uses `bg-windowsDarkGray`) get a 50% ink/paper checker. Build the checker as a 2×2 data-URI SVG with `shape-rendering='crispEdges'` at `background-size: calc(2 * var(--u))`, not the `conic-gradient` in `--p95-dither`, whose hard stops Chrome can anti-alias; if the conic version passes the pixel count, keep it.
- Disabled text (`.classic-button:disabled`, `.ev3-menu-item:disabled`, `--p95-text-disabled` users): in 1-bit, drop the emboss `text-shadow` and draw the text through the checker (`background: <checker>; -webkit-background-clip: text; color: transparent`). Disabled pixel glyphs use ink, not a gray.
- Desktop icon labels (`components/Icons.tsx`, `text-white` on the desktop) are unreadable on a checker: in 1-bit give the label a solid paper background with ink text.
- Sk3tch: its bundle sets `data-p95-theme` on `.p95-root` and scopes its own vars there (its `bw` uses grays). Override from `globals.css` with `:root[data-p95-theme='bw'] .p95-root` / `:root[data-p95-theme='bw-dark'] .p95-root` (higher specificity than the bundle's `.p95-root[data-p95-theme=…]`), setting the same 1-bit tokens and bevels. Sk3tch's paint color swatches and canvas stay in color (spec).
- Logos: `--p95-bitmap-filter: invert(1)` in `bw-dark` only, for the black EV3 logos on button faces (existing rule at `styles/globals.css` `.classic-button img[src=…logo…]`). All other images untouched.
- Scrollbar arrow glyphs: black in `bw`, white in `bw-dark` (copy the removed white-arrow block from `f0c6af6`).

## Files

- `context/ThemeProvider.tsx`: add `bw`, `bw-dark` to `THEMES` and `PALETTES`.
- `styles/globals.css`: two 1-bit token blocks, 1-bit bevels, checker, disabled text, icon labels, arrows, Sk3tch override.
- `components/Window.tsx`, `components/Icons.tsx`: only if a class hook is needed for the inactive title checker or icon labels (prefer CSS selectors on existing classes).
- `.goodaf/2026-11-30-SCOTT-1066-one-bit-palettes/pixelcount.mjs`: the pixel-count check (task folder, not shipped).

## Steps

1. Theme keys and labels in `ThemeProvider.tsx`; token blocks for `bw` and `bw-dark` in `globals.css` with every `--p95-*` color token set to `#000000` or `#ffffff` (icon tokens included: color glyph tokens map to ink or paper). Files: `context/ThemeProvider.tsx`, `styles/globals.css`. Checks: 1
2. 1-bit bevels, checker fills (desktop, workspace, scrollbar track, toggled buttons, inactive title bar), disabled text, desktop icon labels, arrows, logo invert. Files: `styles/globals.css`, maybe `components/Window.tsx`, `components/Icons.tsx`. Checks: 2
3. Sk3tch chrome override. Files: `styles/globals.css`. Checks: 2
4. Pixel-count script and browser checks under both palettes at DPR 1 and 2; fix any non-1-bit pixels found. Files: `.goodaf/…/pixelcount.mjs`, `styles/globals.css`. Checks: 1, 2

## Acceptance checks

| # | Done-when | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Both palettes listed, apply, survive reload | browser check: dev server, open My Computer and the View menu, pick "1-Bit", reload, then "1-Bit Dark", reload | both labels listed in both places; `document.documentElement.dataset.p95Theme` is `bw` / `bw-dark` after each reload and the chrome is recolored | browser check |
| 2 | Only #000/#fff in chrome, DPR 1 and 2 | `node .goodaf/2026-11-30-SCOTT-1066-one-bit-palettes/pixelcount.mjs <png> <mask.json>` on Playwright full-page screenshots taken under each palette at `deviceScaleFactor` 1 and 2, with a work window (one active, one inactive), an open menu showing a disabled item, and the Sk3tch window open; the mask lists the bounding boxes of every `img`, `canvas`, `iframe`, `video` and Sk3tch color-swatch element, read from the page with `getBoundingClientRect` | script prints `colors: #000000 #ffffff` and exit 0 for all 4 screenshots; any other color prints its count and a sample coordinate and exits 1 | new script: the spec's own oracle, nothing else measures it |

## Hard rules

- Full check: `yarn test` and `npx tsc --noEmit -p tsconfig.json`; lint: none in this repo: `next lint` prompts to set up ESLint.
- Standard (`gray`) stays `DEFAULT_THEME`; Standard and Classic must look unchanged.
- Don't edit `public/sk3tch/app.js`; the Sk3tch override lives in `styles/globals.css`.
- `pixelcount.mjs` reads PNGs with `sharp` (already in `node_modules` via Next); no new packages.

## Progress

- 2026-11-30 plan written
- 2026-11-30 step 1: `bw`/`bw-dark` keys and labels, ink/paper token blocks; checks 1 pass
- 2026-11-30 step 2: ink bevels, SVG checker (desktop, track, toggled, inactive title), disabled text through the checker, paper-boxed labels on the checker, white arrows and logo invert in 1-Bit Dark, tray logos thresholded, underlines as borders; checks 2 pass for the 4 host-menu shots (`colors: #000000 #ffffff` at 1x and 2x, both palettes); Sk3tch shots wait on step 3
- 2026-11-30 step 3: Sk3tch's `.p95-root` takes the one-bit tokens; its raised/sunken bevels, conic dither, screen and workspace fills, disabled menu text and access-key underlines overridden (full view's frame keeps no bevel); checks 2 pass for all 8 shots (host menu and Sk3tch Edit menu with 2 disabled items, both palettes, 1x and 2x)
- 2026-11-30 step 4: `capture.mjs` + `pixelcount.mjs` rerun on 8 shots, all `colors: #000000 #ffffff`, exit 0; Standard and Classic diffed against main at 1x/2x (View menu open, My Computer open): only the two added palette options differ; checks 1, 2 pass
- 2026-11-30 simplify: 7 edits (one `^='bw'` prefix, one disabled-text rule, desktop label in the paper-box rule, about-link in the underline rule, honest `--p95-text-disabled` comment, logo threshold hook moved to `Links` so Welcome's logos get it too); then a Welcome-at-load shot found an anti-aliased list bullet, fixed with a pixel-font bullet; all checks pass (check 1; check 2 on 12 shots incl. Welcome, both palettes, 1x and 2x; tsc; yarn test)

## Decisions

- Normal: theme keys `bw` and `bw-dark`, labels "1-Bit" and "1-Bit Dark": matches the removed palette's key and label. Reverse: rename in `THEMES`/`PALETTES` and the CSS selectors.
- Normal: Sk3tch receives the host theme key unchanged, and host CSS overrides its vars by the `<html>` attribute; Sk3tch stores any key (`setTheme` just sets it). Reverse: map both to `bw` in `components/windows/Sk3tch.tsx`.
- Normal: 50% checker for every gray fill, one pattern site-wide. Reverse: swap the data-URI per surface.
- Normal: desktop icon labels get a solid paper background in 1-bit, for legibility on the checker. Reverse: drop the rule.

- Elevated: labels of toggled buttons (pressed taskbar item, selected My Computer option) sit on a paper box over the checker, like the inactive title and desktop labels; on the bare checker they were hard to read. Spec says only that the gray fill becomes a checker. Reverse: drop the `.classic-button.active > …` / `[aria-pressed='true'] > …` selectors from the paper-box rule in `styles/globals.css`.
- Normal: inactive title text sits on a paper box over the checker; class hook `ev3-title-inactive` in `components/Window.tsx`. Reverse: drop the class and its rules.
- Normal: desktop labels wrapped in `<span class="ev3-desktop-label">` (`components/Icons.tsx`) so only the text gets the paper box. Reverse: unwrap and drop the rule.
- Normal: the Instagram/X logos (inline SVG, in the tray and Welcome) are thresholded with `filter: contrast(1000)` on an opaque box (hook `ev3-links` on the `Links` root, `components/Links.tsx`): Chrome anti-aliased them even with `shape-rendering: crispEdges` computed. Reverse: drop the hook and rule (they then show gray edges).
- Normal: in 1-bit, `.underline` draws as a 1px `border-bottom` (same y as the text decoration, checked at 1x/2x), since the decoration's fractional end pixel anti-aliases to gray. Reverse: drop the rule.
- Normal: My Computer's option rows wrap (`flex-wrap`), so four palette buttons fit its 300px window. Reverse: remove `flex-wrap` in `components/windows/Settings.tsx`.
- Normal: text-field placeholders use plain ink in 1-bit, not the checker. Reverse: add a checker `background-clip: text` rule for `.p95-field input::placeholder`.
- Normal: check 2's screenshots come from `capture.mjs` beside `pixelcount.mjs`: Playwright imported from the global `@playwright/cli` (not a repo dependency), installed Google Chrome, Next's dev badge hidden, and the folder's Maximize item set `disabled` (it is on small screens) for the host disabled item; a second shot per palette/DPR has Sk3tch open with its Edit menu (Undo/Redo disabled). Reverse: edit `capture.mjs`.

- Normal: Sk3tch overrides are one nested block under `:root:is(bw, bw-dark) .p95-root` (compiled by the repo's `tailwindcss/nesting`); full view keeps its black `--p95-full-bg`, and its frame keeps no bevel. Reverse: delete the block and the `.p95-root` selector on the token block.

- Normal: in 1-bit, `.list-disc` bullets use the pixel font's `•` (`list-style-type: '\2022\00a0\00a0'`), since Chrome anti-aliases a disc marker (found on Welcome at 1x). Reverse: drop the rule.
- Normal: both one-bit palettes are selected with `:root[data-p95-theme^='bw']` (simplify), same specificity as the old `:is()` list. Reverse: spell out both keys.

- Elevated (review F2): the Start menu banner gets the checker, and its "EV3" label a paper box. Situation: the banner was a gray fill that rendered solid ink in one-bit; on the checker the rotated label needed a paper box, which landed on half pixels. Options: (a) `::first-line` background, no padding, unlike the other paper boxes; (b) a selector on Tailwind classes (`.bg-windowsDarkGray > p > span`); (c) class hook `ev3-start-banner` plus a `<span>`, like `ev3-desktop-label`/`ev3-links`. Choice: (c), with `filter: contrast(1000)` on the opaque banner to threshold the rotated box's edges, the codebase's existing fix for anti-aliasing it can't control. Why: consistency with the other hooks and paper boxes. Reverse: drop the hook, the span and the two selectors/rules in `styles/globals.css`; the banner is then a plain checker with paper text.
- Normal (review F1): the round-brush size preview in Sk3tch is thresholded with `filter: contrast(1000)` on `.p95-size[data-shape='circle']` in one-bit; an SVG mask with `crispEdges` still left gray edges. Reverse: drop the rule.

## Parked asks

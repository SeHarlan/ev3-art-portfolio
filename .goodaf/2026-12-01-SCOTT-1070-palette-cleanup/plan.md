# Plan: SCOTT-1070 Palette cleanup: 1-Bit B default, Standard becomes Monochrome, Sk3tch follows portfolio

Tier: Standard
Branch: goodaf/SCOTT-1070-palette-cleanup · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1070-palette-cleanup
Tags: visual: palette CSS in `styles/globals.css` and Sk3tch's View menu inside the portfolio

## Approach

Palettes live in `context/ThemeProvider.tsx` (`THEMES`, `PALETTES`, `DEFAULT_THEME`). `pages/_document.tsx`, `components/DefaultMenu.tsx` and `components/windows/Settings.tsx` read from there, so they need no logic changes. The new Monochrome takes key `gray` with the values of today's `standard` block (`styles/globals.css:103-125`), which equal Sk3tch's bundled gray. Delete the old Monochrome override block (`globals.css:127-133`, including its `.p95-root` half) and drop `standard` from every selector, including SCOTT-1067's icon rules (`globals.css:373`, `:391`). Sk3tch already follows the portfolio: `components/windows/Sk3tch.tsx` passes `theme` to `mountPaintUi`/`ui.setTheme`, and the portfolio CSS styles `.p95-root` from `:root[data-p95-theme]`. No change there beyond the hide. Hide Sk3tch's theme items with CSS scoped to `[data-sk3tch-host]`, which covers only the portfolio, so the standalone app is untouched. The items are `.p95-menu-item[data-shell^='theme-']` in the View dropdown (vendored `public/sk3tch/app.js`, order: … Warp, separator, theme-gray, theme-win95, theme-bw, separator, Full View). Also hide the separator that directly follows `[data-shell='theme-bw']`, so only one separator is left between Warp and Full View.

## Files

- `context/ThemeProvider.tsx`: `THEMES` = bw-dark, bw, gray, win95; `PALETTES` in order 1-Bit B, 1-Bit W, Monochrome (`gray`), Classic; `DEFAULT_THEME` = `bw-dark`; update the header comment.
- `styles/globals.css`: the gray block takes the standard values for `:root` and `.p95-root`; remove the old Monochrome block and every `standard` reference; add the Sk3tch theme-item hide rules beside the existing `[data-sk3tch-host] .p95-root` rule; update comments that name Standard or the old Monochrome.
- `components/sk3tchStyles.test.tsx`: guard test for the hide (see check 3).

## Steps

1. Palette list, order and default in `ThemeProvider.tsx`. Files: `context/ThemeProvider.tsx`. Checks: 1
2. CSS: gray takes standard's values, old Monochrome removed, `standard` gone everywhere, 1067 icon selectors become `[data-p95-theme='gray']`. Files: `styles/globals.css`. Checks: 2
3. Hide Sk3tch's theme items and the extra separator under `[data-sk3tch-host]`. Add a test that reads `public/sk3tch/app.js` and `styles/globals.css`: the bundle still emits `theme-${…}` data-shell items in its View menu, and globals.css has the hiding rule. This catches a future bundle rebuild renaming those attributes. Files: `styles/globals.css`, `components/sk3tchStyles.test.tsx`. Checks: 3

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Four palettes in order; first-time default 1-Bit B, no flash | Browser check: dev server, clear `localStorage` key `ev3-p95-theme`, reload; open the View menu and My Computer's Color palette | `<html data-p95-theme="bw-dark">` from first paint; both lists read 1-Bit B, 1-Bit W, Monochrome, Classic | browser check |
| 2 | Sk3tch chrome matches each of the four palettes | Browser check: open Sk3tch, switch through all four palettes from the portfolio View menu | Sk3tch's `.p95-root` has the same `data-p95-theme` as `<html>` each time, and its chrome colors match the portfolio windows (computed `--p95-face` on `.p95-root` equals `:root`'s) | browser check |
| 3 | No theme items or doubled separator in Sk3tch's View menu | `yarn test` (new test in `components/sk3tchStyles.test.tsx`), plus a browser check: open Sk3tch's View menu | Test passes; the menu reads Zoom items, separator, Bloom, Warp, one separator, Full View | new test `components/sk3tchStyles.test.tsx`: the hide depends on the vendored bundle's internal `data-shell` names / browser check |

## Hard rules

- Full check: `yarn test`; lint: none in this repo: no ESLint config, and `next lint` would prompt to set one up.
- Don't edit `public/sk3tch/app.js` (vendored; its header says rebuild in the Sk3tch repo).
- The hide rules must be scoped to `[data-sk3tch-host]`.

## Progress

- 2026-12-01 plan written
- 2026-12-01 step 1: THEMES/PALETTES are 1-Bit B, 1-Bit W, Monochrome (gray), Classic; DEFAULT_THEME bw-dark; checks 1 pass (SSR `<html data-p95-theme="bw-dark">` with localStorage cleared; My Computer and View menu both list 1-Bit B, 1-Bit W, Monochrome, Classic)
- 2026-12-01 step 2: gray block takes Standard's values on `:root` and `.p95-root`; old Monochrome block and every `standard` selector removed (1067 icon rules now `[data-p95-theme='gray']`); checks 2 pass (clicking each My Computer palette: Sk3tch `.p95-root` `data-p95-theme` equals `<html>`'s for bw-dark, bw, gray, win95, and 9 chrome tokens incl. `--p95-face` equal `:root`'s; Sk3tch caught up ~1s after each click because the browser pane was hidden, which throttles its frames)
- 2026-12-01 step 3: `[data-sk3tch-host]` hides `.p95-menu-item[data-shell^='theme-']` and the separator after them; guard test in `components/sk3tchStyles.test.tsx`; checks 3 pass (`yarn test` exit 0, 67 pass incl. the new test; Sk3tch's View menu shows Zoom In, Zoom Out, Actual Size, sep, Glow, Warp, one sep, Full View). Steps 2 and 3 share one commit, since both edit `styles/globals.css`.
- 2026-12-01 simplify: 1 edit (guard test matches the bundle's strings, not its minified identifiers, and checks the CSS rule with one `includes`); skipped: dropping the `.p95-root` half of the gray block (it keeps Sk3tch matching if a rebuild changes its bundled gray); all checks pass (`yarn test` exit 0, 67 pass; browser checks 1–2 and check 3's menu check still hold because simplify changed only the test file)

## Decisions

- Normal: new Monochrome's key: `gray`, Sk3tch's own key for this exact gray, so its bundled tokens agree. Reverse: rename the key back to `standard` in `THEMES`/`PALETTES` and the CSS.
- Normal: saved `standard` values: no migration; `_document`'s script ignores unknown keys, so they fall back to the 1-Bit B default (a temporary palette, so few visitors are affected). Reverse: map `standard` to `gray` in `_document`'s inline script.
- Normal: hide by CSS, not a bundle option, so the hide needs no Sk3tch-repo change; the test guards it against bundle drift. Reverse: delete the rules.

- Normal: steps 2 and 3 committed together, since both edit `styles/globals.css`. Reverse: none needed; the Progress lines record each step's checks.
- Normal: the separator hide matches `[data-shell^='theme-'] + .p95-separator`, not `[data-shell='theme-bw'] + …` as the plan said, so it holds if Sk3tch reorders its themes. Reverse: name `theme-bw` in the selector.
- Normal: dev port 3070 not recorded in `goodaf-port`; the worktree isolation blocks writes to the shared `.git` dir, and the server was only for this session's checks. Reverse: write the port there from the root checkout.

## Parked asks

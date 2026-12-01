# Plan: SCOTT-1058 Working View/Edit/Help menus

Tier: Standard (replaces the fallback menu row in `components/Window.tsx`, shown only by Folder, Find and My Computer)
Branch: goodaf/SCOTT-1058-view-edit-help-menus · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1058-view-edit-help-menus
Tags: visual: the new menu row and its dropdown panels

## Approach

Replace the three `<p>` placeholders in `Window.tsx`'s `menu ? … : …` fallback with a new `DefaultMenu` component rendered there, so only windows with no `menu` prop (Folder, Find, My Computer) get it. Each title is a headlessui `Menu` (already used by `StartMenu.tsx`), which gives open on click, close on outside click and Escape, and keyboard nav without new code. Panels reuse StartMenu's look (`p95-chrome bg-windowsGray text-windowsText classic-border`, `ev3-menu-item` rows) and hang below the title, above the window's content box. Items wire existing state only: `groupBy`/`setGroupBy` and `openState`/`minimizedState`/`handleOpen` from `useWindowsContext`, `theme`/`setTheme` from `useThemeContext`, `randomArtPick` from `data/groups`, and Window's own `handleMaximize`/`isMdScreen` passed in as props.

## Files

- `components/DefaultMenu.tsx`: new; the View/Edit/Help titles and their headlessui dropdowns.
- `components/Window.tsx`: fallback branch renders `<DefaultMenu onMaximize={handleMaximize} canMaximize={!isMdScreen} />` instead of the placeholders.
- `components/PixelGlyph.tsx`: add a Win95 radio-bullet glyph for the checked choice.
- `components/windows/windows.test.tsx`: one static-markup test for the row.

## Steps

1. Build `DefaultMenu` with all items, and render it from `Window.tsx`'s fallback branch. Titles keep the underlined first letter and `ev3-menu-item` hover. View: "Arrange by" choices Year / Media / Experience (from Settings' `GROUP_BY_OPTIONS` labels; export and reuse rather than copy), a divider, Palette Standard / Classic (reuse Settings' `PALETTES`), a divider, Maximize (disabled when `canMaximize` is false), Minimize all, Close all. Edit: Find…, Random piece. Help: Welcome, a divider, Instagram, Twitter. Files: `components/DefaultMenu.tsx`, `components/Window.tsx`, `components/windows/Settings.tsx`, `components/PixelGlyph.tsx`. Checks: 1, 2, 3
2. Add the static test: Folder, Find and Settings windows render View, Edit and Help as `<button>`s (no disabled `<p>` placeholders), and a window passing its own `menu` (e.g. Home) doesn't. Files: `components/windows/windows.test.tsx`. Checks: 4

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | View/Edit/Help open their lists; outside click or Escape closes | browser check: dev server, open My Computer, Find and a Folder from Start; click each title, then click the desktop; reopen and press Escape | each list appears under its title over the content; outside click and Escape close it | browser check |
| 2 | Arrange by / Palette change setting, check moves, My Computer agrees | browser check: from a Folder's View pick Media, then Palette Classic | Start menu groups by Media (the old-grouping folder closes, as Settings already does); palette switches; reopening View shows the bullet on Media and Classic; My Computer's pressed buttons match | browser check |
| 3 | Maximize / Minimize all / Close all; Find…, Random piece, Welcome open; Instagram, Twitter new tab | browser check: run each item from Find's menu | Maximize toggles Find's size; Minimize all leaves no window shown, taskbar buttons restore them; Close all closes every window; Find… raises Find; Random piece opens a work on a piece; Welcome opens Welcome; social items open `https://www.instagram.com/ev3_art/` and `https://twitter.com/EV3_art` in a new tab | browser check |
| 4 | the row is real menus only where no `menu` is passed | `yarn test` (the suite runs as one chain; the new test is in `windows.test`) | the new test passes | new test in `components/windows/windows.test.tsx`: guards the fallback branch from regressing to placeholders |

## Hard rules

- Full check: `yarn test` and `npx tsc --noEmit`; lint: none in this repo: no ESLint config, so `next lint` prompts to set one up.
- Don't change windows that pass their own `menu`; their row markup stays as is.
- Don't add a dependency: headlessui is already in `package.json`.

## Progress

- 2026-11-30 plan written
- 2026-11-30 step 1: DefaultMenu (View/Edit/Help dropdowns) rendered from Window's fallback; checks 1, 2, 3 pass (browser: in-app pane for Folder, Find, My Computer open/close and Arrange by Media + Palette Classic; headless Playwright for each item's effect, keyboard Enter, small-screen Maximize disabled, social links opening new tabs)
- 2026-11-30 step 2: static test SCOTT-1058 in windows.test (Folder, Find, My Computer titles are menu buttons, no placeholders; Welcome has none); checks 4 pass
- 2026-11-30 simplify: 6 edits (dropped unused clsx import and the dead role override headlessui replaces; shared `hooks/useRandomPick.ts` for Find's Randomize and Random piece; Instagram/Twitter URLs exported from Links.tsx; one-expression minimizeAll; DefaultMenu memoized with a stable `handleMaximize` via useCallback so drag frames skip it); all checks pass (`yarn test`, `tsc`, checks 1–3 rerun headless). Skipped: altitude reviewer's proposal to make Window raise on focus only after Tab instead of deferring opens, since it changes activation for every window (left for review); reusing StartMenu's `Label`/divider (its extra span breaks the title markup); merging LinkItem into Item (minor)

## Decisions

- Normal: dropdown mechanism: headlessui `Menu` per title, as StartMenu does, since it already handles outside click, Escape and focus; `MenuDropdown.tsx` lacks Escape and check marks. Reverse: swap to `MenuDropdown` with an Escape handler.
- Normal: checked choice shown as Win95's radio bullet (a new PixelGlyph), since Arrange by and Palette are one-of-many. Reverse: use a check-mark glyph instead.
- Normal: Arrange by from a Folder can close that same folder when its group isn't in the new grouping; this is `setGroupBy`'s existing behavior from Settings, kept as is. Reverse: skip stale-closing for the calling window in `setGroupBy`.
- Normal: Minimize all minimizes every open window, the calling one included; Close all sets every window closed. Both act on `openState`/`minimizedState` directly. Reverse: exclude the calling window.
- Normal: Random piece keeps its own last-pick ref so two picks in a row differ, like Find's Randomize. Reverse: drop the ref.
- Normal: switching to a neighboring title on hover while a menu is open (Win95 menu-bar tracking) is left out; each title opens on its own click. Reverse: share open state across the three menus.
- Normal: items that open another window (Find…, Random piece, Welcome) run three animation frames after the click: headlessui refocuses the menu title two frames after an item's click or Enter, and Window raises itself on focus, so an immediate open was covered by the calling window (seen: Help → Welcome from Find left Find on top). Reverse: call handleOpen directly in `DefaultMenu.tsx` and stop Window raising on that refocus instead.
- Normal: Settings' `PALETTES` and `GROUP_BY_OPTIONS` moved to `context/ThemeProvider.tsx` and `data/groups.ts` rather than exported from Settings, since Settings imports Window and Window now imports DefaultMenu (an import cycle). Reverse: export them from Settings.
- Normal: `styles/globals.css` gets a disabled `.ev3-menu-item` style (embossed gray, no highlight, as `.classic-button:disabled`), the open-title highlight, and glyph ink following the highlight on hover/active, so the bullet turns white with its row. Reverse: drop those rules.
- Normal: social links are `<a target="_blank" rel="noopener noreferrer">` items with the URLs from `components/Links.tsx`. Reverse: route them through `window.open`.

## Parked asks

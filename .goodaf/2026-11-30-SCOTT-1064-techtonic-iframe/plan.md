# Plan: SCOTT-1064 Techtonic window: iframe the site, Seed and About menus

Tier: Standard · risk: security headers (Techtonic `vercel.json` drops `X-Frame-Options: DENY` / `frame-ancestors 'none'`) · two repos (Techtonic + portfolio) · visual
Branch: goodaf/SCOTT-1064-techtonic-iframe · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1064-techtonic-iframe
Techtonic side: branch goodaf/SCOTT-1064-allow-ev3-framing · Worktree: /Users/scottharlan/Scottys art/Techtonic/.claude/worktrees/SCOTT-1064-allow-ev3-framing (created in step 1)
Tags: visual: the Techtonic window's iframe, Seed dropdown and About view

## Approach

Techtonic side: `vercel.json`'s one global header rule (`source: "/(.*)"`, a single rule that `src/pages/live/live-route.test.ts` already pins) gets `Content-Security-Policy: frame-ancestors 'self' https://ev3.art https://www.ev3.art http://localhost:*`, and its `X-Frame-Options` entry goes; the other three headers, redirects and rewrites stay byte-for-byte. `pushSeed` in `src/pages/canvas/seed-url.ts` (used by the canvas, title, lab and live pages; root `/` is `CanvasPage`, `src/App.tsx:29`) calls `replaceState` instead of `pushState` when the page is framed (`win.top !== win.self`); `SeedWindow` gains optional `top?: unknown; self?: unknown`, so the real `window` fits and the existing fakes in `seed-url.test.ts` (which omit both, so `undefined === undefined`, not framed) keep passing.

Portfolio side: `components/windows/Techtonic.tsx` follows `Remember.tsx`'s iframe pattern and DUET's Seed + About pattern. A `view` state (`"site" | "about"`). The iframe sits in an `absolute inset-0 bg-black` div made `invisible` while About shows, so Go back doesn't reload it; it uses `usePieceFocus(WINDOWS.TECHTONIC, view === "site")` (`iframeRef`, `onLoad={focusPiece}`), `title="techtonic"`, `allow="fullscreen"`, `className="w-full h-full border-0 block"`. Its `src` comes from a seed state through `techtonicSrc(seed)`: `""` → `https://techtonic.ev3.art/`, otherwise `https://techtonic.ev3.art/?seed=<encodeURIComponent(seed)>`. Using or clearing a seed sets the seed, bumps a load counter and switches to the site view; the iframe has `key={`${seed}-${loadCount}`}`, as `Remember.tsx:39-41,58` does, so it remounts and reloads even when the seed is unchanged (the framed page shuffles its own seed with `replaceState`, which the parent's `src` never sees), and a remount adds no Back entry on ev3.art where setting a live iframe's `src` would. Menu: Seed (`SeedDropdown`, as DUET's) then About. About is a `p-4 absolute top-0 left-0 h-full w-full overflow-auto bg-windowsPaper` div, `block`/`hidden`, holding the spec's two paragraphs, then "View the full standalone app " + `<a href="https://techtonic.ev3.art" target="_blank" rel="noopener noreferrer">here</a>` + ".", then DUET's Go back `classic-button`. `TECHTONIC_MINT` stays in `data/windows.ts` for Home; the window stops importing it. The site URL and `techtonicSrc` live in `Techtonic.tsx`, exported for the test, since nothing else uses them.

## Files

Techtonic (its worktree):
- `vercel.json`: the CSP value and no `X-Frame-Options`.
- `src/pages/canvas/seed-url.ts`: optional `top`/`self` on `SeedWindow`; framed `pushSeed` replaces.
- Oracle tests (test-author, new files): see Oracle targets.

Portfolio (this worktree):
- `components/windows/Techtonic.tsx`: iframe, Seed, About, Go back; no mint button or Visit; exports `techtonicSrc(seed: string): string`.
- `components/windows/windows.test.tsx`: Techtonic joins the `windows` map (so B5's menu-order rule covers it), plus a test of its markup and `techtonicSrc`.

## Steps

1. Techtonic worktree, before the oracles are written (execute §2): `git -C "/Users/scottharlan/Scottys art/Techtonic" worktree add .claude/worktrees/SCOTT-1064-allow-ev3-framing -b goodaf/SCOTT-1064-allow-ev3-framing main` (on a name clash add `-2`, `-3`, and update this plan's paths), then `bun install --frozen-lockfile` there (`bun.lock` is main's). Its `.claude/worktrees/` is already git-ignored. Link the Techtonic root's git-ignored `.env*` files into it, as worktree setup does. Files: —. Checks: —.
2. Techtonic `vercel.json` and `seed-url.ts` changes until the oracles pass; run Techtonic's full check; commit on the Techtonic branch. Files: the Techtonic files above. Checks: 2, 3.
3. Portfolio: rewrite `Techtonic.tsx` as in the Approach; update `windows.test.tsx`. Run the portfolio full check. Files: the portfolio files above. Checks: 1 (test half).
4. Browser checks for check 1. Production techtonic.ev3.art still refuses framing until Scott deploys, so: start the Techtonic worktree's Vite dev server (`bun run dev -- --port <free port> --strictPort`; Vite applies no `vercel.json` headers) and this worktree's portfolio dev server on a free port; in the browser, open the Techtonic window, confirm the iframe's `src` is `https://techtonic.ev3.art/` (production shows the browser's blocked-frame page: expected), then, for debugging only, point the iframe's `src` at the Techtonic dev server's `/` from the console to see the site load at 1280x800 and take keys after a click. Then Seed → `42` and confirm `src` becomes `https://techtonic.ev3.art/?seed=42`; Seed → `42` again and confirm a new `load` (the frame remounted); clear it and confirm the plain URL, and clear again for another `load`; across these, the parent's `history.length` doesn't grow; About → read text and link attributes; Go back → the frame's `src` and content unchanged (no reload: same `contentWindow`, no new `load` event). Stop both servers when done. Files: —. Checks: 1.

## Acceptance checks

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Window shows the site in an iframe; menu Seed, About; seed reloads with `?seed=`, even when unchanged; About text and "here" link; Go back doesn't reload | `yarn test` in this worktree (runs `windows.test.tsx`), and the step 4 browser check at 1280x800 | test passes: Techtonic's menu labels are `Seed`, `About`; markup has one `<iframe` with `src="https://techtonic.ev3.art/"` and `allow="fullscreen"`, no `Mint now`, no `Visit`; the About div has both paragraphs verbatim and an `<a>` with text `here`, `href="https://techtonic.ev3.art"`, `target="_blank"`, `rel="noopener noreferrer"`; `techtonicSrc("")` is `https://techtonic.ev3.art/`, `techtonicSrc("42")` is `https://techtonic.ev3.art/?seed=42`, `techtonicSrc("a b&c")` is `https://techtonic.ev3.art/?seed=a%20b%26c`. Browser: as step 4 describes; no new console errors beyond the blocked frame and main's known hydration `style` warning | updated `windows.test.tsx` plus browser check |
| 2 | Techtonic branch: CSP `frame-ancestors 'self' https://ev3.art https://www.ev3.art http://localhost:*`, no `X-Frame-Options`, other headers unchanged | the Oracle target's Run command for the headers, in the Techtonic worktree | passes | oracle `src/pages/frame-headers.test.ts` |
| 3 | Techtonic branch: framed new seed replaces the history entry; standalone still adds one | the Oracle target's Run command for `pushSeed`, in the Techtonic worktree | passes; existing `src/pages/canvas/seed-url.test.ts` still passes | oracle `src/pages/canvas/seed-url.framed.test.ts` |

## Oracle targets (risk)

- The header rule; risk: security headers. `vercel.json`'s `headers` is still one rule with `source: "/(.*)"`; its headers are exactly, in order: `Content-Security-Policy: frame-ancestors 'self' https://ev3.art https://www.ev3.art http://localhost:*`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(self), microphone=(), geolocation=(), payment=()`; no `X-Frame-Options` key in any case; `redirects` and `rewrites` equal main's.
  - Interface: `vercel.json` read with `readFileSync`, as `src/pages/live/live-route.test.ts` does
  - Tests: `/Users/scottharlan/Scottys art/Techtonic/.claude/worktrees/SCOTT-1064-allow-ev3-framing/src/pages/frame-headers.test.ts`
  - Run: `bun test src/pages/frame-headers.test.ts` in the Techtonic worktree
- Framed `pushSeed`; risk: the framed site's history behavior. With a fake `SeedWindow` whose `top` and `self` are different objects, `pushSeed(win, 'b')` calls `replaceState` once with a URL whose `seed` is `b` and never calls `pushState`; with `top` and `self` the same object, it calls `pushState` once and never `replaceState`; with neither set, it calls `pushState` (today's behavior). Other query params in `location.href` survive in both cases.
  - Interface: `pushSeed(win: SeedWindow, seed: string): void` and `type SeedWindow` (gains `top?: unknown; self?: unknown`), imported from `./seed-url`
  - Tests: `/Users/scottharlan/Scottys art/Techtonic/.claude/worktrees/SCOTT-1064-allow-ev3-framing/src/pages/canvas/seed-url.framed.test.ts`
  - Run: `bun test src/pages/canvas/seed-url.framed.test.ts` in the Techtonic worktree

Oracle commit: cf84fc12fa48ce96ac32ff9ca9c7f5440bec321a (Techtonic branch goodaf/SCOTT-1064-allow-ev3-framing)
Oracle paths: /Users/scottharlan/Scottys art/Techtonic/.claude/worktrees/SCOTT-1064-allow-ev3-framing/src/pages/frame-headers.test.ts, /Users/scottharlan/Scottys art/Techtonic/.claude/worktrees/SCOTT-1064-allow-ev3-framing/src/pages/canvas/seed-url.framed.test.ts
Red run: skeleton Techtonic commit 3c49c7e5 (`pushSeed` inverted push/replace and drops other params; `vercel.json` adds a second `/` rule with a partial CSP and swaps the two redirects). `bun test src/pages/frame-headers.test.ts` → 0 pass 4 fail, all `expect`: sources `["/", "/(.*)"]` ≠ `["/(.*)"]`; first rule's headers ≠ the 4-header list; keys contain `x-frame-options`; redirects order ≠ main's. `bun test src/pages/canvas/seed-url.framed.test.ts` → 0 pass 5 fail, all `expect`: framed kinds `["push"]` ≠ `["replace"]`; framed `noWarp` kept false ≠ true; standalone kinds `["replace"]` ≠ `["push"]`; standalone `noWarp` false ≠ true; neither-set kinds `["replace"]` ≠ `["push"]`.

## Hard rules

- Full check (portfolio): `yarn test`, `npx tsc --noEmit` and `yarn build`; lint: none in this repo (`next lint` starts interactive setup).
- Full check (Techtonic worktree): `bun test ./src ./packages ./scripts` and `bun run build`; lint: `bun run lint`.
- Step 1 runs before execute's §2 Oracles: the oracle files live in the Techtonic worktree, and the Oracle commit is a Techtonic-branch commit, checked there with `git -C "<Techtonic worktree>" show --stat <commit>`.
- All Techtonic edits and commits happen in its SCOTT-1064 worktree on its own branch: never in `/Users/scottharlan/Scottys art/Techtonic` itself and never on its `main`; another task's `direct-about-copy` worktree there is not this task's. Don't push or deploy either repo; merging and deploying the Techtonic branch is Scott's call, outside this task's wrap. The report names the Techtonic branch and its head SHA.
- Never point the committed iframe `src` at localhost; the dev-server URL is set from the browser console during step 4 only.

## Progress

- 2026-11-30 plan written
- 2026-11-30 plan check: 1 must-fix fixed, 2 notes adopted, 0 dismissed
- 2026-11-30 step 1: Techtonic worktree on goodaf/SCOTT-1064-allow-ev3-framing (from main 366cc428), bun install --frozen-lockfile, .env linked; no checks
- 2026-11-30 step 2: Techtonic commit 9b68bacb: vercel.json CSP frame-ancestors, no X-Frame-Options; framed pushSeed replaces; `bun test ./src ./packages ./scripts` 1063 pass 0 fail, `bun run build` and `bun run lint` exit 0; checks 2, 3 pass
- 2026-11-30 step 3: Techtonic.tsx frames techtonic.ev3.art with Seed + About + Go back; windows.test.tsx adds Techtonic to the windows map and two SCOTT-1064 tests; `yarn test`, `npx tsc --noEmit`, `yarn build` exit 0; check 1 (test half) passes
- 2026-11-30 step 4: browser check at 1280x800 (Playwright Chromium; portfolio dev :3064, Techtonic Vite :5164): iframe src `https://techtonic.ev3.art/` (prod blocked by `frame-ancestors 'none'`, expected); with src pointed at :5164 from the console, the site renders framed and a click then `n` reaches the frame's keydown; Seed 42 → src `?seed=42`, new iframe element + load; Seed 42 again → new element + load; clear → plain URL + load; clear again → new element + load; parent `history.length` 2 throughout; About shows both paragraphs and "View the full standalone app here." with `here` → `https://techtonic.ev3.art`, `_blank`, `noopener noreferrer`; Go back → same iframe element, same src, 0 new loads. Console: only the blocked frames, main's hydration `style` warning and the `validateDOMNesting` warning every Seed window gets (`Window.tsx:168-172` puts the dropdown inside the menu button); servers stopped; check 1 passes
- 2026-11-30 simplify: 2 edits (iframe key is `loadCount` alone, since every seed change bumps it; `TECHTONIC_SITE` no longer exported); skipped: About link reusing the constant (its href is pinned without the trailing slash), moving `techtonicSrc` to data/ (the plan places it in the component), a shared helper with `rememberSrc`; `yarn test` 61 pass 0 fail, `npx tsc --noEmit` and `yarn build` exit 0, Techtonic oracles + seed-url + live-route 19 pass; all checks pass

## Decisions

- Normal: the iframe frames Techtonic's root `/` (`CanvasPage`, which boots from `?seed=` via `bootSeed`, `CanvasPage.tsx:21`). Reverse: change `techtonicSrc`'s path.
- Normal: the seed is passed through `encodeURIComponent` with no validation; Techtonic's `bootSeed` accepts any string. Reverse: validate in `techtonicSrc`.
- Normal: `allow="fullscreen"` on the iframe so Techtonic's lab fullscreen key works; no `sandbox`. Reverse: drop the attribute.
- Normal: the iframe takes focus like Remember's (`usePieceFocus`), so Techtonic's keys work once the window is active. Reverse: drop the hook.
- Normal: Techtonic's no-WebGL2 fallback link to `https://ev3.art` (`CanvasPage.tsx:108`, no `target`) is left as is: the framed root page is the canvas page, so a visitor without WebGL2 would load ev3.art inside the frame, but the spec doesn't ask for it and that visitor can't see the piece either way. Reverse: add `target="_top"` there.
- Normal: Portfolio Vercel preview URLs (`*.vercel.app`) aren't allowed as frame ancestors, so the window shows a blocked frame on previews; allowing `*.vercel.app` would let any Vercel site frame Techtonic. Reverse: add the specific preview host to the CSP.
- Normal: the Window keeps its current size (1300x800), position (x 180, y 40) and `bg-black` wrapper, so `windows.test.tsx`'s F4 position test is unaffected. Reverse: change `initSize`/`initPos`.
- Normal: step 4's rendering check ran in Playwright's Chromium, not the desktop browser pane: the pane can't render or dispatch clicks into a cross-origin frame (it reported "embedded frame with no resolvable origin"), while the same page rendered there standalone. Reverse: rerun step 4 in another browser.
- Elevated: the Techtonic change lives on its own branch in its own worktree in the Techtonic repo, which Scott merges and deploys. Options: commit on Techtonic main; a Techtonic branch. Chose the branch, since nothing lands on a main before Scott's check. Reverse: delete the Techtonic branch and worktree.

## Parked asks


# Plan: SCOTT-997 Make the portfolio scraper and agent friendly

Tier: Feature (multi-session: works catalog extracted from ~12 windows, desktop moved into a shared layout, per-work routes, semantics pass, generated agent files)
Branch: goodaf/SCOTT-997-agent-friendly-site · Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-997-agent-friendly-site
Tags: visual: every window, the desktop icons, folder windows, the Start menu and the Welcome window (markup changes that must render pixel-identical); the captured stills

## Approach

A new `data/works.ts` catalog holds the 19 works (the `TAGS` keys in `data/groups.ts`): slug, window key, title, year/media/experience (moved from `TAGS`, which then reads from it), description (one sentence for meta), About as structured blocks (paragraphs of text and link segments, and lists), still, media (videos, images, HTML pieces from `data/zeums.ts`, `data/pieces.ts`, some days' local object), and external links. One `AboutBlocks` component renders the blocks for every window, keeping each window's current paragraph markup and spacing, and one Markdown renderer turns the same entries into Markdown. That's the single source of truth: windows, pages, JSON-LD, Markdown, sitemap and llms files all read it.

The desktop body of `pages/index.tsx` (window container, icons, windows, footer) becomes `components/Desktop.tsx`, given to pages through Next's documented per-page `getLayout` pattern in `_app.tsx`, so `/` and `/work/[slug]` render the same layout component and the 404 page stays plain. `WindowsProvider` takes an initial window from `pageProps`, so `/work/<slug>` server-renders with only that window open, as `?window=` does after hydration today (`context/WindowsProvider.tsx:98-110`, kept). Pages keep only their `<Head>`. Nothing reads the viewport during render, so the open window hydrates cleanly; but aspect windows would paint at the 500×300 default before `useDragResize`'s layout effect fits them, so a server-opened window stays `invisible` until fitted, the same pattern `Icons.tsx:15` uses for the saved grouping.

Agent-only text uses the visually-hidden technique (Tailwind `sr-only`), never `display:none`, `hidden`, `aria-hidden` or `inert`, which Playwright snapshots, Readability and Trafilatura drop. Closed About panels switch from `hidden` to `sr-only`; each work window also carries an `sr-only` details block (year, media, experience, still, media and external links) from the catalog; the dialog's `aria-describedby` points at both. The Welcome window keeps its typing animation as an `aria-hidden` visual layer over an `sr-only` copy of the full text. The home page gets an `sr-only` "All works" nav of 19 links. Focusable things inside `sr-only` regions get `tabIndex={-1}` (or aren't rendered, like a closed panel's "Go back" button), so keyboard focus never lands on something invisible.

Markdown, robots.txt, sitemap.xml, llms.txt and llms-full.txt are API routes that render from the catalog, reached through `beforeFiles` rewrites in `next.config.js` (`/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`, `/work/<slug>.md`, and `/` and `/work/<slug>` when `Accept` contains `text/markdown`), with `headers()` adding `Vary: Accept` on `/` and `/work/:slug`.

- Research: GPTBot, ClaudeBot, PerplexityBot and CCBot don't run JavaScript, so only server HTML counts (https://vercel.com/blog/the-rise-of-the-ai-crawler, checked 2026-11-30).
- Research: `display:none` content is excluded from Playwright's accessibility snapshot (`isElementHiddenForAria`, `roleUtils.ts`) and from browser-use 1.0's text; Readability removes inline `display:none`/`hidden` attribute/`aria-hidden`; Trafilatura drops elements with a ` hidden` class token (readability@ab4027a, trafilatura@f2345ea, playwright@f0d64ab, checked 2026-11-30). `sr-only` passes all of them, and Google allows screen-reader text (https://developers.google.com/search/docs/essentials/spam-policies, checked 2026-11-30).
- Research: fetchers that convert HTML (Readability, Trafilatura, Claude Code, Gemini CLI, OpenCode) drop JSON-LD from the body, so every JSON-LD fact also appears in visible-or-`sr-only` text and the Markdown. Claude Code, Gemini CLI and OpenCode send `Accept: text/markdown` (checked in their source, 2026-11-30); Vercel's documented pattern is a `beforeFiles` rewrite on the `accept` header plus `Vary: Accept` (https://vercel.com/docs/agent-resources/markdown-access, checked 2026-11-30).
- Research: browser-use, Stagehand and agent-browser don't detect a `div` with only `onDoubleClick` as interactive (React attaches listeners at the root); real `<a href>` and `<button>` are detected by all of them (browser-use `dom/service.py`, stagehand `a11yTree.ts`, agent-browser `snapshot.rs`, checked 2026-11-30).
- Research: `VisualArtwork` with `image`/`video` (VideoObject), `associatedMedia` for HTML pieces, `isPartOf`/`hasPart` for series, `creator` by `@id` (https://schema.org/VisualArtwork); video sitemap entries need `thumbnail_loc`, `title`, `description`, `content_loc` (https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps); llms.txt format: H1, blockquote summary, H2 link lists (https://llmstxt.org/). All checked 2026-11-30.
- Research: Next pages-router layout state persists across page changes when pages share the layout component (https://nextjs.org/docs/pages/building-your-application/routing/pages-and-layouts, checked 2026-11-30).

## Files

- `data/works.ts` (new): the catalog, slugs, `SITE_URL = "https://www.ev3.art"`, helpers (work by slug, by window key, absolute URL).
- `data/groups.ts`: `TAGS` built from the catalog.
- `data/zeums.ts`, `data/pieces.ts`, `components/windows/SomeDays.tsx`: About text and some days' data move into the catalog; media stays where windows need it or is read from the catalog.
- `components/AboutBlocks.tsx` (new): renders About blocks for a window.
- `components/windows/{DUET,Noise,InTheBeginning,Maurer,STEV3,R3MIX,Techtonic,Remember,obh,Sk3tch}.tsx`, `components/MediaWindow.tsx`: About from the catalog, `sr-only` when closed, details block.
- `components/Desktop.tsx` (new), `pages/_app.tsx`, `pages/index.tsx`, `pages/work/[slug].tsx` (new), `context/WindowsProvider.tsx`: shared layout, initial window, per-page head.
- `components/WorkHead.tsx` (new, or inline in pages): title, description, canonical, OG, Twitter, JSON-LD, Markdown alternate link.
- `components/Window.tsx`: dialog semantics, `invisible` until fitted when server-opened.
- `components/windows/Home.tsx`: `sr-only` full text, `aria-hidden` animation layer.
- `components/Icons.tsx`, `components/WorkSelector.tsx`, `components/windows/Folder.tsx`, `components/windows/Find.tsx`, `components/StartMenu.tsx`, `components/Footer.tsx`, `components/Links.tsx`: buttons, links, names.
- `lib/markdown.ts` (new), `pages/api/agent/[...path].ts` (new, or one route per output): Markdown, robots, sitemap, llms files.
- `next.config.js`: rewrites and headers.
- `public/images/thumbs/*.jpg`: 7 captured stills.
- `components/works.test.tsx`, `components/agentOutputs.test.tsx` (new), `package.json` test list, existing tests broken by markup changes.

## Slices (Feature)

1. Works catalog, every window reading its About from it, no visible change. Steps 1-3. Ends green and committed.
2. Shared desktop layout, `/work/<slug>` pages with per-work head and JSON-LD, agent-readable text in server HTML. Steps 4-8. Ends green and committed.
3. Semantics under the same pixels, and the captured stills. Steps 9-11. Ends green and committed.
4. Agent outputs: Markdown, robots.txt, sitemap.xml, llms.txt, llms-full.txt. Steps 12-14. Ends green and committed.

## Steps

1. Before any edit, take "before" screenshots from the worktree's dev server (the branch still equals `main`) for check 7's set: desktop, a folder (2024), the Start menu with the 2024 cascade, DUET, R3MIX selector, T3RRA, some days, "Progress", techtonic, on being human, Sk3tch, Welcome after Skip; each work window also with About open. Save under the task folder's `screens/before/`, uncommitted, at a fixed viewport (1440×900) plus a 390×844 mobile desktop shot. Files: —. Checks: —
2. Build `data/works.ts` with all 19 entries (slugs in Decisions), About blocks transcribed verbatim from each window (sources: research map in Decisions), links the site shows today, media from zeums/pieces/some days; `TAGS` reads year/media/experience from it. Unit test: 19 entries, unique slugs matching the Decisions list, every entry has title/description/About/still path, every local still and thumb exists under `public/`. Files: `data/works.ts`, `data/groups.ts`, `components/works.test.tsx`, `package.json`. Checks: 1
3. `AboutBlocks` renders blocks with a per-window paragraph style so markup and spacing match today; every window (and `MediaWindow`, Sk3tch excepted) renders its About from the catalog. Update tests whose exact-markup assertions change. Compare screenshots with About open against step 1. Files: windows, `MediaWindow.tsx`, `AboutBlocks.tsx`, `zeums.ts`, `SomeDays.tsx`, tests. Checks: 7
4. Move the desktop into `components/Desktop.tsx` behind `getLayout`; `pages/index.tsx` keeps its head; `#window-container` stays unique. Files: `_app.tsx`, `index.tsx`, `Desktop.tsx`. Checks: —
5. `pages/work/[slug].tsx`: `getStaticPaths` from the catalog with `fallback: false`, `getStaticProps` passing only the slug (keep `__NEXT_DATA__` small); `WindowsProvider` takes `initialWindow` from `pageProps` for its first state (only that window open, piece selector for series); a server-opened window renders `invisible` until `useDragResize` has fitted it, without adding hooks to `useDragResize`/`useWindowSize` (the SCOTT-1065 F1 test's fake dispatcher supports only `useContext`, `useRef`, `useState`, `useCallback`, `useEffect`/`useLayoutEffect`). Files: `[slug].tsx`, `WindowsProvider.tsx`, `Window.tsx`. Checks: 2
6. Per-page head from the catalog: title `<work> — EV3`, description, canonical and `og:url` on `https://www.ev3.art`, absolute `og:image`/`twitter:image` (the still), `<link rel="alternate" type="text/markdown">`; JSON-LD: Person and WebSite (ids moved to www) on every page, `ItemList` of works on `/`, `VisualArtwork` on each work page (artform, artMedium, dateCreated, image, `video` VideoObjects, `associatedMedia` for HTML pieces, `hasPart` for series pieces, `sameAs`/`url` for standalone and collect links, `creator` by `@id`). Files: `WorkHead.tsx`, pages. Checks: 2, 4
7. Closed About panels go from `hidden` to `sr-only`, with focusables removed from Tab order; each work window gets an `sr-only` details block from the catalog (facts, still `<img alt>`, media and external `<a>`s with absolute URLs); the window gets `aria-describedby` on both. Sk3tch's catalog About renders only in its details block. Files: windows, `MediaWindow.tsx`, `Window.tsx`. Checks: 2, 6
8. Welcome: full `contentList` text `sr-only`, the typed layer `aria-hidden`; home's `sr-only` "All works" `<nav>` of 19 `/work/<slug>` links with `tabIndex={-1}`. Files: `Home.tsx`, `Desktop.tsx` or `index.tsx`. Checks: 4
9. Desktop icons → `<button type="button">` keeping `onDoubleClick`/`onTouchEnd`, no single-click open, focus ring only on `:focus-visible`; image `alt=""` (the label names it). Files: `Icons.tsx`. Checks: 6, 7
10. Work entries → links: Folder and Find selectors render each work as `<a href="/work/<slug>">` in a list (click selects with `preventDefault`, double-click and tap open, Enter opens, arrow keys keep moving the selection and focus); piece selectors (R3MIX, 3xGP, OBH, galleries) stay a listbox. Start menu work items → `<a href>` inside `Menu.Item` with `preventDefault` + `handleOpen`; group entries focusable. Window: `role="dialog"`, `aria-modal="false"`, `aria-labelledby` on the title; Minimize/Maximize/Close named per window ("Close DUET"); canvas wrappers `role="img"` with the work's name; iframes `title`; Twitter link named; menu-row accessible names whole words (`aria-label`, not "S kip"). Update tests broken by markup. Files: `WorkSelector.tsx`, `Folder.tsx`, `Find.tsx`, `StartMenu.tsx`, `Window.tsx`, `Footer.tsx`/`Links.tsx`, `P5Wrapper.tsx` or the p5 windows, tests. Checks: 6, 7
11. Capture stills for DUET, it's just noise, Maurer Expanse, ITB, techtonic, Sk3tch (default-seed frame after a few seconds of running) and some days (first frame of its video) from the local dev server with Playwright, at 1200px on the long side, JPEG, into `public/images/thumbs/<slug>.jpg`; catalog stills point at them. Files: thumbs, `works.ts`. Checks: 1
12. `lib/markdown.ts`: work Markdown (H1 title, a facts line, description, About, series pieces with images, media links, external links, canonical URL), home Markdown (Welcome text, works list linking `/work/<slug>` and `.md`), llms.txt (H1 `EV3`, blockquote summary, `## Works` links to each `.md` with one-line notes, `## About` and `## Optional` linking llms-full.txt and sitemap), llms-full.txt (home then every work Markdown joined). Unit test against the catalog. Files: `lib/markdown.ts`, `components/agentOutputs.test.tsx`, `package.json`. Checks: 3, 5
13. API routes serving Markdown (`text/markdown; charset=utf-8`, `Vary: Accept`, `Link: <html url>; rel="canonical"`), robots.txt (groups per Decisions, `Sitemap:` line, `Content-Signal` line), sitemap.xml (home + 19 works, `image:image` for stills and gallery images, `video:video` per video with thumbnail/title/description/content_loc), llms files; `Cache-Control: public, s-maxage=86400`. 404 for an unknown slug. Files: API routes. Checks: 3, 5
14. `next.config.js`: `beforeFiles` rewrites for the paths in Approach (verify the `.md` pattern doesn't also match the `[slug]` page) and `headers()` `Vary: Accept` on `/` and `/work/:slug`. Files: `next.config.js`. Checks: 3, 5

## Acceptance checks

Run against a production build: `yarn build && yarn start -p <port>` in the worktree (port free, recorded per worktree.md).

| # | Done-when (the ticket's line, in a few words) | Command | Expected result | Verified by |
|---|---|---|---|---|
| 1 | Catalog: 19 works, stills exist | `yarn test` | works.test passes: 19 entries, slugs as listed, every still and thumb file exists | new test `components/works.test.tsx`: guards the single source every output reads |
| 2 | Work URL server HTML | `for s in duet r3mix t3rra progress sk3tch remember-exe; do curl -s localhost:<port>/work/$s > /tmp/w.html; grep -c -e '<title>' -e 'rel="canonical" href="https://www.ev3.art/work/' -e 'og:image" content="https://www.ev3.art/' -e '"@type":"VisualArtwork"' -e 'role="dialog"' /tmp/w.html; done`, then check each page's About sentence and a media URL with `grep -F`; `curl -s -o /dev/null -w '%{http_code}' localhost:<port>/work/nope` | every page has all five markers, its About text and absolute media/link URLs; unknown slug `404` | the command itself |
| 3 | Markdown negotiation | `curl -si -H 'Accept: text/markdown' localhost:<port>/work/duet`, `curl -si localhost:<port>/work/duet.md`, `curl -si -H 'Accept: text/markdown' localhost:<port>/`, `curl -si localhost:<port>/work/duet \| grep -i '^vary'` | Markdown bodies with `content-type: text/markdown`, DUET's About text, the home one linking all 19 works; the HTML response also has `Vary: Accept`; the HTML has `rel="alternate" type="text/markdown"` | the command itself |
| 4 | Home HTML | `curl -s localhost:<port>/ \| grep -o 'href="/work/[^"]*"' \| sort -u \| wc -l`, then `grep -F 'I explore art with code.'` and `grep -c '"ItemList"'` | 19 work links, the Welcome text, the ItemList | the command itself |
| 5 | robots, sitemap, llms files | `curl -s localhost:<port>/robots.txt`, `/sitemap.xml` (count `<loc>https://www.ev3.art/work/` = 19, `video:video` present), `/llms.txt`, `/llms-full.txt` (19 `## ` work headings) | each served with the right type, generated from the catalog, matching Decisions | new test `components/agentOutputs.test.tsx` for content; the command for serving |
| 6 | Accessibility snapshot | browser check: Playwright MCP `browser_snapshot` on `/`, after opening the 2024 folder and the Start menu cascade, and on `/work/duet` | icons and folders are `button` with names; folder and Start entries are `link` with `/url: /work/<slug>`; the open window is a `dialog` named for the work; DUET's About text appears with About closed | browser check |
| 7 | No visible change | browser check: retake step 1's screenshot set on the branch at the same viewport, compare side by side (seeded/animated content aside); double-click an icon and a folder entry, tap on a mobile viewport, Tab once to see the focus ring only on keyboard | identical chrome, layout, text and spacing; opens work as on `main` | browser check |

## Hard rules

- Full check: `yarn test && yarn build`; lint: none in this repo: `next lint` prompts to configure ESLint.
- New test files go in `components/` (tsconfig.test.json includes only `components/**/*.test.tsx`) and must be added to the `test` script's explicit list in `package.json`.
- Text meant for agents is never inside `display:none`, the `hidden` class/attribute, `aria-hidden` or `inert`; use `sr-only`. Nothing focusable is invisible: focusables in `sr-only` regions get `tabIndex={-1}` or aren't rendered.
- No new hooks in `useDragResize` or `useWindowSize` (SCOTT-1065 F1's fake dispatcher).
- Every catalog-derived URL in HTML, Markdown, JSON-LD and sitemap is absolute on `https://www.ev3.art`, except in-app hrefs, which are root-relative.
- No new dependencies.

## Progress

- 2026-11-30 plan written

## Decisions

- Normal: slugs: GP `3xgp`, DUET `duet`, NOISE `its-just-noise`, ITB `itb`, R3MIX `r3mix`, MAURER `maurer-expanse`, SOMEDAYS `some-days`, TECHTONIC `techtonic`, OBH `on-being-human`, SK3TCH `sk3tch`, CEASEFIRE `ceasefire`, REMEMBER `remember-exe`, SEASONS `s34s0ns`, ISAAC `exaltation-of-isaac`, PROGRESS `progress`, SINGLEPATH `a-single-path`, TERRA `t3rra`, FLOWER `a-flower-blooms-in-autumn`, TUNEOUT `tune-out`: the spec's kebab-case-of-name rule. Reverse: edit the catalog.
- Normal: About sources: 3xGP `STEV3.tsx:138-173`, DUET `DUET.tsx:82-99`, Noise `Noise.tsx:80-90`, ITB `InTheBeginning.tsx:105-133`, R3MIX `R3MIX.tsx:124-137`, Maurer `Maurer.tsx:100-108`, some days `SomeDays.tsx:9-11`, techtonic `Techtonic.tsx:64-66`, OBH `obh.tsx:15-38`, zeums works `data/zeums.ts` `about`; Sk3tch: "An interactive glitchy painting app by EV3" (`Sk3tch.tsx:84`) plus Welcome's sentence on the 2026 London "mallow x Caravana: A Group Show" installation (`Home.tsx:27-28`). Reverse: edit the catalog.
- Normal: external links are the ones the site shows today: ITB mint (gamma.io), OBH purchase (Manifold), techtonic mint (`TECHTONIC_MINT`) and standalone, Sk3tch standalone, R3MIX and 3xGP collaborator links; the commented-out collect links (DUET collector.sh, Noise tensor.trade, Maurer exchange.art) stay out, since the site hid them. Reverse: add them to the catalog.
- Normal: generated outputs are API routes behind `beforeFiles` rewrites, not a build script writing `public/`: they read the TS catalog directly and stay in sync with no extra build step. Reverse: replace the routes with a prebuild script.
- Normal: per-page `getLayout` rather than an unconditional desktop in `_app`, so the 404 page doesn't render the desktop. Reverse: render `Desktop` directly in `_app`.
- Normal: a server-opened window is `invisible` until fitted, following `Icons.tsx:15`, instead of SSR-computing geometry, which would need the viewport. Reverse: drop the class.
- Normal: Welcome keeps its animation as an `aria-hidden` layer over an `sr-only` full text, the standard typewriter-effect pattern. Reverse: remove both wrappers.
- Normal: the "All works" nav and other `sr-only` links take `tabIndex={-1}`: screen readers reach them by browse mode, keyboard focus never goes invisible. Reverse: drop the attribute.
- Elevated: folder and Find selectors can't put links inside `role=option` (conflicting semantics). Options: links inside the listbox; a list of links with the selector's click-select, double-click-open and arrow-key behavior kept; buttons only. Chose a list of links with today's behavior kept for mouse, touch and arrows, since links are how agents find works and the spec accepted Tab/Enter on entries. Piece selectors keep the listbox. Reverse: restore `role=listbox`/`option` in `WorkSelector.tsx` for folders.
- Normal: robots.txt groups: `User-agent: GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Applebot-Extended` each `Disallow: /`; `User-agent: *` `Allow: /` (covers the named search, retrieval and user agents); `Content-Signal: search=yes, ai-input=yes, ai-train=no`; `Sitemap: https://www.ev3.art/sitemap.xml`. Reverse: edit the route.

## Parked asks

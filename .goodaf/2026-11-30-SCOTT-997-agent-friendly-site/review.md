# Review: SCOTT-997 Make the portfolio scraper and agent friendly

Tier: Feature (multi-session: works catalog extracted from ~12 windows, desktop moved into a shared layout, per-work routes, semantics pass, generated agent files)
Reviewed: 2026-12-01 · main at 5654a8d · reviewed ab49635 · final 8110cac
Panel: general; no Codex pass: visual or device diff
Oracle check: no oracles
Rounds: 1 (round 1 fixed F2; its re-review confirmed the fix and raised F3, which the verifier tracked, so no admitted finding was left for a round 2; hand-back matched: one commit, clean tree)
Counts: 1 fixed, 0 asks, 2 tracked, 0 dropped

## Acceptance checks

- Full check: pass — `yarn test && yarn build` on 8110cac → test exit 0 (9 files, 81 pass, 0 fail), build exit 0; lint: none in this repo (`next lint` prompts to configure ESLint)
- 1 Catalog: 19 works, stills exist: pass — `yarn test` → exit 0; works.test passes (19 entries, slugs, every still and thumb exists)
- 2 Work URL server HTML: pass — marker loop over all 19 slugs on `yarn build && yarn start -p 3100` → no "missing" lines with the marker `<title` (each page has `<title data-next-head="">DUET — EV3</title>`; the literal `<title>` can't match Next 15's attribute, per plan.md's Elevated decision); all six `grep -F`s match; `/work/nope` → `404`
- 3 Markdown negotiation: pass — `curl -si -H 'Accept: text/markdown'` on `/work/duet` and `/`, `curl -si` on `/work/duet.md` and `/index.md` → 200, `Content-Type: text/markdown; charset=utf-8`, `Vary: Accept, Accept-Encoding`, canonical `Link`; DUET's body holds its sentence; home's holds `I explore art with code.` and 19 unique work links; `/` and `/work/duet` HTML send `Vary: Accept, Accept-Encoding` and `rel="alternate" type="text/markdown"`. Not repeated on a preview deploy (none exists)
- 4 Home HTML: pass — the three `curl | grep` counts → `19`, `1`, `1`
- 5 robots, sitemap, llms files: pass — robots.txt exactly the Decisions groups with `Content-Signal` and `Sitemap:`; sitemap `19` work locs, `55` `<image:image>`, `15` `<video:video>`, `xmllint` well-formed; llms.txt `19`; llms-full.txt `20` H1s; types `text/plain; charset=utf-8` and sitemap `application/xml; charset=utf-8`
- 6 Accessibility snapshot: pass — headless Playwright 1.58 `ariaSnapshot` on the production build: `/` icons and folders `button` with names; 2024 folder and Start cascade entries `link` with `/url: /work/<slug>`; `/work/duet` fresh: one dialog "DUET", no Welcome dialog, desktop buttons present, "DUET is an audio-visual art algorithm." present with About closed; closing DUET and double-clicking a folder keeps browsing; no page errors
- 7 No visible change: pass — merge-base 5cbf5f8 production build vs branch, same headless Chromium, 1440×900: Welcome after Skip, 2024 folder, entry select, 11 work windows closed and with About open (TERRA, some days, R3MIX, OBH, 3xGP, remember.exe, CEASEFIRE, s34s0ns, techtonic, DUET, ITB), `/work/t3rra` vs `/?window=TERRA` identical; differences only in Welcome's typing progress (desktop, Start, folder-open, mobile shots), DUET's random canvas (`/work/duet` and `?window=DUET`) and CEASEFIRE's video load; double-click on a folder entry opened R3MIX

## Asks

none

## Tracked follow-ups

- T1. [share-preview stills] 12 works (3xGP, R3MIX, on being human and the nine gallery works) send a 96px-or-smaller selector thumbnail as `og:image` with `summary_large_image`, and in JSON-LD, the sitemap and Markdown; capture or pick full-size stills for them, or send `twitter:card` `summary` for small stills. From F1.
  Answer: 2026-12-01 "both Ts in" → in
- T2. [Welcome typing a11y] While Welcome is still typing (about 10 s per load or Reset, until Skip), its typed links and buttons can take Tab focus inside the `aria-hidden` layer; any fix changes behavior for one group (sighted keyboard users or screen-reader users), so it's a design call. From F3.
  Answer: 2026-12-01 "both Ts in" → in

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-997-agent-friendly-site · dev server: http://localhost:3100
- Cmd-click an entry in the 2024 folder, and one in the Start menu's 2024 cascade → the work opens at `/work/<slug>` in a new tab, and nothing opens on the desktop
- Let Welcome finish typing, then press Tab a few times → focus reaches the Sk3tch, Techtonic, "click here" and "My Computer" controls in Welcome, as on main
- On a phone, tap a folder, then tap a work entry and tap it again → it selects, then opens, as on main (review only rechecked the mobile desktop shot)

## Findings

- F1. [tracked T1] data/works.ts:72 (also :103, :190, :245) 12 of 19 works use a 54–96px selector thumbnail as their still, so share previews, JSON-LD, sitemap and Markdown carry a tiny image. Found by: general. Verifier: track — real, but no done-when sets a still size and the spec limits captured stills to 7 named works; larger stills for the other 12 are new work for the user to decide.
- F2. [fixed 8110cac] components/windows/Home.tsx:65-66 After Welcome finished typing, its links and buttons stayed in the Tab order inside an `aria-hidden` layer, so focus landed on unannounced controls where main had named ones. Found by: general. Verifier: admit — the diff introduced it and it changes behavior for screen-reader users, which the spec rules out.
- F3. [tracked T2] components/windows/Home.tsx:70 During Welcome's ~10 s typing (and after Reset), the controls typed so far take Tab focus inside the `aria-hidden` layer. Found by: re-review of round 1. Verifier: track — real but short-lived (Skip ends it), and every fix changes behavior for some group: a design call, not a must-fix.

## Bug notes

- B1. 2026-12-01 "update this branch with all the latest changes from local main, make sure everything is still up to date with the content of the website"
- B2. 2026-12-01 "the welcome text is being updated. so we'll need to check on it once its done before we wrap up this task"

## Follow-ups

none

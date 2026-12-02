# Review: SCOTT-997 Make the portfolio scraper and agent friendly

Tier: Feature (multi-session: works catalog extracted from ~12 windows, desktop moved into a shared layout, per-work routes, semantics pass, generated agent files)
Reviewed: 2026-12-01 · main at 5654a8d · reviewed ab49635 · final 8110cac · follow-up 1: main at 2efba8b (merged), final 9b802b1 · follow-up 2: main at c29d653 (merged), final 76aceec
Panel: general; no Codex pass: visual or device diff (follow-up 2 the same)
Oracle check: no oracles
Rounds: 1 (round 1 fixed F2; its re-review confirmed the fix and raised F3, which the verifier tracked, so no admitted finding was left for a round 2; hand-back matched: one commit, clean tree). Follow-up 1: 2 (round 1 fixed F5; its re-review confirmed it and raised F6–F8, of which F7 was admitted; round 2 fixed F7 and its re-review found nothing; both hand-backs matched: one commit each, clean tree). Follow-up 2: 0 (the reviewer found nothing)
Counts: 3 fixed, 0 asks, 5 tracked, 0 dropped

## Acceptance checks

Follow-up 2 reran the full check and checks 1, 3, 4 and 5 on 76aceec (the merge of main c29d653 with the new Welcome ported), and check 7 for Welcome; 2 and 6 stand from follow-up 1 on 9b802b1, since B2 changes no work page or desktop markup. Checks 3 and 4 look for the old copy's `I explore art with code.`; they ran with the new copy's line, as plan.md's Elevated decision says.

- Full check: pass — `yarn test` on 76aceec → exit 0 (9 files, 90 pass, 0 fail); `yarn build` of 76aceec (a `git archive` copy) → exit 0; `tsc --noEmit` → exit 0 (reviewer); lint: none in this repo (`next lint` prompts to configure ESLint)
- 1 Catalog: 19 works, stills exist: pass — `yarn test` on 76aceec → exit 0; works.test passes, including T1's "every work's still is its own full-size JPEG" (19 stills at `/images/thumbs/<slug>.jpg`, each ≥600px on its long side)
- 2 Work URL server HTML: pass — marker loop over all 19 slugs on the production build of 9463c80 (F5/F7 touch only CSS) → no "missing" lines with the marker `<title` (Next's `<title data-next-head="">`, per plan.md's Elevated decision); every `og:image` and JSON-LD `image` is the work's own `/images/thumbs/<slug>.jpg`, served 200; DUET's sentence present; `/work/nope` → `404`
- 3 Markdown negotiation: pass — production build of 76aceec: `/` with `Accept: text/markdown` and `/index.md` → `text/markdown; charset=utf-8`, `Vary: Accept, Accept-Encoding`, each with `I’m a creative technologist. I go by EV3 online.` once and 19 unique work links, Techtonic linking `https://www.ev3.art/work/techtonic`; `/` HTML sends `Vary: Accept` and the alternate link; `/work/duet` Markdown holds DUET's sentence. Not repeated on a preview deploy (none exists)
- 4 Home HTML: pass — production build of 76aceec: `19` work links, `1` for the new copy's `I’m a creative technologist. I go by EV3 online.`, `1` ItemList (the old `I explore art with code.` → `0`)
- 5 robots, sitemap, llms files: pass — production build of 76aceec: sitemap `19` work locs; llms.txt `19`, its summary `> I’m a creative technologist. I go by EV3 online. Art portfolio of EV3 — …`; llms-full.txt `20` H1s; `/work/nope` → `404` (image and video counts `55`/`15` from follow-up 1; B2 touches no catalog media)
- 6 Accessibility snapshot: pass, in part — the dev server's accessibility tree on 9b802b1: icons and folders `button`s named by their labels, the "All works" `link`s to `/work/<slug>`, Welcome a `dialog` with named controls; the folder and Start cascade links and `/work/duet` weren't re-snapshotted (the merge changed only class names and wrappers in that markup)
- 7 No visible change: pass, in part — production builds of main 2efba8b and the branch, all five palettes (Monochrome, 1-Bit B, 1-Bit W, Classic, Standard) × Tune Out's gallery, the 2024 folder over it, and the Start 2024 cascade, 1440×900: 14 of 15 identical, the 15th 5 px inside a canvas-dithered gallery thumb; keyboard focus on a desktop icon (only with Tab) shows one dotted rect in every palette after F5/F7; Welcome's typed links still open on a mouse click while it types. Follow-up 2: production builds of main c29d653 and 76aceec, 1440×900, all four palettes (1-Bit B, 1-Bit W, Monochrome, Classic): Welcome after Skip byte-identical screenshots in all four, both 750×545 with no scroll bar, the block cursor shown while typing on both; the reviewer rendered main's and the branch's Welcome at every typed count 0–886, identical markup apart from main's text `<span>`s

## Asks

none

## Tracked follow-ups

- T1. [share-preview stills] 12 works (3xGP, R3MIX, on being human and the nine gallery works) send a 96px-or-smaller selector thumbnail as `og:image` with `summary_large_image`, and in JSON-LD, the sitemap and Markdown; capture or pick full-size stills for them, or send `twitter:card` `summary` for small stills. From F1.
  Answer: 2026-12-01 "both Ts in" → in
  Done: 2026-12-01, 6c621da
- T2. [Welcome typing a11y] While Welcome is still typing (about 10 s per load or Reset, until Skip), its typed links and buttons can take Tab focus inside the `aria-hidden` layer; any fix changes behavior for one group (sighted keyboard users or screen-reader users), so it's a design call. From F3.
  Answer: 2026-12-01 "both Ts in" → in
  Done: 2026-12-01, 9463c80
- T3. [hidden details-still bandwidth] Each work window's `sr-only` details block holds its still as a lazy `<img>`; since T1 that's a 63 KB–1 MB full-size image where 12 works had a 3–4 KB thumb. Chrome didn't fetch it when 3xGP opened (only the three selector thumbs loaded); Safari and Firefox weren't checked. Making it a link, as plan.md's Decision says to reverse it, would rule the fetch out everywhere. From F4.
  Answer: —
- T4. [one-bit focus rect styling] Under 1-Bit B and 1-Bit W, the desktop icon's ink focus rect sits on the label's top and bottom pixel rows, touching the letter tops and the y/p descenders; it still reads, but `padding-block` on the focused label would clear the glyphs. From F6.
  Answer: —
- T5. [one-bit palette at fractional DPR] At 1.25× and 1.5× display scales the one-bit focus rect anti-aliases to gray pixels, as the palette's other 1px strokes already do there. From F8.
  Answer: —

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-997-agent-friendly-site · dev server: http://localhost:3100
- Look over the 12 new stills in `public/images/thumbs/` (`3xgp`, `r3mix`, `on-being-human`, `ceasefire`, `remember-exe`, `s34s0ns`, `exaltation-of-isaac`, `progress`, `a-single-path`, `t3rra`, `a-flower-blooms-in-autumn`, `tune-out` `.jpg`) → each is its work's first piece; 3xGP, R3MIX and remember.exe are one moment of a moving piece, so pick another frame if you'd rather
- In My Computer, switch to 1-Bit B, then 1-Bit W, click empty desktop and press Tab → one dotted rect around "My Computer"'s label, in ink; a mouse click shows none
- Reload, and while Welcome is still typing press Tab → focus skips Welcome's half-typed links; after Skip, Tab reaches Sk3tch, Techtonic and "click here"
- Reload and watch Welcome type → main's new copy and pace, the blinking cursor on its holds; Techtonic opens the Techtonic window, as on main

## Findings

- F1. [tracked T1] data/works.ts:72 (also :103, :190, :245) 12 of 19 works use a 54–96px selector thumbnail as their still, so share previews, JSON-LD, sitemap and Markdown carry a tiny image. Found by: general. Verifier: track — real, but no done-when sets a still size and the spec limits captured stills to 7 named works; larger stills for the other 12 are new work for the user to decide.
- F2. [fixed 8110cac] components/windows/Home.tsx:65-66 After Welcome finished typing, its links and buttons stayed in the Tab order inside an `aria-hidden` layer, so focus landed on unannounced controls where main had named ones. Found by: general. Verifier: admit — the diff introduced it and it changes behavior for screen-reader users, which the spec rules out.
- F3. [tracked T2] components/windows/Home.tsx:70 During Welcome's ~10 s typing (and after Reset), the controls typed so far take Tab focus inside the `aria-hidden` layer. Found by: re-review of round 1. Verifier: track — real but short-lived (Skip ends it), and every fix changes behavior for some group: a design call, not a must-fix.
- F4. [tracked T3] data/works.ts:56 (with components/WorkDetails.tsx:20) T1 points 12 more works' still at full-size captures, so the `sr-only` details `<img>` in each window can fetch 63 KB–1 MB nobody sees, where plan.md's Decision priced it at a thumbnail. Found by: general (follow-up 1). Verifier: track — real bandwidth cost, no done-when line broken, and sk3tch/techtonic/maurer already worked this way since step 11; img vs link is the owner's trade-off.
- F5. [fixed 84b0ae0] components/Icons.tsx:23 with styles/globals.css Under 1-Bit B and 1-Bit W, a desktop icon's white dotted keyboard focus rect vanished into the checker desktop, leaving no visible focus. Found by: general (follow-up 1, Can't verify), settled by an evidence check. Verifier: admit — breaks the accepted "focus ring only on keyboard focus"; the palettes and the ring first met in the merge 464fdaa.
- F6. [tracked T4] styles/globals.css:227-230 The one-bit ink focus rect, inset 1px, runs along the label's top and bottom rows and touches the glyphs. Found by: re-review of round 1. Verifier: track — cosmetic; the rect shows, the label reads, and nothing sets the rect's exact look.
- F7. [fixed 9b802b1] styles/globals.css:225-226 F5's fix left the button's white focus rect in place, so the one-bit palettes drew two rects, and its comment said the white one vanished. Found by: re-review of round 1. Verifier: admit — the fix contradicted its own comment; a one-selector change.
- F8. [tracked T5] styles/globals.css:228-229 At fractional display scales the one-bit focus rect anti-aliases to gray. Found by: re-review of round 1. Verifier: track — the palette already shows gray at those scales before focus; no rule asks for purity there.

## Bug notes

- B1. 2026-12-01 "update this branch with all the latest changes from local main, make sure everything is still up to date with the content of the website"
  Done: 2026-12-01, 464fdaa, repro windows.test "SCOTT-997 B1: the moved desktop keeps main's palette hooks"
- B2. 2026-12-01 "the welcome text is being updated. so we'll need to check on it once its done before we wrap up this task"
  Done: 2026-12-01, 76aceec, repro agentOutputs.test "SCOTT-997 B2: the home Markdown and llms.txt carry main's new Welcome text"

## Follow-ups

- 2026-12-01 follow-up 1: base 876abf1, head 9b802b1; did B1, T1, T2 (B2 waits for the Welcome text update to land on main); review: general; no Codex pass: visual or device diff, 2 fixed, 0 new asks, 3 tracked, 0 dropped
- 2026-12-01 follow-up 2: base a78cc11, head 76aceec; did B2 (merged main c29d653 with the new Welcome and SCOTT-1070 palettes, ported Welcome into `data/welcome.ts`, `Lines` and `Home.tsx`); review: general; no Codex pass: visual or device diff, 0 fixed, 0 new asks, 0 tracked, 0 dropped

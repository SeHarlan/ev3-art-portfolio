# Review: SCOTT-1064 Techtonic window: iframe the site, Seed and About menus

Tier: Standard · risk: security headers (Techtonic `vercel.json` drops `X-Frame-Options: DENY` / `frame-ancestors 'none'`) · two repos (Techtonic + portfolio) · visual
Reviewed: 2026-11-30 · main at 03ab193 · reviewed 878ee7d · final 878ee7d (Techtonic branch `goodaf/SCOTT-1064-allow-ev3-framing` at 9b68bacb, its main at 366cc428)
Panel: general, risk lens: security headers; no Codex pass: visual or device diff
Oracle check: unchanged since cf84fc1 (Techtonic branch)
Rounds: 0 (no findings to fix)
Counts: 0 fixed, 0 asks, 0 tracked, 0 dropped

## Acceptance checks

- 1 Window frames the site; menu Seed, About; seed reloads with `?seed=`, even unchanged; About text and link; Go back doesn't reload: pass — `yarn test` → exit 0, every suite 0 fail, both SCOTT-1064 tests pass; browser check at 1280x800 (Playwright Chromium, portfolio dev :3064, Techtonic Vite :5164) → iframe `src="https://techtonic.ev3.art/"`, `allow="fullscreen"`, no Mint now; with `src` pointed at :5164 from the console the framed site draws its canvas, reports `top !== self`, shuffles its seed without a parent history entry and takes `n` after a click; Seed 42 → `?seed=42`, new frame + 1 load; Seed 42 again → new frame + load; clear → plain URL + load; clear again → new frame + load; parent `history.length` 4 throughout; About shows both paragraphs and "View the full standalone app here." with `here` → `https://techtonic.ev3.art`, `_blank`, `noopener noreferrer`, frame hidden; Go back → same iframe element and `contentWindow`, 0 loads. Console: only the blocked production frames (`frame-ancestors 'none'`), main's hydration `style` warning and SeedDropdown's `validateDOMNesting` warning
- 2 Techtonic CSP `frame-ancestors`, no `X-Frame-Options`, other headers unchanged: pass — `bun test src/pages/frame-headers.test.ts` (Techtonic worktree) → 0 fail, within 16 pass across the oracle and seed-url files
- 3 Framed new seed replaces the history entry; standalone still adds one: pass — `bun test src/pages/canvas/seed-url.framed.test.ts` plus `seed-url.test.ts` → 0 fail, within the same 16 pass
- Full check, portfolio: pass — `yarn test` exit 0; `npx tsc --noEmit` exit 0; `yarn build` exit 0
- Full check, Techtonic: pass — `bun test ./src ./packages ./scripts` → 1063 pass, 0 fail; `bun run build` exit 0; `bun run lint` exit 0; worktree clean afterward

## Asks

none

## Tracked follow-ups

none

## Worth checking by hand

Worktree: /Users/scottharlan/Scottys art/ev3-art-portfolio-95/.claude/worktrees/SCOTT-1064-techtonic-iframe · dev server: http://localhost:3064
- Open the Techtonic window (http://localhost:3064/?window=techtonic) → the frame shows the browser's blocked-frame page: production techtonic.ev3.art still sends `frame-ancestors 'none'` until the Techtonic branch is merged and deployed. Menus, About and Go back work regardless
- After deploying the Techtonic branch, run `curl -sI https://techtonic.ev3.art/` and `curl -sI https://techtonic.ev3.art/lab` → `content-security-policy: frame-ancestors 'self' https://ev3.art https://www.ev3.art http://localhost:*` and no `x-frame-options`; then the local window shows the live site

## Findings

none

## Bug notes

none

## Follow-ups

none

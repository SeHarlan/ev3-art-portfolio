// Screenshots and masks for pixelcount.mjs: each one-bit palette at DPR 1 and 2,
// first Welcome as the site opens, then with the Welcome and 2026 folder windows open (the folder active) and
// its View menu showing a disabled item, then with Sk3tch opened over them
// (active, the others inactive) and its Edit menu open.
// Usage: node capture.mjs <url> <out dir> [playwright index.mjs]
// Playwright isn't a repo dependency; this imports the copy bundled with the
// global @playwright/cli by default, and drives the installed Google Chrome.
import { mkdirSync, writeFileSync } from "node:fs"

const [url = "http://localhost:3066", out = "shots", pw =
  "/Users/scottharlan/.nvm/versions/node/v24.0.2/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs"] = process.argv.slice(2)
const { chromium } = await import(pw)
mkdirSync(out, { recursive: true })

// Raster images and artwork, which stay in color.
const MASKED = "img, canvas, iframe, video, svg image, .p95-swatch, .p95-current"
const readMask = (page, scale) => page.evaluate(({ sel, scale }) => ({
  scale,
  rects: [...document.querySelectorAll(sel)]
    .map(el => el.getBoundingClientRect())
    .filter(r => r.width > 0 && r.height > 0)
    .map(r => [r.x, r.y, r.width, r.height]),
}), { sel: MASKED, scale })

const shoot = async (page, name, scale) => {
  await page.mouse.move(0, 0)
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${out}/${name}.png` })
  writeFileSync(`${out}/${name}.json`, JSON.stringify(await readMask(page, scale)))
  console.log(`${out}/${name}.png`)
}

const browser = await chromium.launch({ channel: "chrome" })
for (const theme of ["bw", "bw-dark"]) {
  for (const scale of [1, 2]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: scale })
    await context.addInitScript(t => localStorage.setItem("ev3-p95-theme", t), theme)
    // Next's dev-only badge isn't site chrome.
    await context.addInitScript(() => addEventListener("DOMContentLoaded", () => {
      const style = document.createElement("style")
      style.textContent = "nextjs-portal { display: none !important; }"
      document.head.append(style)
    }))
    const page = await context.newPage()
    await page.goto(url)
    await page.waitForLoadState("networkidle")

    // Welcome as it opens: its text, bullets, links and logos.
    await shoot(page, `${theme}@${scale}x-welcome`, scale)

    await page.locator(".ev3-desktop-label", { hasText: /^2026$/ }).dblclick()

    // The 2026 folder's View menu, Maximize disabled as it is on small screens.
    const folder = page.locator("div.absolute.flex.flex-col.classic-border").filter({ has: page.locator('p:text-is("2026")') })
    await folder.locator("button.ev3-menu-item", { hasText: /^V\s*iew$/ }).click()
    await page.locator("button.ev3-menu-item:visible", { hasText: /Maximize$/ }).evaluate(b => { b.disabled = true })
    await shoot(page, `${theme}@${scale}x-host-menu`, scale)
    await page.keyboard.press("Escape")

    await page.locator(".ev3-icon", { hasText: /^Sk3tch$/ }).dblclick()
    await page.locator(".p95-root .p95-workspace canvas").waitFor()
    await page.waitForTimeout(1000)

    // Sk3tch active, its Edit menu open (Undo and Redo disabled on a new painting).
    const sk = page.locator(".p95-root")
    await sk.locator(".p95-menubar .p95-menu-item", { hasText: /^Edit$/ }).click()
    await shoot(page, `${theme}@${scale}x-sk3tch-menu`, scale)
    const disabled = await page.evaluate(() => [...document.querySelectorAll(".p95-root .p95-dropdown [aria-disabled=true]")]
      .filter(el => el.getClientRects().length > 0).length)
    console.log(`  Sk3tch Edit menu open with ${disabled} disabled items`)
    await context.close()
  }
}
await browser.close()

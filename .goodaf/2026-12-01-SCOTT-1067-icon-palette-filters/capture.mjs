// Screenshots and icon masks for pixelcount.mjs (SCOTT-1067), per palette and DPR:
// the site as it opens (desktop, Welcome, taskbar, Start), the 2023 folder in
// Large Icons, then DUET and Maurer Expanse opened from it (art and inverted
// art in title bars and the taskbar).
// Usage: node capture.mjs <url> <out dir> <themes,comma-separated> <scales,comma-separated> [playwright index.mjs]
// The mask lists only the CSS pixels inside icon <img> boxes where the icon is
// the topmost element, so windows over an icon don't count.
// Playwright isn't a repo dependency; this imports the copy bundled with the
// global @playwright/cli by default, and drives the installed Google Chrome.
import { mkdirSync, writeFileSync } from "node:fs"

const [url = "http://localhost:3067", out = "shots", themes = "gray,bw,bw-dark", scales = "1,2", pw =
  "/Users/scottharlan/.nvm/versions/node/v24.0.2/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs"] = process.argv.slice(2)
const { chromium } = await import(pw)
mkdirSync(out, { recursive: true })

const ICONS = ".ev3-icon-pixel, .ev3-icon-art, .ev3-icon-dithered"
const readMask = (page, scale) => page.evaluate(({ sel, scale }) => {
  const cells = [], perIcon = []
  for (const img of document.querySelectorAll(sel)) {
    const r = img.getBoundingClientRect()
    if (!r.width || !r.height) continue
    let n = 0
    for (let y = Math.max(0, Math.ceil(r.top)); y < Math.min(innerHeight, Math.floor(r.bottom)); y++)
      for (let x = Math.max(0, Math.ceil(r.left)); x < Math.min(innerWidth, Math.floor(r.right)); x++)
        if (document.elementFromPoint(x + 0.5, y + 0.5) === img) { cells.push([x, y]); n++ }
    const src = new URL(img.src)
    perIcon.push(`${img.className.match(/ev3-icon-\w+/g).join("+")} ${src.protocol === "data:" ? "data:" : src.searchParams.get("url") ?? src.pathname} ${Math.round(r.width)}px: ${n} px`)
  }
  return { scale, mode: "include", cells, perIcon }
}, { sel: ICONS, scale })

const shoot = async (page, name, scale) => {
  await page.mouse.move(0, 0)
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/${name}.png` })
  const mask = await readMask(page, scale)
  writeFileSync(`${out}/${name}.json`, JSON.stringify(mask))
  console.log(`${out}/${name}.png (${mask.cells.length} icon px)`)
  for (const line of mask.perIcon) console.log(`  ${line}`)
}

const browser = await chromium.launch({ channel: "chrome" })
for (const theme of themes.split(",")) {
  for (const scale of scales.split(",").map(Number)) {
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
    await page.waitForTimeout(500)
    await shoot(page, `${theme}@${scale}x-open`, scale)

    await page.locator(".ev3-desktop-label", { hasText: /^2023$/ }).dblclick()
    await page.locator(".ev3-icon").first().waitFor()
    await page.waitForLoadState("networkidle")
    await shoot(page, `${theme}@${scale}x-folder`, scale)

    for (const [work, name] of [["DUET", "duet"], ["Maurer Expanse", "maurer"]]) {
      await page.locator(".ev3-icon", { hasText: new RegExp(`^${work}$`) }).dispatchEvent("dblclick")
      await page.waitForTimeout(1500)
      await shoot(page, `${theme}@${scale}x-${name}`, scale)
    }
    await context.close()
  }
}
await browser.close()

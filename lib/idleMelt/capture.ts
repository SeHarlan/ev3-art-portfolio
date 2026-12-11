// The idle melt's desktop capture (SCOTT-1083): snapdom, loaded on the client only, at one
// pixel per CSS pixel. Iframes come out blank cross-origin, so every iframe is replaced by its
// work's still where the catalog has one, else the window's gray. The live wallpaper goes in at
// its CSS size, so a high-DPI screen doesn't PNG-encode it at device size.
import type { SnapdomPlugin } from "@zumer/snapdom"
import { titleId } from "@/components/AboutPanel"
import { WORKS } from "@/data/works"

/** The still for the iframe's work: its piece's thumb when the iframe's title names one, else the work's. */
const stillFor = (iframe: HTMLIFrameElement, dialog: Element | null): string | undefined => {
  const labelledBy = dialog?.getAttribute("aria-labelledby")
  const work = WORKS.find(w => titleId(w.windowKey) === labelledBy)
  if (!work) return undefined
  return work.items.find(item => item.title === iframe.title)?.thumb ?? work.still
}

const iframeStandIns: SnapdomPlugin = {
  name: "idle-melt-iframes",
  // Same input, same stand-ins: lets snapdom reuse an unchanged capture.
  pure: true,
  resolveNode(node) {
    if (node.tagName !== "IFRAME") return undefined
    const iframe = node as HTMLIFrameElement
    const dialog = iframe.closest('[role="dialog"]')
    const { width, height } = iframe.getBoundingClientRect()
    const still = stillFor(iframe, dialog)
    const box = { display: "block", width: `${width}px`, height: `${height}px` }
    if (still) {
      const img = document.createElement("img")
      img.src = still
      Object.assign(img.style, box, { objectFit: "cover" })
      return img
    }
    const div = document.createElement("div")
    Object.assign(div.style, box, { background: dialog ? getComputedStyle(dialog).backgroundColor : "#c0c0c0" })
    return div
  },
}

const wallpaperStandIn: SnapdomPlugin = {
  name: "idle-melt-wallpaper",
  resolveNode(node) {
    if (node.tagName !== "CANVAS" || !node.hasAttribute("data-wallpaper")) return undefined
    const canvas = node as HTMLCanvasElement
    const { width, height } = canvas.getBoundingClientRect()
    const w = Math.max(1, Math.round(width))
    const h = Math.max(1, Math.round(height))
    // Already at CSS size (a 1× screen): snapdom's own copy costs the same.
    if (canvas.width <= w && canvas.height <= h) return undefined
    const small = document.createElement("canvas")
    small.width = w
    small.height = h
    small.getContext("2d")?.drawImage(canvas, 0, 0, w, h)
    const img = document.createElement("img")
    img.src = small.toDataURL("image/png")
    Object.assign(img.style, { display: "block", width: `${width}px`, height: `${height}px` })
    return img
  },
}

/** `el` as a canvas at its CSS size, one pixel per CSS pixel. */
export const captureDesktop = async (el: HTMLElement): Promise<HTMLCanvasElement> => {
  const { snapdom } = await import("@zumer/snapdom")
  const result = await snapdom(el, { dpr: 1, scale: 1, plugins: [iframeStandIns, wallpaperStandIn] })
  return result.toCanvas({ dpr: 1 })
}

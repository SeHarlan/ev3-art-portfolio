import { useEffect, useRef } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { Theme, useThemeContext } from "@/context/ThemeProvider"
import { iconFor } from "@/data/groups"
import { workByWindowKey } from "@/data/works"
import { titleId } from "./AboutPanel"
import { createWallpaperEngine, OutputMode, SIM_FPS, SourceLayout, sourceSize, WallpaperSource } from "@/lib/wallpaper/engine"
import { randomSeed, wallpaperParams } from "@/lib/wallpaper/params"

// Media smaller than this (CSS px², the title-bar icon, a selector's thumbs are larger) isn't the window's art.
const MIN_SOURCE_AREA = 64 * 64
// Sim frames between looks for the source window's largest visible media.
const PICK_EVERY_FRAMES = 15
// An icon or still fits in this share of the desktop, centered, the plain color around it.
const ART_SCALE = 0.8

const OUTPUT_MODES: Record<Theme, OutputMode> = { "win95": 0, "gray": 1, "bw": 2, "bw-dark": 2 }

/** The window's element, found by its title (components/Window.tsx). */
const windowElement = (windowKey: string): Element | null =>
  document.getElementById(titleId(windowKey))?.closest('[role="dialog"]') ?? null

// TypeScript 5.0's DOM types lack checkVisibility's opacityProperty/visibilityProperty.
type CheckVisibility = (options: { opacityProperty: boolean, visibilityProperty: boolean }) => boolean

/**
 * Shown within its window: not display none or visibility hidden, and nothing between it and
 * the window faded to 0. The window's own fade doesn't count, so a minimized window still reads.
 */
const visibleIn = (el: Element, win: Element): boolean => {
  const check = (el as { checkVisibility?: CheckVisibility }).checkVisibility
  const shown = check
    ? check.call(el, { opacityProperty: false, visibilityProperty: true })
    : getComputedStyle(el).visibility !== "hidden"
  if (!shown) return false
  for (let node: Element | null = el; node && node !== win; node = node.parentElement) {
    if (getComputedStyle(node).opacity === "0") return false
  }
  return true
}

/** The window's largest visible canvas, video or image, by laid-out area (a minimized window's shrink doesn't count). */
const largestMedia = (win: Element): WallpaperSource | null => {
  let best: WallpaperSource | null = null
  let bestArea = MIN_SOURCE_AREA
  win.querySelectorAll<WallpaperSource>("canvas, video, img").forEach(el => {
    const area = el.clientWidth * el.clientHeight
    if (area > bestArea && visibleIn(el, win)) {
      best = el
      bestArea = area
    }
  })
  return best
}

/** The largest `w`×`h` that fits in `boxW`×`boxH`. */
const contain = (w: number, h: number, boxW: number, boxH: number): [number, number] => {
  const scale = Math.min(boxW / w, boxH / h)
  return [w * scale, h * scale]
}

/** The window's art: its true aspect, fitted to the desktop with a margin. */
const artLayout = (img: HTMLImageElement, deskW: number, deskH: number): SourceLayout => {
  const [width, height] = contain(img.naturalWidth, img.naturalHeight, deskW * ART_SCALE, deskH * ART_SCALE)
  return { width, height, tile: false }
}

/**
 * Live media: its true aspect at the size it shows in the window (fitted to the desktop
 * when larger), tiled out to the edges.
 */
const mediaLayout = (el: WallpaperSource, deskW: number, deskH: number): SourceLayout => {
  const [w, h] = sourceSize(el)
  let [width, height] = contain(w, h, el.clientWidth || w, el.clientHeight || h)
  if (width > deskW || height > deskH) [width, height] = contain(width, height, deskW, deskH)
  return { width, height, tile: true }
}

/** The art a window without readable media shows: its work's still, else its icon. */
const artSrc = (windowKey: string): string => workByWindowKey(windowKey)?.still ?? iconFor(windowKey)

/**
 * The live desktop background (SCOTT-1077 spike): the top window's canvas, video or image,
 * centered and tiled over the desktop (its art centered alone), moved by Techtonic's blobs and
 * healing back toward the live copy. The top window counts even when minimized, so minimizing
 * keeps its background. Behind the icons and windows; draws nothing with no window open.
 */
const LiveWallpaper = () => {
  const { orderState, openState } = useWindowsContext()
  const [orderList] = orderState
  const [openMap] = openState
  const { theme } = useThemeContext()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // The last window brought to the top that's still open, minimized or not.
  const sourceWindow = [...orderList].reverse().find(key => openMap[key])
  const sourceRef = useRef(sourceWindow)
  sourceRef.current = sourceWindow
  const mode = OUTPUT_MODES[theme]
  const modeRef = useRef(mode)
  modeRef.current = mode

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const params = wallpaperParams(randomSeed())
    // The visit's draw, for checking in the browser.
    canvas.dataset.params = JSON.stringify(params)
    let engine: ReturnType<typeof createWallpaperEngine>
    try {
      engine = createWallpaperEngine(canvas, params)
    } catch (e) {
      console.error("Live wallpaper failed to start", e)
      return
    }
    if (!engine) return
    const gl = engine

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const art = new Map<string, HTMLImageElement>()
    const artFor = (windowKey: string): HTMLImageElement => {
      const src = artSrc(windowKey)
      let img = art.get(src)
      if (!img) {
        img = new Image()
        img.src = src
        art.set(src, img)
      }
      return img
    }
    // Media that threw on upload (tainted): skipped for the window's art from then on.
    const unreadable = new WeakSet<Element>()

    let shownKey: string | undefined
    let media: WallpaperSource | null = null
    let sinceLook = 0
    // The feedback still holds the last window: the next readable frame fills all of it.
    let pendingReset = true
    let shownMode: OutputMode | null = null
    let last = performance.now()
    let carry = 0
    let raf = 0

    let deskW = 1
    let deskH = 1
    const sizeToDesktop = () => {
      const rect = canvas.getBoundingClientRect()
      deskW = Math.max(1, rect.width)
      deskH = Math.max(1, rect.height)
      gl.resize(rect.width, rect.height, window.devicePixelRatio || 1)
      pendingReset = true
    }
    sizeToDesktop()
    const observer = new ResizeObserver(sizeToDesktop)
    observer.observe(canvas)

    // What the canvas shows, in data-source, for checking in the browser.
    const label = (el: WallpaperSource, art: boolean) => {
      const text = art ? `art ${(el as HTMLImageElement).getAttribute("src")}` : el.tagName.toLowerCase()
      if (canvas.dataset.source !== text) canvas.dataset.source = text
    }

    // Uploads this frame's source: the window's media when it reads, else its art.
    const uploadSource = (windowKey: string): boolean => {
      if (!media || sinceLook >= PICK_EVERY_FRAMES || !media.isConnected) {
        const win = windowElement(windowKey)
        media = win && largestMedia(win)
        sinceLook = 0
      }
      sinceLook++
      if (media && !unreadable.has(media)) {
        const result = gl.upload(media)
        if (result === "ok") {
          gl.place(mediaLayout(media, deskW, deskH))
          label(media, false)
          return true
        }
        if (result === "unreadable") unreadable.add(media)
      }
      const img = artFor(windowKey)
      if (gl.upload(img) !== "ok") return false
      gl.place(artLayout(img, deskW, deskH))
      label(img, true)
      return true
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      // Hidden tabs get no frames; a long gap doesn't turn into a burst of steps.
      carry = Math.min(carry + now - last, 2000 / SIM_FPS)
      last = now

      const windowKey = sourceRef.current
      if (windowKey !== shownKey) {
        shownKey = windowKey
        media = null
        pendingReset = true
      }
      if (!windowKey) {
        if (shownMode !== null) gl.clear()
        shownMode = null
        return
      }

      const due = carry >= 1000 / SIM_FPS
      const still = reducedMotion.matches && !pendingReset
      if ((due || pendingReset) && !still) {
        carry = due ? carry - 1000 / SIM_FPS : carry
        if (uploadSource(windowKey)) {
          gl.step(pendingReset)
          pendingReset = false
          gl.render(modeRef.current)
          shownMode = modeRef.current
          return
        }
      }
      if (shownMode !== null && shownMode !== modeRef.current) {
        gl.render(modeRef.current)
        shownMode = modeRef.current
      }
    }
    raf = requestAnimationFrame(tick)

    const onVisibility = () => { last = performance.now() }
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      gl.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}

/** The desktop background: the live copy, or nothing over the plain color. */
export default function Wallpaper() {
  const { wallpaper, ready } = useWindowsContext()
  return ready && wallpaper === "live" ? <LiveWallpaper /> : null
}

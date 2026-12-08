import { useEffect, useRef } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { Theme, useThemeContext } from "@/context/ThemeProvider"
import { iconFor } from "@/data/groups"
import { workByWindowKey } from "@/data/works"
import { titleId } from "./AboutPanel"
import { createWallpaperEngine, OutputMode, SIM_FPS, WallpaperSource } from "@/lib/wallpaper/engine"
import { randomSeed, wallpaperParams } from "@/lib/wallpaper/params"

// Media smaller than this (CSS px², the title-bar icon, a selector's thumbs are larger) isn't the window's art.
const MIN_SOURCE_AREA = 64 * 64
// Sim frames between looks for the active window's largest visible media.
const PICK_EVERY_FRAMES = 15

const OUTPUT_MODES: Record<Theme, OutputMode> = { "win95": 0, "gray": 1, "bw": 2, "bw-dark": 2 }

/** The window's element, found by its title (components/Window.tsx). */
const windowElement = (windowKey: string): Element | null =>
  document.getElementById(titleId(windowKey))?.closest('[role="dialog"]') ?? null

// TypeScript 5.0's DOM types lack checkVisibility's opacityProperty/visibilityProperty.
type CheckVisibility = (options: { opacityProperty: boolean, visibilityProperty: boolean }) => boolean

const visible = (el: Element): boolean => {
  const check = (el as { checkVisibility?: CheckVisibility }).checkVisibility
  return check
    ? check.call(el, { opacityProperty: true, visibilityProperty: true })
    : getComputedStyle(el).visibility !== "hidden"
}

/** The window's largest visible canvas, video or image, by on-screen area. */
const largestMedia = (win: Element): WallpaperSource | null => {
  let best: WallpaperSource | null = null
  let bestArea = MIN_SOURCE_AREA
  win.querySelectorAll<WallpaperSource>("canvas, video, img").forEach(el => {
    const rect = el.getBoundingClientRect()
    const area = rect.width * rect.height
    if (area > bestArea && visible(el)) {
      best = el
      bestArea = area
    }
  })
  return best
}

/** The art a window without readable media shows: its work's still, else its icon. */
const artSrc = (windowKey: string): string => workByWindowKey(windowKey)?.still ?? iconFor(windowKey)

/**
 * The live desktop background (SCOTT-1077 spike): the active window's canvas, video or image,
 * stretched over the desktop and moved by Techtonic's blobs, healing back toward the live copy.
 * Behind the icons and windows; draws nothing with no active window, so the plain color shows.
 */
const LiveWallpaper = () => {
  const { activeWindow, paletteFx } = useWindowsContext()
  const { theme } = useThemeContext()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(activeWindow)
  activeRef.current = activeWindow
  const mode: OutputMode = paletteFx === "on" ? OUTPUT_MODES[theme] : 0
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

    const sizeToDesktop = () => {
      const rect = canvas.getBoundingClientRect()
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
          label(media, false)
          return true
        }
        if (result === "unreadable") unreadable.add(media)
      }
      const img = artFor(windowKey)
      if (gl.upload(img) !== "ok") return false
      label(img, true)
      return true
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      // Hidden tabs get no frames; a long gap doesn't turn into a burst of steps.
      carry = Math.min(carry + now - last, 2000 / SIM_FPS)
      last = now

      const windowKey = activeRef.current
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

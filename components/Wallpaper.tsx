import { useEffect, useRef } from "react"
import { useWindowsContext, wallpaperWindowOf } from "@/context/WindowsProvider"
import { Theme, useThemeContext } from "@/context/ThemeProvider"
import { iconFor } from "@/data/groups"
import { ART_CHECK_MS, artShowing } from "@/lib/art"
import { createWallpaperEngine, OutputMode, SIM_FPS } from "@/lib/wallpaper/engine"
import { randomSeed, wallpaperParams } from "@/lib/wallpaper/params"

// The icon fits in this share of the desktop, centered, the plain color around it.
const ICON_SCALE = 0.8

const OUTPUT_MODES: Record<Theme, OutputMode> = { "win95": 0, "gray": 1, "bw": 2, "bw-dark": 2 }

/**
 * The icon's size on the desktop, CSS px: the largest whole multiple of its own pixels that fits,
 * so every icon pixel is the same number of screen pixels; an icon larger than the space shrinks to fit.
 */
export const iconSize = (w: number, h: number, deskW: number, deskH: number): [number, number] => {
  const fit = Math.min((deskW * ICON_SCALE) / w, (deskH * ICON_SCALE) / h)
  const scale = fit >= 1 ? Math.floor(fit) : fit
  return [w * scale, h * scale]
}

/**
 * The live desktop background (SCOTT-1077): the top window's icon (a folder's folder icon,
 * a collection's own), centered at whole-pixel scale and moved by Techtonic's blobs, healing back
 * toward the icon. The top window counts even when minimized, so minimizing keeps its background.
 * Behind the icons and windows; draws nothing with no window open, so the plain color shows.
 */
const LiveWallpaper = () => {
  const { orderState, openState } = useWindowsContext()
  const [orderList] = orderState
  const [openMap] = openState
  const { theme } = useThemeContext()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sourceWindow = wallpaperWindowOf(orderList, openMap)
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
    const gl = (() => {
      try {
        return createWallpaperEngine(canvas, params)
      } catch (e) {
        console.error("Live wallpaper failed to start", e)
        return null
      }
    })()
    if (!gl) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const icons = new Map<string, HTMLImageElement>()
    const iconImage = (windowKey: string): HTMLImageElement => {
      const src = iconFor(windowKey)
      let img = icons.get(src)
      if (!img) {
        img = new Image()
        img.src = src
        icons.set(src, img)
      }
      return img
    }

    let shownKey: string | undefined
    // The icon on the desktop now.
    let shown: HTMLImageElement | null = null
    // The feedback still holds the last icon: the next step fills all of it with the new one.
    let pendingReset = true
    let shownMode: OutputMode | null = null
    let motionReduced = reducedMotion.matches
    let last = performance.now()
    let carry = 0
    let raf = 0
    // Art is up: the movement stops and the icon heals back (SCOTT-1083).
    let settle = false
    let artCheckedAt = -Infinity

    let deskW = 1
    let deskH = 1
    let deskDpr = 1
    const sizeToDesktop = () => {
      const rect = canvas.getBoundingClientRect()
      deskW = Math.max(1, rect.width)
      deskH = Math.max(1, rect.height)
      deskDpr = window.devicePixelRatio || 1
      gl.resize(rect.width, rect.height, deskDpr)
      // The icon's size depends on the desktop's.
      if (shown) gl.setIcon(shown, ...iconSize(shown.naturalWidth, shown.naturalHeight, deskW, deskH))
      pendingReset = true
    }
    sizeToDesktop()
    const observer = new ResizeObserver(sizeToDesktop)
    observer.observe(canvas)

    /** The window's icon in the source texture and placed; false while it loads. */
    const showIcon = (windowKey: string): boolean => {
      const img = iconImage(windowKey)
      if (img === shown) return true
      if (!gl.setIcon(img, ...iconSize(img.naturalWidth, img.naturalHeight, deskW, deskH))) return false
      shown = img
      // What it shows, for checking in the browser.
      canvas.dataset.source = img.getAttribute("src") ?? ""
      return true
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      // Hidden tabs get no frames; a long gap doesn't turn into a burst of steps.
      carry = Math.min(carry + now - last, 2000 / SIM_FPS)
      last = now
      // A move to a screen with another pixel ratio keeps the CSS size, so the observer doesn't see it.
      if ((window.devicePixelRatio || 1) !== deskDpr) sizeToDesktop()

      const windowKey = sourceRef.current
      if (windowKey !== shownKey) {
        shownKey = windowKey
        pendingReset = true
      }
      // Reduced motion turned on mid-visit: one reset step back to the still icon. Read here, not on
      // the query's change event, which Chromium didn't fire with `matches` read every frame.
      if (reducedMotion.matches !== motionReduced) {
        motionReduced = reducedMotion.matches
        pendingReset = true
      }
      if (!windowKey) {
        if (shownMode !== null) gl.clear()
        shownMode = null
        return
      }

      if (now - artCheckedAt >= ART_CHECK_MS) {
        artCheckedAt = now
        settle = artShowing()
        // Written on change only: a write dirties snapdom's mutation observer for the melt's captures.
        if (canvas.dataset.settle !== String(settle)) canvas.dataset.settle = String(settle)
      }
      const due = carry >= 1000 / SIM_FPS
      const still = reducedMotion.matches && !pendingReset
      let stepped = false
      if ((due || pendingReset) && !still) {
        carry = due ? carry - 1000 / SIM_FPS : carry
        if (showIcon(windowKey)) {
          gl.step(pendingReset, settle)
          pendingReset = false
          stepped = true
        }
      }
      // A new step, or a palette change to show on the still frame.
      if (stepped || (shownMode !== null && shownMode !== modeRef.current)) {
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
      data-wallpaper
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}

/** The desktop background: the live icon, or nothing over the plain color. */
export default function Wallpaper() {
  const { wallpaper, ready } = useWindowsContext()
  return ready && wallpaper === "live" ? <LiveWallpaper /> : null
}

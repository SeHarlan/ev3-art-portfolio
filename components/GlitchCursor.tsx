import { useEffect, useRef, useState } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { setCursorHandle } from "@/lib/glitchCursor/handle"
import { DEFAULT_PARAMS as p } from "@/lib/glitchCursor/params"

// The arrow from public/images/cursor.png, one character an art pixel: # outline, o fill. Its
// hot spot is the top-left pixel.
const GLYPH = [
  "#.........",
  "##........",
  "#o#.......",
  "#oo#......",
  "#ooo#.....",
  "#oooo#....",
  "#ooooo#...",
  "#oooooo#..",
  "#ooooooo#.",
  "#oooooooo#",
  "#ooooo####",
  "#oo#oo#...",
  "#o#.#oo#..",
  "##..#oo#..",
  ".....#oo#.",
  ".....#oo#.",
  "......##..",
]
const GLYPH_W = GLYPH[0].length
const GLYPH_H = GLYPH.length
// Art px of room round the glyph for the jitter and a row shift together.
const PAD = p.jitter + p.rowShift
const FINE = "(hover: hover) and (pointer: fine)"
// Into a cross-origin iframe Chromium sends the page no pointerout, so a pointer that stops moving
// this many ms after heading into one is taken to be inside it.
const IFRAME_WATCH_MS = 50
// CSS px ahead of the last position, along the last move, looked at for an iframe: at least this,
// and at least two of the last move's steps.
const IFRAME_REACH = 6
// On <html> once a mouse has moved: the CSS hides the native cursor where the arrow shows.
const ARMED_CLASS = "ev3-glitch-cursor"

/** A glitch's current roll: a whole-glyph offset, each row's sideways shift and the pixels dropped. */
type Glitch = { dx: number; dy: number; rows: number[]; drop: boolean[] }

const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1))

const rollGlitch = (): Glitch => {
  const rows = new Array<number>(GLYPH_H).fill(0)
  // One or two bands of rows slide sideways together.
  for (let band = randInt(1, 2); band > 0; band--) {
    const start = randInt(0, GLYPH_H - 1)
    const shift = (Math.random() < 0.5 ? -1 : 1) * randInt(1, p.rowShift)
    for (let y = start; y < Math.min(GLYPH_H, start + randInt(2, 6)); y++) rows[y] = shift
  }
  const drop = Array.from({ length: GLYPH_W * GLYPH_H }, () => Math.random() < p.dropRate)
  return { dx: randInt(-p.jitter, p.jitter), dy: randInt(-p.jitter, p.jitter), rows, drop }
}

/** Whether the arrow shows over this element: the page's own cursor there is none, and it isn't an iframe. */
const wantsArrow = (el: Element | null) =>
  !!el && !(el instanceof HTMLIFrameElement) && getComputedStyle(el).cursor === "none"

/**
 * The glitch cursor (SCOTT-1112): the desktop's arrow drawn by the page at `scale`, its fill
 * inverting what it passes over (a canvas under mix-blend-mode difference) under an unblended black
 * outline (a second canvas), so it reads on any palette. Glitches shift its rows, jitter it and drop
 * pixels: one every few seconds, one on every press, and one running for as long as a drag moves.
 * Each canvas is its own fixed layer, so the fill's blend reaches the page rather than a
 * transparent container. Shown only for a mouse, where the page's cursor is none; the native cursor
 * stays wherever another one wins (resize edges, title bars, text fields), over iframes and off the
 * page. Outside <main>, so the idle melt's capture never sees it: the melt stamps it into its capture
 * itself and hides it until the next move, so a still cursor washes away with the desktop.
 * `glitches` is Settings' Mouse glitches: off, no glitch runs and the arrow still inverts.
 */
const GlitchCursorLayers = ({ glitches }: { glitches: boolean }) => {
  const fillRef = useRef<HTMLCanvasElement>(null)
  const outlineRef = useRef<HTMLCanvasElement>(null)
  // Read inside the effect; `onGlitchesChange` applies a change to the running cursor.
  const glitchesRef = useRef(glitches)
  const onGlitchesChange = useRef<() => void>()

  useEffect(() => {
    const fill = fillRef.current
    const outline = outlineRef.current
    const fillCtx = fill?.getContext("2d")
    const outlineCtx = outline?.getContext("2d")
    if (!fill || !outline || !fillCtx || !outlineCtx) return
    const root = document.documentElement
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    let dpr = 0
    // Device px of room round the glyph: whole, so the glyph's top-left lands on a device pixel at
    // any scale and DPR.
    let padDev = 0
    let glitch: Glitch | null = null
    // A mouse button is down: moves are a drag.
    let pressed = false
    // A mouse move seen (the native cursor is hidden); the last pointer was a mouse; the pointer is
    // off the page or in an iframe; the element under it wants the arrow.
    let placed = false
    let mouse = false
    let away = false
    let wanted = false
    // The idle melt is showing it: hidden until the next mouse move.
    let melted = false
    let lastTarget: Element | null = null
    // The wait for the next random glitch; the running glitch's re-rolls, end and when it ends.
    let waitTimer = 0
    let glitchStep = 0
    let endTimer = 0
    let glitchEnd = 0
    let recheckTimer = 0
    let iframeTimer = 0
    // The last move's position and step, CSS px.
    let lastX = 0
    let lastY = 0
    let stepX = 0
    let stepY = 0
    // The canvases' top-left, CSS px.
    let left = 0
    let top = 0

    const drawLayer = (ctx: CanvasRenderingContext2D, kind: "#" | "o") => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
      ctx.fillStyle = kind === "#" ? "#000" : "#fff"
      for (let y = 0; y < GLYPH_H; y++) {
        for (let x = 0; x < GLYPH_W; x++) {
          if (GLYPH[y][x] !== kind || glitch?.drop[y * GLYPH_W + x]) continue
          const ax = x + (glitch ? glitch.dx + glitch.rows[y] : 0)
          const ay = y + (glitch ? glitch.dy : 0)
          // Whole device pixels, so blocks stay crisp at any DPR.
          const x0 = padDev + Math.round(ax * p.scale * dpr)
          const y0 = padDev + Math.round(ay * p.scale * dpr)
          ctx.fillRect(x0, y0, padDev + Math.round((ax + 1) * p.scale * dpr) - x0, padDev + Math.round((ay + 1) * p.scale * dpr) - y0)
        }
      }
    }
    const draw = () => {
      drawLayer(fillCtx, "o")
      drawLayer(outlineCtx, "#")
      fill.dataset.glitch = glitch ? "on" : "off"
    }
    const sizeToDpr = () => {
      if (window.devicePixelRatio === dpr) return
      dpr = window.devicePixelRatio || 1
      padDev = Math.round(PAD * p.scale * dpr)
      for (const canvas of [fill, outline]) {
        canvas.width = 2 * padDev + Math.ceil(GLYPH_W * p.scale * dpr)
        canvas.height = 2 * padDev + Math.ceil(GLYPH_H * p.scale * dpr)
        canvas.style.width = `${canvas.width / dpr}px`
        canvas.style.height = `${canvas.height / dpr}px`
      }
      draw()
    }
    sizeToDpr()

    const isShown = () => mouse && !away && wanted && !melted
    let lastShown: boolean | null = null
    const update = () => {
      const shown = isShown()
      if (shown === lastShown) return
      lastShown = shown
      const visibility = shown ? "visible" : "hidden"
      fill.style.visibility = visibility
      outline.style.visibility = visibility
      fill.dataset.visible = shown ? "true" : "false"
    }
    update()

    const stopGlitch = () => {
      window.clearTimeout(waitTimer)
      window.clearTimeout(endTimer)
      window.clearInterval(glitchStep)
      glitchStep = 0
      glitchEnd = 0
      glitch = null
    }
    // Reduced motion and Mouse glitches Off each stop every glitch.
    const mayGlitch = () => glitchesRef.current && !reducedMotion.matches
    const scheduleGlitch = () => {
      window.clearTimeout(waitTimer)
      if (!mayGlitch()) return
      waitTimer = window.setTimeout(() => glitchFor(randInt(p.glitchMin, p.glitchMax)), randInt(p.glitchGapMin, p.glitchGapMax))
    }
    const endGlitch = () => {
      stopGlitch()
      draw()
      scheduleGlitch()
    }
    /** Glitches for at least `ms` from now: starts one, or carries the running one on that long. */
    const glitchFor = (ms: number) => {
      if (!mayGlitch()) return
      window.clearTimeout(waitTimer)
      if (!glitchStep) {
        glitch = rollGlitch()
        draw()
        glitchStep = window.setInterval(() => {
          glitch = rollGlitch()
          draw()
        }, p.glitchStepMs)
      }
      const end = performance.now() + ms
      if (end > glitchEnd) {
        glitchEnd = end
        window.clearTimeout(endTimer)
        endTimer = window.setTimeout(endGlitch, ms)
      }
    }
    scheduleGlitch()

    // The element now under the still pointer: a click can remove its own target (a window's Close,
    // a menu item) and the page sends no move.
    const recheck = () => {
      lastTarget = document.elementFromPoint(lastX, lastY)
      wanted = wantsArrow(lastTarget)
      update()
    }

    const checkIframeAhead = () => {
      const len = Math.hypot(stepX, stepY)
      if (!len) return
      const reach = Math.max(IFRAME_REACH, 2 * len)
      if (document.elementFromPoint(lastX + stepX / len * reach, lastY + stepY / len * reach) instanceof HTMLIFrameElement) {
        away = true
        update()
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        mouse = false
        update()
        return
      }
      if (placed) {
        stepX = e.clientX - lastX
        stepY = e.clientY - lastY
      } else {
        root.classList.add(ARMED_CLASS)
        placed = true
      }
      lastX = e.clientX
      lastY = e.clientY
      window.clearTimeout(iframeTimer)
      iframeTimer = window.setTimeout(checkIframeAhead, IFRAME_WATCH_MS)
      // Style read before the transform writes below.
      const target = e.target instanceof Element ? e.target : null
      if (target !== lastTarget) {
        lastTarget = target
        wanted = wantsArrow(target)
      }
      sizeToDpr()
      // Snapped to whole device pixels; the glyph's top-left pixel sits on the pointer.
      left = (Math.round(e.clientX * dpr) - padDev) / dpr
      top = (Math.round(e.clientY * dpr) - padDev) / dpr
      const transform = `translate3d(${left}px, ${top}px, 0)`
      fill.style.transform = transform
      outline.style.transform = transform
      mouse = true
      away = false
      melted = false
      update()
      // A drag keeps the glitch running while it moves; it ends soon after the drag stops.
      if (pressed) glitchFor(p.dragGlitchMs)
    }
    // A press glitches. A press, release or cancel (a native drag) can also change the cursor under a
    // still pointer (a drag starting or ending); a cancel ends the press, with no release.
    const onButton = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        mouse = false
        update()
        return
      }
      pressed = e.type === "pointerdown"
      if (pressed) glitchFor(randInt(p.glitchMin, p.glitchMax))
      window.clearTimeout(recheckTimer)
      recheckTimer = window.setTimeout(recheck, 0)
    }
    // Into an iframe the page gets no more moves, so the arrow would stick at its edge.
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget === null || e.relatedTarget instanceof HTMLIFrameElement) {
        away = true
        update()
      }
    }
    // A release off the page never reaches it: the press ends here.
    const onAway = () => {
      away = true
      pressed = false
      update()
    }
    // Reduced motion or Mouse glitches changed: a glitch stops, and the schedule restarts if allowed.
    onGlitchesChange.current = endGlitch

    setCursorHandle({
      isShown,
      stamp: (ctx, originX, originY) => {
        // Both canvases share one size.
        const w = fill.width / dpr
        const h = fill.height / dpr
        ctx.save()
        ctx.imageSmoothingEnabled = false
        ctx.globalCompositeOperation = "difference"
        ctx.drawImage(fill, left - originX, top - originY, w, h)
        ctx.globalCompositeOperation = "source-over"
        ctx.drawImage(outline, left - originX, top - originY, w, h)
        ctx.restore()
      },
      hideUntilMove: () => {
        melted = true
        update()
      },
    })

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onButton, { passive: true, capture: true })
    window.addEventListener("pointerup", onButton, { passive: true, capture: true })
    window.addEventListener("pointercancel", onButton, { passive: true, capture: true })
    window.addEventListener("pointerout", onOut, { passive: true })
    window.addEventListener("blur", onAway)
    root.addEventListener("mouseleave", onAway)
    reducedMotion.addEventListener("change", endGlitch)
    return () => {
      onGlitchesChange.current = undefined
      setCursorHandle(null)
      stopGlitch()
      window.clearTimeout(recheckTimer)
      window.clearTimeout(iframeTimer)
      root.classList.remove(ARMED_CLASS)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onButton, { capture: true })
      window.removeEventListener("pointerup", onButton, { capture: true })
      window.removeEventListener("pointercancel", onButton, { capture: true })
      window.removeEventListener("pointerout", onOut)
      window.removeEventListener("blur", onAway)
      root.removeEventListener("mouseleave", onAway)
      reducedMotion.removeEventListener("change", endGlitch)
    }
  }, [])

  useEffect(() => {
    if (glitchesRef.current === glitches) return
    glitchesRef.current = glitches
    onGlitchesChange.current?.()
  }, [glitches])

  // Sized to the device's pixels once mounted.
  const style = { visibility: "hidden" as const }
  return (
    <>
      <canvas
        ref={fillRef}
        aria-hidden
        data-glitch-cursor="fill"
        style={style}
        className="fixed left-0 top-0 pointer-events-none z-[9999] mix-blend-difference [image-rendering:pixelated]"
      />
      <canvas
        ref={outlineRef}
        aria-hidden
        data-glitch-cursor="outline"
        style={style}
        className="fixed left-0 top-0 pointer-events-none z-[9999] [image-rendering:pixelated]"
      />
    </>
  )
}

/** The glitch cursor on a fine hover pointer (a mouse or trackpad); nothing on touch screens. */
export default function GlitchCursor() {
  const { idleEffect, ready } = useWindowsContext()
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const query = window.matchMedia(FINE)
    const onChange = () => setFine(query.matches)
    onChange()
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return fine ? <GlitchCursorLayers glitches={ready && idleEffect === "on"} /> : null
}

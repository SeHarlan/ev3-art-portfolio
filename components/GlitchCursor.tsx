import { useEffect, useRef, useState } from "react"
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
// Art px of room round the glyph for the jitter, a row shift and the split together.
const PAD = p.jitter + p.rowShift + p.splitOffset
const FINE = "(hover: hover) and (pointer: fine)"
// Into a cross-origin iframe Chromium sends the page no pointerout, so a pointer that stops moving
// this many ms after heading into one is taken to be inside it.
const IFRAME_WATCH_MS = 50
// CSS px ahead of the last position, along the last move, looked at for an iframe: at least this,
// and at least two of the last move's steps.
const IFRAME_REACH = 6
// On <html> once a mouse has moved: the CSS hides the native cursor where the arrow shows.
const ARMED_CLASS = "ev3-glitch-cursor"
// Where the page used to show the pointer hand (Tailwind's preflight on buttons, the browser on
// links, Maurer's own controls), and on clickable icons: the arrow splits into red, green and
// blue there instead.
const POINTER_TARGETS = "a:any-link, button:not(:disabled), [role='button'], .custom-checkbox, #tabs label, .ev3-icon"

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
 * Whether this element is somewhere the pointer hand used to show, or a clickable icon. Of the
 * targets that kept the arrow (`.custom-cursor`), only those holding an icon image split: desktop
 * and folder icons, not Start menu entries.
 */
const wantsSplit = (el: Element | null) => {
  const target = el?.closest(POINTER_TARGETS)
  return !!target && (!target.matches(".custom-cursor") || !!target.querySelector("img"))
}

/**
 * The glitch cursor (SCOTT-1112, spike): the desktop's arrow drawn by the page at 2×, its fill
 * inverting what it passes over (a canvas under mix-blend-mode difference) under an unblended black
 * outline (a second canvas), so it reads on any palette. Glitches every few seconds shift its rows,
 * jitter it and drop pixels; over buttons and links, where the pointer hand used to show, the fill
 * eases apart into red, green and blue, and a press closes it again. Each canvas is its own fixed layer, so the fill's blend reaches the page rather than a
 * transparent container. Shown only for a mouse, where the page's cursor is none; the native cursor
 * stays wherever another one wins (resize edges, title bars, text fields), over iframes and off the
 * page. Outside <main>, so the idle melt's capture never sees it: the melt stamps it into its capture
 * itself and hides it until the next move, so a still cursor washes away with the desktop.
 */
const GlitchCursorLayers = () => {
  const fillRef = useRef<HTMLCanvasElement>(null)
  const outlineRef = useRef<HTMLCanvasElement>(null)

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
    // Over a pointer target; a mouse button down; how far the split is open, 0–1, easing toward
    // open while hovering and not pressed, closed otherwise.
    let hover = false
    let pressed = false
    let splitAmount = 0
    let splitRaf = 0
    let splitLast = 0
    let splitClosing = false
    // A position seen; the last pointer was a mouse; the pointer is off the page or in an iframe;
    // the element under it wants the arrow.
    let placed = false
    let mouse = false
    let away = false
    let wanted = false
    // The idle melt is showing it: hidden until the next mouse move.
    let melted = false
    let lastTarget: Element | null = null
    // The wait for the next glitch, then the running glitch's end; its re-rolls.
    let glitchTimer = 0
    let glitchStep = 0
    let recheckTimer = 0
    let iframeTimer = 0
    // The last move's position and step, CSS px.
    let lastX = 0
    let lastY = 0
    let stepX = 0
    let stepY = 0

    const drawLayer = (ctx: CanvasRenderingContext2D, kind: "#" | "o") => {
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
      // Whole device pixels apart. Opening eases in and out (smoothstep), so the few pixel steps
      // there are spread across it; closing is linear, so it snaps shut from the first frame.
      const eased = splitClosing ? splitAmount : splitAmount * splitAmount * (3 - 2 * splitAmount)
      const offset = Math.round(eased * p.splitOffset * p.scale * dpr)
      const passes: [string, number][] = kind === "#"
        ? [["#000", 0]]
        : offset
          ? [["#f00", -offset], ["#0f0", 0], ["#00f", offset]]
          : [["#fff", 0]]
      // The split's copies add up to white where they overlap, so the fill inverts there as usual.
      if (passes.length > 1) ctx.globalCompositeOperation = "lighter"
      for (const [color, shift] of passes) {
        ctx.fillStyle = color
        for (let y = 0; y < GLYPH_H; y++) {
          for (let x = 0; x < GLYPH_W; x++) {
            if (GLYPH[y][x] !== kind || glitch?.drop[y * GLYPH_W + x]) continue
            const ax = x + (glitch ? glitch.dx + glitch.rows[y] : 0)
            const ay = y + (glitch ? glitch.dy : 0)
            // Whole device pixels, so blocks stay crisp at any DPR.
            const x0 = padDev + Math.round(ax * p.scale * dpr)
            const y0 = padDev + Math.round(ay * p.scale * dpr)
            ctx.fillRect(x0 + shift, y0, padDev + Math.round((ax + 1) * p.scale * dpr) - x0, padDev + Math.round((ay + 1) * p.scale * dpr) - y0)
          }
        }
      }
    }
    const draw = () => {
      drawLayer(fillCtx, "o")
      drawLayer(outlineCtx, "#")
      fill.dataset.glitch = glitch ? "on" : "off"
      fill.dataset.split = splitAmount > 0 ? "on" : "off"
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

    const isShown = () => placed && mouse && !away && wanted && !melted
    const update = () => {
      const shown = isShown()
      const visibility = shown ? "visible" : "hidden"
      fill.style.visibility = visibility
      outline.style.visibility = visibility
      fill.dataset.visible = shown ? "true" : "false"
    }
    update()

    const stopGlitch = () => {
      window.clearTimeout(glitchTimer)
      window.clearInterval(glitchStep)
      glitch = null
    }
    const scheduleGlitch = () => {
      window.clearTimeout(glitchTimer)
      if (reducedMotion.matches) return
      glitchTimer = window.setTimeout(startGlitch, randInt(p.glitchGapMin, p.glitchGapMax))
    }
    const startGlitch = () => {
      glitch = rollGlitch()
      draw()
      glitchStep = window.setInterval(() => {
        glitch = rollGlitch()
        draw()
      }, p.glitchStepMs)
      glitchTimer = window.setTimeout(() => {
        window.clearInterval(glitchStep)
        glitch = null
        draw()
        scheduleGlitch()
      }, randInt(p.glitchMin, p.glitchMax))
    }
    scheduleGlitch()

    // Eases the split toward open or closed, a frame at a time; at once under reduced motion.
    const splitFrame = (now: number) => {
      const target = hover && !pressed ? 1 : 0
      splitClosing = target < splitAmount
      const step = reducedMotion.matches ? 1 : Math.min(now - splitLast, 100) / (splitClosing ? p.splitCloseMs : p.splitOpenMs)
      splitLast = now
      splitAmount = target > splitAmount ? Math.min(target, splitAmount + step) : Math.max(target, splitAmount - step)
      draw()
      splitRaf = splitAmount === target ? 0 : requestAnimationFrame(splitFrame)
    }
    const moveSplit = () => {
      if (splitRaf || splitAmount === (hover && !pressed ? 1 : 0)) return
      splitLast = performance.now()
      splitFrame(splitLast)
    }

    // The arrow wants this target, and splits over it.
    const readTarget = () => {
      wanted = wantsArrow(lastTarget)
      hover = wantsSplit(lastTarget)
      moveSplit()
    }
    const recheck = () => {
      readTarget()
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
      }
      lastX = e.clientX
      lastY = e.clientY
      window.clearTimeout(iframeTimer)
      iframeTimer = window.setTimeout(checkIframeAhead, IFRAME_WATCH_MS)
      if (!root.classList.contains(ARMED_CLASS)) {
        root.classList.add(ARMED_CLASS)
        lastTarget = null
      }
      sizeToDpr()
      // Snapped to whole device pixels; the glyph's top-left pixel sits on the pointer.
      const x = (Math.round(e.clientX * dpr) - padDev) / dpr
      const y = (Math.round(e.clientY * dpr) - padDev) / dpr
      const transform = `translate3d(${x}px, ${y}px, 0)`
      fill.style.transform = transform
      outline.style.transform = transform
      placed = true
      mouse = true
      away = false
      melted = false
      const target = e.target instanceof Element ? e.target : null
      if (target !== lastTarget) {
        lastTarget = target
        readTarget()
      }
      update()
    }
    // A press closes the split and a release opens it again. Either can change the cursor under a
    // still pointer (a drag starting or ending).
    const onButton = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        mouse = false
        update()
        return
      }
      pressed = e.type === "pointerdown"
      moveSplit()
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
      moveSplit()
      update()
    }
    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stopGlitch()
        draw()
      } else {
        scheduleGlitch()
      }
    }

    setCursorHandle({
      stamp: (ctx, originX, originY) => {
        if (!isShown()) return false
        const at = new DOMMatrix(fill.style.transform)
        ctx.save()
        ctx.imageSmoothingEnabled = false
        ctx.globalCompositeOperation = "difference"
        ctx.drawImage(fill, at.e - originX, at.f - originY, fill.width / dpr, fill.height / dpr)
        ctx.globalCompositeOperation = "source-over"
        ctx.drawImage(outline, at.e - originX, at.f - originY, outline.width / dpr, outline.height / dpr)
        ctx.restore()
        return true
      },
      hideUntilMove: () => {
        melted = true
        update()
      },
    })

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onButton, { passive: true, capture: true })
    window.addEventListener("pointerup", onButton, { passive: true, capture: true })
    window.addEventListener("pointerout", onOut, { passive: true })
    window.addEventListener("blur", onAway)
    root.addEventListener("mouseleave", onAway)
    reducedMotion.addEventListener("change", onMotionChange)
    return () => {
      setCursorHandle(null)
      stopGlitch()
      cancelAnimationFrame(splitRaf)
      window.clearTimeout(recheckTimer)
      window.clearTimeout(iframeTimer)
      root.classList.remove(ARMED_CLASS)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onButton, { capture: true })
      window.removeEventListener("pointerup", onButton, { capture: true })
      window.removeEventListener("pointerout", onOut)
      window.removeEventListener("blur", onAway)
      root.removeEventListener("mouseleave", onAway)
      reducedMotion.removeEventListener("change", onMotionChange)
    }
  }, [])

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
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const query = window.matchMedia(FINE)
    const onChange = () => setFine(query.matches)
    onChange()
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return fine ? <GlitchCursorLayers /> : null
}

import { useEffect, useRef } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { ART_CHECK_MS, artShowing } from "@/lib/art"
import { cursorHandle } from "@/lib/glitchCursor/handle"
import { captureDesktop } from "@/lib/idleMelt/capture"
import { createIdleMeltEngine, Mode } from "@/lib/idleMelt/engine"
import { DEFAULT_PARAMS as p, lifeSpan } from "@/lib/idleMelt/params"

const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"] as const
// Steps a frame may catch up on after a slow frame.
const MAX_STEPS_PER_FRAME = 2
// A release ends this long after its lives start, in lives: a margin over the 8-bit rounding.
const RELEASE_TAIL = 1.1

/**
 * idle: waiting out the delay; capturing: the idle trigger's capture running; running: pixels
 * around the focal point moving, their lives on hold; dissolving: released, lives ticking down.
 */
type State = "idle" | "capturing" | "running" | "dissolving"
/** What started the effect: the idle delay, or a press. */
type Trigger = "idle" | "press"

/**
 * Whether a press here pushes: the desktop and a window's chrome (title bar, its buttons, frame,
 * status row), never a window's menu row or content, nor the taskbar.
 */
const pushesAt = (target: EventTarget | null): boolean =>
  target instanceof Element && !!target.closest("#window-container") && !target.closest("[data-window-part]")

/**
 * The idle pixel melt (SCOTT-1083): one effect, two triggers. After the idle delay with
 * no activity, or on a press on the desktop or a window's chrome, a capture of the desktop whose
 * pixels move outward from the focal point over a widening radius, wrapping round the edges.
 * Activity (idle) or letting go (press) releases them: each drops out by the end of its life.
 * Lives start Release delay after the release. Nothing starts while art is up on the page, and
 * art coming up releases a run with no delay. Every start captures afresh, every press included,
 * so the capture is never older than the last start. A press's focal point follows the pointer; a
 * press while running or released carries on at once on the capture it has, then restarts on its
 * own capture when that lands. A fixed canvas over everything,
 * outside <main>, so the capture never sees it.
 */
const IdleMeltOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const main = document.querySelector("main")
    if (!canvas || !main) return
    const gl = (() => {
      try {
        return createIdleMeltEngine(canvas)
      } catch (e) {
        console.error("Idle melt failed to start", e)
        return null
      }
    })()
    if (!gl) return

    const noHover = window.matchMedia("(hover: none)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let state: State = "idle"
    const setState = (next: State) => {
      state = next
      canvas.dataset.state = next
      // Cleared while idle or capturing: hidden, so no empty full-viewport layer is composited.
      canvas.style.visibility = next === "running" || next === "dissolving" ? "visible" : "hidden"
    }
    setState("idle")
    let trigger: Trigger = "idle"

    let cursor: { x: number; y: number } | null = null
    // The focal point the running effect moves pixels away from.
    let center = { x: 0, y: 0 }
    let lastActivity = performance.now()
    // A new token on activity: an idle capture that finishes under an old one is thrown away.
    let token = 0
    let timer = 0
    let raf = 0
    let last = 0
    let carry = 0
    // Seconds since the reset (the noise's time), and since running started (the radius's).
    let runTime = 0
    let activeTime = 0
    // Sim seconds since running started: the age order's clock.
    let holdTime = 0
    let frame = 0
    let releasedAt = 0
    let artCheckedAt = 0
    // The widest the idle trigger's area gets, CSS px; set at each run, since a resize ends one.
    let maxRadius = 0
    // The pointer is down; the start radius still to come live; a press waiting on its capture.
    let pressed = false
    let emitPending = false
    let pressStarting = false
    // Unmounted (Mouse glitches set Off): a capture landing after it starts nothing.
    let disposed = false
    // An idle run's capture holds the glitch cursor: the live one hides once a frame shows it.
    let hideCursorOnRender = false

    // Never two screenshots at once: a press during the idle trigger's capture shares it.
    let inFlight: Promise<HTMLCanvasElement | null> | null = null
    const capture = (): Promise<HTMLCanvasElement | null> => {
      if (inFlight) return inFlight
      inFlight = captureDesktop(main)
        .catch(e => {
          console.error("Idle melt capture failed", e)
          return null
        })
        .finally(() => { inFlight = null })
      return inFlight
    }

    const sizeToMain = () => {
      const rect = main.getBoundingClientRect()
      gl.resize(rect.width, rect.height)
    }

    const schedule = (ms: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(onIdle, Math.max(0, ms))
    }
    const scheduleFromLastActivity = () => schedule(p.idleDelay - (performance.now() - lastActivity))

    const onIdle = () => {
      if (state !== "idle" || !cursor || noHover.matches || reducedMotion.matches || document.hidden || artShowing()) return
      startIdle(cursor)
    }

    const stopLoop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const startLoop = () => {
      carry = 0
      last = performance.now()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const toIdle = () => {
      hideCursorOnRender = false
      stopLoop()
      gl.clear()
      setState("idle")
    }

    /** Runs the effect from `at`; a new capture resets it, none carries on what's moving. */
    const run = (result: HTMLCanvasElement | null, at: { x: number; y: number }, kind: Trigger) => {
      if (result) {
        sizeToMain()
        gl.setCapture(result)
        gl.reset()
        runTime = 0
        frame = 0
      }
      trigger = kind
      canvas.dataset.trigger = kind
      maxRadius = (Math.hypot(canvas.clientWidth, canvas.clientHeight) * p.maxRadiusPct) / 100
      center = at
      activeTime = 0
      holdTime = 0
      emitPending = true
      setState("running")
      startLoop()
    }

    const release = () => {
      releasedAt = performance.now()
      setState("dissolving")
    }

    /**
     * The idle capture with the glitch cursor drawn in where it shows, so a still cursor washes away
     * with the desktop. On a copy: snapdom may reuse what it returned.
     */
    const withCursor = (result: HTMLCanvasElement): HTMLCanvasElement => {
      const handle = cursorHandle()
      if (!handle) return result
      const copy = document.createElement("canvas")
      copy.width = result.width
      copy.height = result.height
      const ctx = copy.getContext("2d")
      if (!ctx) return result
      ctx.drawImage(result, 0, 0)
      const rect = main.getBoundingClientRect()
      if (!handle.stamp(ctx, rect.left, rect.top)) return result
      hideCursorOnRender = true
      return copy
    }

    const startIdle = async (at: { x: number; y: number }) => {
      const mine = ++token
      setState("capturing")
      const result = await capture()
      // Activity while capturing: discard, never show a capture from before the cursor moved.
      if (mine !== token || state !== "capturing") return
      if (!result) return toIdle()
      run(withCursor(result), at, "idle")
    }

    const startPress = async () => {
      // Already moving: the press carries on from there at once, on the capture it has, until its own lands.
      if (state === "running" || state === "dissolving") run(null, center, "press")
      pressStarting = true
      const result = await capture()
      pressStarting = false
      if (disposed || !result) return
      // An idle capture in flight gives way.
      token++
      run(result, center, "press")
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (state !== "running" && state !== "dissolving") return
      // Art came up: nothing new moves, and lives start ticking now, so what's out dissolves.
      if (now - artCheckedAt >= ART_CHECK_MS) {
        artCheckedAt = now
        if (artShowing()) {
          if (state === "running") release()
          releasedAt = Math.min(releasedAt, now - p.releaseDelay)
        }
      }
      // Hidden tabs get no frames; a long gap doesn't become a burst.
      const dt = Math.min(now - last, 100)
      last = now
      const mode: Mode = state === "running" ? 0 : 1
      runTime += dt / 1000
      if (mode === 0) activeTime += dt / 1000
      const stepMs = 1000 / p.simFps
      carry = Math.min(carry + dt, stepMs * MAX_STEPS_PER_FRAME)
      // A press holds its start radius; only the idle trigger widens.
      const radius = trigger === "press" ? p.startRadius : Math.min(p.startRadius + p.growth * activeTime, maxRadius)
      let stepped = false
      // Released, lives wait out the release delay before they tick.
      const decay = state === "dissolving" && now - releasedAt < p.releaseDelay ? 0 : stepMs / lifeSpan(p)
      // Released, the middle stops refilling after the center feed time, so the pixels leave a ring.
      const feed = state !== "dissolving" || now - releasedAt < p.centerFeedMs
      while (carry >= stepMs) {
        carry -= stepMs
        const emit = emitPending
        emitPending = false
        gl.step({ mode, cursor: center, radius, emit, decay, feed, holdTime, stepTime: stepMs / 1000, coverage: trigger === "press" ? p.pressCoverage : p.coverage, time: runTime, frame })
        if (mode === 0) holdTime += stepMs / 1000
        frame++
        stepped = true
      }
      if (stepped) {
        gl.render()
        if (hideCursorOnRender) {
          hideCursorOnRender = false
          cursorHandle()?.hideUntilMove()
        }
      }
      if (trigger === "press" && state === "running" && !pressed) release()
      if (state === "dissolving" && now - releasedAt > p.releaseDelay + lifeSpan(p) * RELEASE_TAIL) {
        toIdle()
        scheduleFromLastActivity()
        return
      }
    }

    const onActivity = (e: Event) => {
      if (e instanceof PointerEvent) {
        cursor = { x: e.clientX, y: e.clientY }
        // A held press follows the pointer.
        if (pressed) center = cursor
      }
      lastActivity = performance.now()
      hideCursorOnRender = false
      if (state === "capturing") {
        token++
        setState("idle")
      } else if (state === "running" && trigger === "idle") {
        release()
      }
      if (state === "idle") schedule(p.idleDelay)
    }

    // Touch presses too: only the idle trigger needs a hovering pointer.
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !pushesAt(e.target) || reducedMotion.matches || artShowing()) return
      pressed = true
      center = { x: e.clientX, y: e.clientY }
      if (!pressStarting) startPress()
    }
    const onPointerUp = () => { pressed = false }

    const onVisibility = () => {
      last = performance.now()
      if (!document.hidden && state === "idle") scheduleFromLastActivity()
    }
    // A resize leaves the capture out of place: drop it.
    const onResize = () => {
      if (state === "running" || state === "dissolving") {
        toIdle()
        scheduleFromLastActivity()
      }
    }

    for (const type of ACTIVITY_EVENTS) window.addEventListener(type, onActivity, { passive: true, capture: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true })
    window.addEventListener("pointerup", onPointerUp, { capture: true })
    window.addEventListener("pointercancel", onPointerUp, { capture: true })
    window.addEventListener("blur", onPointerUp)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("resize", onResize)
    schedule(p.idleDelay)

    return () => {
      disposed = true
      token++
      stopLoop()
      window.clearTimeout(timer)
      for (const type of ACTIVITY_EVENTS) window.removeEventListener(type, onActivity, { capture: true })
      window.removeEventListener("pointerdown", onPointerDown, { capture: true })
      window.removeEventListener("pointerup", onPointerUp, { capture: true })
      window.removeEventListener("pointercancel", onPointerUp, { capture: true })
      window.removeEventListener("blur", onPointerUp)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("resize", onResize)
      gl.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      data-idle-melt
      className="fixed inset-0 w-full h-full pointer-events-none z-[9998] [image-rendering:pixelated]"
    />
  )
}

/** The idle melt while its setting is on; nothing until the saved setting is read. */
export default function IdleMelt() {
  const { idleEffect, ready } = useWindowsContext()
  return ready && idleEffect === "on" ? <IdleMeltOverlay /> : null
}

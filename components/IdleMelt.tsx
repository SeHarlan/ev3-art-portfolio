import { useEffect, useRef, useState } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { captureDesktop } from "@/lib/idleMelt/capture"
import { createIdleMeltEngine, Mode } from "@/lib/idleMelt/engine"
import { DEFAULT_PARAMS, IdleMeltParams, lifeSpan, mergeParams } from "@/lib/idleMelt/params"
import IdleMeltPanel from "./IdleMeltPanel"

// v2: tunings saved before Life and the release delay existed are dropped, not merged.
const TUNE_STORAGE_KEY = "ev3-p95-idle-melt-tune-v2"
const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"] as const
// Steps a frame may catch up on after a slow frame.
const MAX_STEPS_PER_FRAME = 2
// A release ends this long after its lives start, in lives: a margin over the 8-bit rounding.
const RELEASE_TAIL = 1.1
// Ms between checks for art while the effect runs.
const ART_CHECK_MS = 250
const ART_MIN_PX = 16
const ART_SELECTOR = ["img", "video", "iframe", "canvas"].map(tag => `main [data-window-part="content"] ${tag}`).join(", ")

/**
 * idle: waiting out the delay; capturing: the idle trigger's capture running; running: pixels
 * around the focal point moving, their lives on hold; dissolving: released, lives ticking down.
 */
type State = "idle" | "capturing" | "running" | "dissolving"
/** What started the effect: the idle delay, or a press. */
type Trigger = "idle" | "press"

/** What the panel can do to the running effect. */
export interface IdleMeltControls {
  trigger: () => void;
}

/** Capture timings for the panel's readout. */
export interface IdleMeltStats {
  /** Ms the last capture took. */
  captureMs: number;
  /** When each capture of the last 2 s finished, performance.now() ms. */
  captureTimes: number[];
}

/**
 * Whether a press here pushes: the desktop and a window's chrome (title bar, its buttons, frame,
 * status row), never a window's menu row or content, nor the taskbar.
 */
const pushesAt = (target: EventTarget | null): boolean =>
  target instanceof Element && !!target.closest("#window-container") && !target.closest("[data-window-part]")

/**
 * Whether art is up: an image, video, iframe or canvas in a window's content, not in a
 * minimized window (inert) nor a selection window's thumbs, nor under ART_MIN_PX a side (a
 * visually hidden image is 1 px).
 */
const artShowing = () => Array.from(document.querySelectorAll(ART_SELECTOR)).some(el => {
  if (el.closest("[inert], [data-work-selector]")) return false
  const r = el.getBoundingClientRect()
  return r.width >= ART_MIN_PX && r.height >= ART_MIN_PX
})

/**
 * The idle pixel melt (SCOTT-1083 spike): one effect, two triggers. After the idle delay with
 * no activity, or on a press on the desktop or a window's chrome, a capture of the desktop whose
 * pixels move outward from the focal point over a widening radius, wrapping round the edges.
 * Activity (idle) or letting go (press) releases them: each drops out by the end of its life.
 * Lives start Release delay after the release. Nothing starts while art is up on the page,
 * and art coming up releases a run with no delay. A
 * press recaptures at the set rate while it runs, and its focal point follows the pointer; a
 * press during a release leaves the released pixels dissolving. A fixed canvas over everything, outside <main>, so the capture never sees it, nor the panel.
 */
const IdleMeltOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [params, setParamsState] = useState<IdleMeltParams>(DEFAULT_PARAMS)
  const paramsRef = useRef(params)
  paramsRef.current = params
  // While on, activity is ignored: an idle run keeps running for tuning.
  const [hold, setHold] = useState(false)
  const holdRef = useRef(hold)
  holdRef.current = hold
  const controlsRef = useRef<IdleMeltControls>({ trigger: () => {} })
  const statsRef = useRef<IdleMeltStats>({ captureMs: 0, captureTimes: [] })

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TUNE_STORAGE_KEY)
      if (saved) setParamsState(mergeParams(DEFAULT_PARAMS, JSON.parse(saved)))
    } catch (e) {}
  }, [])

  const setParams = (next: IdleMeltParams) => {
    try {
      localStorage.setItem(TUNE_STORAGE_KEY, JSON.stringify(next))
    } catch (e) {}
    setParamsState(next)
  }

  // The live values, for checking in the browser.
  useEffect(() => {
    if (canvasRef.current) canvasRef.current.dataset.uniforms = JSON.stringify(params)
  }, [params])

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
    // The pointer is down; the start radius still to come live; a press waiting on its capture.
    let pressed = false
    let emitPending = false
    let pressStarting = false

    // One capture at a time: a second request shares the one running.
    let inFlight: Promise<HTMLCanvasElement | null> | null = null
    let lastCapture: HTMLCanvasElement | null = null
    let lastCaptureAt = -Infinity
    const capture = (): Promise<HTMLCanvasElement | null> => {
      if (inFlight) return inFlight
      const t0 = performance.now()
      inFlight = captureDesktop(main)
        .then(result => {
          const now = performance.now()
          const stats = statsRef.current
          stats.captureMs = Math.round(now - t0)
          stats.captureTimes = [...stats.captureTimes.filter(t => now - t < 2000), now]
          canvas.dataset.captureMs = String(stats.captureMs)
          lastCapture = result
          lastCaptureAt = now
          return result
        })
        .catch(e => {
          console.error("Idle melt capture failed", e)
          return null
        })
        .finally(() => { inFlight = null })
      return inFlight
    }
    const captureInterval = () => 1000 / paramsRef.current.captureHz

    const sizeToMain = () => {
      const rect = main.getBoundingClientRect()
      gl.resize(rect.width, rect.height, window.devicePixelRatio || 1)
    }

    const schedule = (ms: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(onIdle, Math.max(0, ms))
    }
    const scheduleFromLastActivity = () => schedule(paramsRef.current.idleDelay - (performance.now() - lastActivity))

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

    const startIdle = async (at: { x: number; y: number }) => {
      const mine = ++token
      setState("capturing")
      const result = await capture()
      // Activity while capturing: discard, never show a capture from before the cursor moved.
      if (mine !== token || state !== "capturing") return
      if (!result) return toIdle()
      run(result, at, "idle")
    }

    const startPress = async () => {
      // Already moving: the press carries on from there.
      if (state === "running" || state === "dissolving") return run(null, center, "press")
      pressStarting = true
      // A capture fresher than the capture rate's interval is current enough to start at once.
      const result = performance.now() - lastCaptureAt < captureInterval() ? lastCapture : await capture()
      pressStarting = false
      if (!result) return
      // An idle capture in flight gives way.
      token++
      run(result, center, "press")
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (state !== "running" && state !== "dissolving") return
      const p = paramsRef.current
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
      const diagonal = Math.hypot(canvas.clientWidth, canvas.clientHeight)
      // A press holds its start radius; only the idle trigger widens.
      const radius = trigger === "press" ? p.startRadius : Math.min(p.startRadius + p.growth * activeTime, (diagonal * p.maxRadiusPct) / 100)
      canvas.dataset.radius = String(Math.round(radius))
      let stepped = false
      // Released, lives wait out the release delay before they tick.
      const decay = state === "dissolving" && now - releasedAt < p.releaseDelay ? 0 : stepMs / lifeSpan(p)
      while (carry >= stepMs) {
        carry -= stepMs
        const emit = emitPending
        emitPending = false
        gl.step(p, { mode, cursor: center, radius, wrap: true, emit, decay, holdTime, stepTime: stepMs / 1000, time: runTime, frame })
        if (mode === 0) holdTime += stepMs / 1000
        frame++
        stepped = true
      }
      if (stepped) gl.render(p)
      if (trigger === "press" && state === "running" && !pressed) release()
      if (state === "dissolving" && now - releasedAt > p.releaseDelay + lifeSpan(p) * RELEASE_TAIL) {
        toIdle()
        scheduleFromLastActivity()
        return
      }
      // A press keeps the dead pixels current at the capture rate.
      if (trigger === "press" && !inFlight && now - lastCaptureAt >= captureInterval()) {
        capture().then(result => {
          if (result && trigger === "press" && (state === "running" || state === "dissolving")) gl.setCapture(result)
        })
      }
    }

    const onActivity = (e: Event) => {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return
      if (e instanceof PointerEvent) {
        cursor = { x: e.clientX, y: e.clientY }
        // A held press follows the pointer.
        if (pressed) center = cursor
      }
      if (holdRef.current) return
      lastActivity = performance.now()
      if (state === "capturing") {
        token++
        setState("idle")
      } else if (state === "running" && trigger === "idle") {
        release()
      }
      if (state === "idle") schedule(paramsRef.current.idleDelay)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !pushesAt(e.target) || noHover.matches || reducedMotion.matches || artShowing()) return
      pressed = true
      center = { x: e.clientX, y: e.clientY }
      if (!pressStarting) startPress()
    }
    const onPointerUp = () => { pressed = false }

    controlsRef.current.trigger = () => {
      window.clearTimeout(timer)
      token++
      toIdle()
      if (!artShowing()) startIdle(cursor ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 })
    }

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
    schedule(paramsRef.current.idleDelay)

    return () => {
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
      controlsRef.current.trigger = () => {}
      gl.dispose()
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        data-idle-melt
        className="fixed inset-0 w-full h-full pointer-events-none z-[9998]"
      />
      <IdleMeltPanel
        ref={panelRef}
        params={params}
        onChange={setParams}
        hold={hold}
        onHoldChange={setHold}
        onTrigger={() => controlsRef.current.trigger()}
        statsRef={statsRef}
      />
    </>
  )
}

/** The idle melt while its setting is on; nothing until the saved setting is read. */
export default function IdleMelt() {
  const { idleEffect, ready } = useWindowsContext()
  return ready && idleEffect === "on" ? <IdleMeltOverlay /> : null
}

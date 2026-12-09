import { useEffect, useRef, useState } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { captureDesktop } from "@/lib/idleMelt/capture"
import { createIdleMeltEngine, Mode } from "@/lib/idleMelt/engine"
import { DEFAULT_PARAMS, IdleMeltParams, mergeParams } from "@/lib/idleMelt/params"
import IdleMeltPanel from "./IdleMeltPanel"

const TUNE_STORAGE_KEY = "ev3-p95-idle-melt-tune"
const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"] as const
// Steps a frame may catch up on after a slow frame.
const MAX_STEPS_PER_FRAME = 2
// A push ends this long past its last send-out, in pixel lives: the 8-bit decay is stochastic.
const PUSH_TAIL = 1.25

/**
 * idle: waiting out the delay; capturing: the idle capture running; running: the idle melt;
 * dissolving: its drop-out; pushing: a click or hold's push.
 */
type State = "idle" | "capturing" | "running" | "dissolving" | "pushing"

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
 * The idle pixel melt (SCOTT-1083 spike): after the idle delay with no activity, one capture of
 * the desktop, whose pixels move outward from the cursor over a widening radius, wrapping round
 * the edges; activity drops the moved pixels out in dithered clumps. A press on the desktop or a
 * window's chrome pushes the pixels around it out for a pixel's life, recapturing at the set
 * rate; holding keeps sending them out from the cursor. A fixed canvas over everything, outside
 * <main>, so the capture never sees it, nor the panel.
 */
const IdleMeltOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [params, setParamsState] = useState<IdleMeltParams>(DEFAULT_PARAMS)
  const paramsRef = useRef(params)
  paramsRef.current = params
  // While held, activity is ignored: the idle melt keeps running for tuning.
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
    let runTime = 0
    let frame = 0
    let dissolveStart = 0
    // Push: the pointer is down; a press still to send out; when pixels were last sent out.
    let pressed = false
    let emitPending = false
    let lastEmit = 0
    let pushStarting = false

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
      if (state !== "idle" || !cursor || noHover.matches || reducedMotion.matches || document.hidden) return
      start(cursor)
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

    const start = async (at: { x: number; y: number }) => {
      const mine = ++token
      setState("capturing")
      const result = await capture()
      // Activity while capturing: discard, never show a capture from before the cursor moved.
      if (mine !== token || state !== "capturing") return
      if (!result) return toIdle()
      sizeToMain()
      gl.setCapture(result)
      gl.reset()
      center = at
      runTime = 0
      frame = 0
      setState("running")
      startLoop()
    }

    const startPush = async () => {
      pushStarting = true
      // A capture fresher than the capture rate's interval is current enough to push at once.
      const result = performance.now() - lastCaptureAt < captureInterval() ? lastCapture : await capture()
      pushStarting = false
      if (!result) return
      // The idle melt, or its capture, gives way.
      token++
      sizeToMain()
      gl.setCapture(result)
      gl.reset()
      runTime = 0
      frame = 0
      setState("pushing")
      startLoop()
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const p = paramsRef.current
      // Hidden tabs get no frames; a long gap doesn't become a burst.
      const dt = Math.min(now - last, 100)
      last = now
      if (state === "running" || state === "pushing") {
        const pushing = state === "pushing"
        const mode: Mode = pushing ? 1 : 0
        runTime += dt / 1000
        const stepMs = 1000 / p.simFps
        carry = Math.min(carry + dt, stepMs * MAX_STEPS_PER_FRAME)
        const diagonal = Math.hypot(canvas.clientWidth, canvas.clientHeight)
        const radius = Math.min(p.startRadius + p.growth * runTime, (diagonal * p.maxRadiusPct) / 100)
        if (!pushing) canvas.dataset.radius = String(Math.round(radius))
        let stepped = false
        while (carry >= stepMs) {
          carry -= stepMs
          const emit = pushing && (pressed || emitPending)
          if (emit) {
            emitPending = false
            lastEmit = now
          }
          gl.step(p, {
            mode,
            cursor: center,
            radius,
            wrap: !pushing,
            emit,
            decay: stepMs / p.pushLife,
            speed: pushing ? p.pushSpeed : p.speed,
            time: runTime,
            frame,
          })
          frame++
          stepped = true
        }
        if (stepped) gl.render(p, mode, 0)
        if (pushing) {
          if (!pressed && !emitPending && now - lastEmit > p.pushLife * PUSH_TAIL) {
            toIdle()
            scheduleFromLastActivity()
            return
          }
          // Keep the dead pixels current at the capture rate.
          if (now - lastCaptureAt >= captureInterval() && !inFlight) {
            capture().then(result => { if (result && state === "pushing") gl.setCapture(result) })
          }
        }
      } else if (state === "dissolving") {
        const level = (now - dissolveStart) / p.dissolveMs
        if (level >= 1) {
          toIdle()
          scheduleFromLastActivity()
          return
        }
        gl.render(p, 0, level)
      }
    }

    const onActivity = (e: Event) => {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return
      if (e instanceof PointerEvent) {
        cursor = { x: e.clientX, y: e.clientY }
        // A held push follows the cursor.
        if (pressed) center = cursor
      }
      if (holdRef.current) return
      lastActivity = performance.now()
      if (state === "capturing") {
        token++
        setState("idle")
      } else if (state === "running") {
        dissolveStart = performance.now()
        setState("dissolving")
      }
      if (state === "idle") schedule(paramsRef.current.idleDelay)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !pushesAt(e.target) || noHover.matches || reducedMotion.matches) return
      pressed = true
      emitPending = true
      center = { x: e.clientX, y: e.clientY }
      if (state !== "pushing" && !pushStarting) startPush()
    }
    const onPointerUp = () => { pressed = false }

    controlsRef.current.trigger = () => {
      window.clearTimeout(timer)
      token++
      toIdle()
      start(cursor ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 })
    }

    const onVisibility = () => {
      last = performance.now()
      if (!document.hidden && state === "idle") scheduleFromLastActivity()
    }
    // A resize leaves the capture out of place: drop it.
    const onResize = () => {
      if (state === "running" || state === "dissolving" || state === "pushing") {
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

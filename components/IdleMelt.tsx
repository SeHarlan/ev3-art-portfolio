import { useEffect, useRef, useState } from "react"
import { useWindowsContext } from "@/context/WindowsProvider"
import { captureDesktop } from "@/lib/idleMelt/capture"
import { createIdleMeltEngine } from "@/lib/idleMelt/engine"
import { DEFAULT_PARAMS, IdleMeltParams, mergeParams } from "@/lib/idleMelt/params"
import IdleMeltPanel from "./IdleMeltPanel"

const TUNE_STORAGE_KEY = "ev3-p95-idle-melt-tune"
const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"] as const
// Steps a frame may catch up on after a slow frame.
const MAX_STEPS_PER_FRAME = 2

/** idle: waiting out the delay; capturing: snapdom running; running: pixels moving; dissolving: dropping out. */
type State = "idle" | "capturing" | "running" | "dissolving"

/** What the panel can do to the running effect. */
export interface IdleMeltControls {
  trigger: () => void;
}

/**
 * The idle pixel melt (SCOTT-1083 spike): after the idle delay with no activity, one capture of
 * the desktop, whose pixels move outward from the cursor over a widening radius; activity drops
 * the moved pixels out in dithered clumps. A fixed canvas over everything, outside <main>, so
 * the capture never sees it, nor the panel.
 */
const IdleMeltOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [params, setParamsState] = useState<IdleMeltParams>(DEFAULT_PARAMS)
  const paramsRef = useRef(params)
  paramsRef.current = params
  // While held, activity is ignored: the effect keeps running for tuning.
  const [hold, setHold] = useState(false)
  const holdRef = useRef(hold)
  holdRef.current = hold
  const controlsRef = useRef<IdleMeltControls>({ trigger: () => {} })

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
    // The cursor the running effect centers on, fixed at its start.
    let center = { x: 0, y: 0 }
    let lastActivity = performance.now()
    // A new token on activity: a capture that finishes under an old one is thrown away.
    let token = 0
    let timer = 0
    let raf = 0
    let last = 0
    let carry = 0
    let runTime = 0
    let frame = 0
    let dissolveStart = 0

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

    const toIdle = () => {
      stopLoop()
      gl.clear()
      setState("idle")
    }

    const start = async (at: { x: number; y: number }) => {
      const mine = ++token
      setState("capturing")
      const t0 = performance.now()
      let capture: HTMLCanvasElement
      try {
        capture = await captureDesktop(main)
      } catch (e) {
        console.error("Idle melt capture failed", e)
        if (mine === token) toIdle()
        return
      }
      // Activity while capturing: discard, never show a capture from before the cursor moved.
      if (mine !== token) return
      canvas.dataset.captureMs = String(Math.round(performance.now() - t0))
      const rect = main.getBoundingClientRect()
      gl.resize(rect.width, rect.height, window.devicePixelRatio || 1)
      gl.load(capture)
      center = at
      runTime = 0
      frame = 0
      carry = 0
      last = performance.now()
      setState("running")
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const p = paramsRef.current
      // Hidden tabs get no frames; a long gap doesn't become a burst.
      const dt = Math.min(now - last, 100)
      last = now
      if (state === "running") {
        runTime += dt / 1000
        const stepMs = 1000 / p.simFps
        carry = Math.min(carry + dt, stepMs * MAX_STEPS_PER_FRAME)
        const diagonal = Math.hypot(canvas.clientWidth, canvas.clientHeight)
        const radius = Math.min(p.startRadius + p.growth * runTime, (diagonal * p.maxRadiusPct) / 100)
        canvas.dataset.radius = String(Math.round(radius))
        let stepped = false
        while (carry >= stepMs) {
          carry -= stepMs
          gl.step(p, { cursor: center, radius, time: runTime, frame })
          frame++
          stepped = true
        }
        if (stepped) gl.render(p, 0)
      } else if (state === "dissolving") {
        const level = (now - dissolveStart) / p.dissolveMs
        if (level >= 1) {
          toIdle()
          scheduleFromLastActivity()
          return
        }
        gl.render(p, level)
      }
    }

    const onActivity = (e: Event) => {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return
      if (holdRef.current) return
      if (e instanceof PointerEvent) cursor = { x: e.clientX, y: e.clientY }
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
      if (state === "running" || state === "dissolving") {
        toIdle()
        scheduleFromLastActivity()
      }
    }

    for (const type of ACTIVITY_EVENTS) window.addEventListener(type, onActivity, { passive: true, capture: true })
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("resize", onResize)
    schedule(paramsRef.current.idleDelay)

    return () => {
      token++
      stopLoop()
      window.clearTimeout(timer)
      for (const type of ACTIVITY_EVENTS) window.removeEventListener(type, onActivity, { capture: true })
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
      />
    </>
  )
}

/** The idle melt while its setting is on; nothing until the saved setting is read. */
export default function IdleMelt() {
  const { idleEffect, ready } = useWindowsContext()
  return ready && idleEffect === "on" ? <IdleMeltOverlay /> : null
}

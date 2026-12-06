import { WINDOWS, useWindowsContext } from "@/context/WindowsProvider"
import { Theme, useThemeContext } from "@/context/ThemeProvider"
import Window, { BARE_FRAME, MediaAspect } from "../Window"
import { FC, useEffect, useRef, useState } from "react"
import { SK3TCH_SITE } from "@/data/windows"
import { workByWindowKey } from "@/data/works"

// Sk3tch's app bundle, vendored as a static file (public/sk3tch/app.js) and
// loaded at runtime, so webpack never re-bundles it. Only what this window uses.
const APP_URL = "/sk3tch/app.js"

interface Sk3tchEngine {
  start(): void;
  stop(): void;
  destroy(): void;
}

interface PaintUiHandle {
  destroy(): void;
  setTheme(theme: Theme): void;
  setKeysEnabled(enabled: boolean): void;
}

/** Sk3tch's canvas shapes (Edit's Resolution group). */
type Shape = "fullScaled" | "fullNative" | "4:3" | "3:4" | "16:9" | "9:16"

interface Sk3tchApp {
  createEngine(config: { canvas: HTMLCanvasElement }): Sk3tchEngine;
  mountPaintUi(engine: Sk3tchEngine, container: HTMLElement, opts: {
    frame: "host";
    newSeed: boolean;
    theme: Theme;
    onTitle(title: string): void;
    about: { text: string; url: string };
    shape: Shape;
    onShapeChange(shape: Shape): void;
    shapeRoot(): { width: number; height: number };
  }): PaintUiHandle;
}

const SK3TCH = workByWindowKey(WINDOWS.SK3TCH)!

// A Full Screen shape maximizes the window; a fixed one sizes it to its ratio.
const FIXED_RATIOS: Partial<Record<Shape, number>> = { "4:3": 4 / 3, "3:4": 3 / 4, "16:9": 16 / 9, "9:16": 9 / 16 }
const isFull = (shape: Shape) => shape === "fullScaled" || shape === "fullNative"

// Each browser remembers the last shape picked; nothing stored, or an unknown value, is Full Screen (Native).
const SHAPE_KEY = "sk3tch-canvas-shape"
function storedShape(): Shape {
  try {
    const v = localStorage.getItem(SHAPE_KEY) as Shape | null
    if (v && (isFull(v) || FIXED_RATIOS[v])) return v
  } catch {}
  return "fullNative"
}
function storeShape(shape: Shape) {
  try {
    localStorage.setItem(SHAPE_KEY, shape)
  } catch {}
}

// Sk3tch's canvas, contain-fit in its workspace: Sk3tch adds its toolbox, scrollbars, menu, color
// box and status bar (78 x 106) around it. Below its art minimum (350 down, 372 across, the
// binding one held at the ratio) plus that, Sk3tch switches to its compact layout, 10px taller
// (sk3tch's fit.ts host rule); at 4:3 that's 545 x 456.
function sk3tchAspect(ratio: number): MediaAspect {
  const artH = Math.max(350, 372 / ratio)
  return {
    ratio,
    around: { w: 78, h: 106 },
    compact: { below: { w: Math.ceil(artH * ratio + 78), h: Math.ceil(artH + 106) }, around: { w: 78, h: 116 } },
  }
}

// The content box of the maximized window: the desktop less the bare frame.
function maximizedBox(fallback: HTMLElement): { width: number; height: number } {
  const desktop = document.getElementById("window-container")
  if (!desktop) return { width: fallback.clientWidth, height: fallback.clientHeight }
  return { width: desktop.offsetWidth - BARE_FRAME.w, height: desktop.offsetHeight - BARE_FRAME.h }
}

const Sk3tchWindow: FC = () => {
  const { activeWindow, minimizedState } = useWindowsContext()
  const [minimizedMap] = minimizedState
  const { theme } = useThemeContext()

  const isMin = Boolean(minimizedMap[WINDOWS.SK3TCH])
  // A minimized window stays last in the order, so it'd still count as active.
  const keysEnabled = activeWindow === WINDOWS.SK3TCH && !isMin

  const [title, setTitle] = useState(WINDOWS.SK3TCH)
  const [error, setError] = useState<string | null>(null)
  // The mounted engine and shell; the effects below keep them in step.
  const [app, setApp] = useState<{ engine: Sk3tchEngine, ui: PaintUiHandle } | null>(null)

  // The canvas shape drives the window: Full Screen maximizes it; a fixed shape restores it at
  // its ratio. Full Screen keeps the last fixed ratio, the size the window restores to.
  const [shape, setShape] = useState(storedShape)
  const [ratio, setRatio] = useState(() => FIXED_RATIOS[shape] ?? 4 / 3)
  const onShapeChange = (picked: Shape) => {
    storeShape(picked)
    setShape(picked)
    const fixed = FIXED_RATIOS[picked]
    if (fixed) setRatio(fixed)
  }

  const boxRef = useRef<HTMLDivElement | null>(null)

  // Boot order from the bundle: createEngine (not started), mountPaintUi, then
  // the isMin effect starts it.
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    let cancelled = false
    let engine: Sk3tchEngine | null = null
    let ui: PaintUiHandle | null = null
    let canvas: HTMLCanvasElement | null = null

    import(/* webpackIgnore: true */ APP_URL)
      .then((sk3tch: Sk3tchApp) => {
        if (cancelled) return
        canvas = document.createElement("canvas")
        try {
          engine = sk3tch.createEngine({ canvas })
        } catch (err) {
          console.error("Sk3tch: engine creation failed", err)
          setError("Sk3tch needs WebGL2, which this browser doesn't have.")
          return
        }
        ui = sk3tch.mountPaintUi(engine, box, {
          frame: "host",
          newSeed: true,
          theme,
          onTitle: setTitle,
          about: { text: SK3TCH.description, url: SK3TCH_SITE },
          // The window is already maximized for a Full Screen shape (a layout effect, before this
          // async mount), but shapeRoot sizes it for the maximized box either way.
          shape,
          onShapeChange,
          shapeRoot: () => maximizedBox(box),
        })
        setApp({ engine, ui })
      })
      .catch(err => {
        if (cancelled) return
        console.error("Sk3tch: failed to load", err)
        setError("Sk3tch didn't load. Reopen the window to try again.")
      })

    return () => {
      cancelled = true
      ui?.destroy()
      engine?.destroy()
      canvas?.remove()
    }
  }, [])

  useEffect(() => {
    app?.ui.setTheme(theme)
  }, [app, theme])

  useEffect(() => {
    app?.ui.setKeysEnabled(keysEnabled)
  }, [app, keysEnabled])

  useEffect(() => {
    if (isMin) app?.engine.stop()
    else app?.engine.start()
  }, [app, isMin])

  const initPos = {
    x: 220,
    y: 40
  }

  return (
    <Window windowKey={WINDOWS.SK3TCH} title={title} bare aspect={sk3tchAspect(ratio)} maximized={isFull(shape)} initPosition={initPos} aboutInDetails>
      <div ref={boxRef} data-sk3tch-host className="absolute inset-0">
        {error ? <p className="p95-chrome text-windowsText p-3">{error}</p> : null}
      </div>
    </Window>
  )
}

export default Sk3tchWindow

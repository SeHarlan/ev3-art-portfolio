import { useWindowsContext } from "@/context/WindowsProvider";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import useWindowSize from "./useWindowSize";

export interface Position {
  x: number;
  y: number
} 

const defaultPosition: Position = {
  x: 0,
  y: 0
}

export interface Size {
  w: number;
  h: number;
}
const defaultSize: Size = {
  w: 500,
  h: 300
}

/** Sizes a window to its media's aspect ratio instead of a fixed size. */
export interface Aspect {
  /** The media's width / height. */
  ratio: number;
  /** Px the window adds around the media: w across, h down. */
  chrome: Size;
  /** A piece that switches layout below a window size, with other chrome there (Sk3tch). */
  compact?: { below: Size; chrome: Size };
}

/** The largest window at the aspect's ratio that fits the desktop, and the opening position
 *  moved up or left only as far as it takes to keep that window on the desktop. */
export function fitAspect(aspect: Aspect, desktop: Size, position: Position): { size: Size; position: Position } {
  const { ratio } = aspect
  // Whole px on the short side, the long side rounded to it, so the media's bars stay under 1px.
  const fit = (chrome: Size): Size => {
    const maxW = desktop.w - chrome.w
    const maxH = desktop.h - chrome.h
    let cw, ch
    if (ratio >= 1) {
      ch = Math.floor(Math.min(maxH, maxW / ratio))
      cw = Math.round(ch * ratio)
    } else {
      cw = Math.floor(Math.min(maxW, maxH * ratio))
      ch = Math.round(cw / ratio)
    }
    return { w: cw + chrome.w, h: ch + chrome.h }
  }
  let size = fit(aspect.chrome)
  const { compact } = aspect
  if (compact && (size.w < compact.below.w || size.h < compact.below.h)) size = fit(compact.chrome)
  return {
    size,
    position: {
      x: Math.max(0, Math.min(position.x, desktop.w - size.w)),
      y: Math.max(0, Math.min(position.y, desktop.h - size.h)),
    },
  }
}

/** The side or corner a window is resized from, by compass point. */
export type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw"
export const EDGE_CURSOR: Record<Edge, string> = {
  n: "ns-resize", s: "ns-resize", e: "ew-resize", w: "ew-resize",
  nw: "nwse-resize", se: "nwse-resize", ne: "nesw-resize", sw: "nesw-resize",
}
const MIN_SIZE: Size = { w: 200, h: 200 }

/** A window's position and size after one of its edges is dragged by `delta` from where the drag
 *  started. Only the dragged side(s) move, and they stop at the minimum size and at the desktop's edge. */
export function resizeFromEdge(edge: Edge, start: { position: Position; size: Size }, delta: Position, desktop: Size): { position: Position; size: Size } {
  let left = start.position.x
  let top = start.position.y
  let right = left + start.size.w
  let bottom = top + start.size.h
  if (edge.includes("e")) right = Math.min(Math.max(right + delta.x, left + MIN_SIZE.w), desktop.w)
  if (edge.includes("w")) left = Math.max(Math.min(left + delta.x, right - MIN_SIZE.w), 0)
  if (edge.includes("s")) bottom = Math.min(Math.max(bottom + delta.y, top + MIN_SIZE.h), desktop.h)
  if (edge.includes("n")) top = Math.max(Math.min(top + delta.y, bottom - MIN_SIZE.h), 0)
  return { position: { x: left, y: top }, size: { w: right - left, h: bottom - top } }
}

// useLayoutEffect warns on the server (the tests' static render); the fit only matters in the browser.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/** `maximized`, when given, maximizes or restores the window each time a new one is passed (each
 *  pick of Sk3tch's canvas shape, even one that keeps `on`); the title bar's button still toggles
 *  it in between. Phones stay maximized. */
export default function useDragResize(initPosition = defaultPosition, initSize = defaultSize, windowKey: string, aspect?: Aspect, maximized?: { on: boolean }) {
  const [position, setPosition] = useState<Position>(initPosition);
  const [size, setSize] = useState(initSize)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)

  const { minimizedState } = useWindowsContext()
  const [minimizedMap] = minimizedState
  const isMin = minimizedMap[windowKey]

  const { width, height, isMdScreen } = useWindowSize()
  const wSizeReady = Boolean(width && height)
  
  const containerRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<HTMLDivElement | null>(null)
  // The size grip: a second move handle, like the title bar.
  const gripRef = useRef<HTMLDivElement | null>(null)
  const initPositionRef = useRef<Position>(initPosition);
  const mousedownPosition = useRef<Position>(initPosition)
  const resizeStart = useRef<{ edge: Edge; position: Position; size: Size } | null>(null)
  const isMax = useRef(false)
  // Handlers read the ref; this re-renders the window when it flips, also when the position
  // doesn't change with it (a window already at the desktop's origin).
  const [, setMaxRendered] = useState(false)

  useEffect(() => {
    if (isMdScreen) setMax()
  }, [wSizeReady])
  

  useEffect(() => {
    if (!aspect) setSize(checkResizeBounds(size))
  }, [])

  // Fit to the aspect before the first paint, then again whenever its ratio changes (R3MIX, on being human).
  // While maximized, fit the size and position the window restores to, and leave it maximized.
  useBrowserLayoutEffect(() => {
    const screen = document.getElementById("window-container")
    if (!aspect || !screen) return
    const fitted = fitAspect(aspect, { w: screen.offsetWidth, h: screen.offsetHeight }, initPositionRef.current)
    initPositionRef.current = fitted.position
    if (!isMax.current) setPosition(fitted.position)
    setSize(fitted.size)
  }, [aspect?.ratio])

  // After the fit above, so a restore lands on the size and position fitted to the new ratio.
  useBrowserLayoutEffect(() => {
    if (!maximized) return
    if (maximized.on) setMax()
    else if (isMax.current && !isMdScreen) setRegular()
  }, [maximized])

  //---------------DRAG LOGIC---------------

  const checkDragBounds = (position: Position) => {
    const screen = document.getElementById("window-container")
    if (!containerRef?.current || !screen) return position
   
    if (position.x < 0) position.x = 0;
    if (position.y < 0) position.y = 0;
    if (position.x + containerRef.current.offsetWidth > screen.offsetWidth) position.x = screen.offsetWidth - containerRef.current.offsetWidth;
    if (position.y + containerRef.current.offsetHeight > screen.offsetHeight) position.y = screen.offsetHeight- containerRef.current.offsetHeight
    return position
  }

  const getDragXY = (e: MouseEvent) => {
    const dx = (e.clientX - mousedownPosition.current.x)
    const dy = (e.clientY - mousedownPosition.current.y)
    let x = initPositionRef.current.x + dx
    let y = initPositionRef.current.y + dy
    return checkDragBounds({ x, y })
  }

  const onDragMouseDown = (e: MouseEvent) => {
    if(isMax.current) return
    setIsDragging(true)
    const pos = {
      x: e.clientX,
      y: e.clientY
    }
    mousedownPosition.current = pos
    window.addEventListener('mousemove', onDragMouseMove);
    window.addEventListener('mouseup', onDragMouseUp);
  }

  const onDragMouseMove = (e: MouseEvent) => {
    const pos = getDragXY(e)
    setPosition(pos)
  }

  const onDragMouseUp = (e: MouseEvent) => {
    window.removeEventListener('mousemove', onDragMouseMove);
    window.removeEventListener('mouseup', onDragMouseUp);
    setIsDragging(false)
    const pos = getDragXY(e)
    initPositionRef.current = pos
  }

  useEffect(() => {
    const handles = [dragRef.current, gripRef.current]
    handles.forEach(handle => handle?.addEventListener("mousedown", onDragMouseDown))
    return () => handles.forEach(handle => handle?.removeEventListener("mousedown", onDragMouseDown))
  }, [dragRef, gripRef])



  //---------------RESIZE LOGIC---------------

  const checkResizeBounds = (input: Size) => {
    const screen = document.getElementById("window-container")
    if (!containerRef?.current || !screen) return input
    const size = { ...input }

    if (size.w < MIN_SIZE.w) size.w = MIN_SIZE.w;
    if (size.h < MIN_SIZE.h) size.h = MIN_SIZE.h;
    if (size.w + initPositionRef.current.x > screen.offsetWidth) size.w = screen.offsetWidth - initPositionRef.current.x
    if (size.h + initPositionRef.current.y > screen.offsetHeight) size.h = screen.offsetHeight - initPositionRef.current.y
    return size
  }

  /** Starts a resize from one of the window's edges or corners (a zone's mousedown). */
  const onResizeMouseDown = (edge: Edge, e: { clientX: number; clientY: number; preventDefault: () => void }) => {
    if (isMax.current || !containerRef.current) return
    // No text selection while the pointer crosses the page.
    e.preventDefault()
    resizeStart.current = {
      edge,
      position: initPositionRef.current,
      size: { w: containerRef.current.offsetWidth, h: containerRef.current.offsetHeight },
    }
    mousedownPosition.current = { x: e.clientX, y: e.clientY }
    setIsResizing(true)
    // The whole page keeps the edge's cursor until mouseup (see globals.css).
    document.body.style.setProperty("--ev3-resize-cursor", EDGE_CURSOR[edge])
    document.body.classList.add("ev3-resizing")
    window.addEventListener('mousemove', onResizeMouseMove);
    window.addEventListener('mouseup', onResizeMouseUp);
  }

  const onResizeMouseMove = (e: MouseEvent) => {
    const screen = document.getElementById("window-container")
    const start = resizeStart.current
    if (!start || !screen) return
    const delta = { x: e.clientX - mousedownPosition.current.x, y: e.clientY - mousedownPosition.current.y }
    const next = resizeFromEdge(start.edge, start, delta, { w: screen.offsetWidth, h: screen.offsetHeight })
    // Dragging, restoring and the size bounds all read the position from here.
    initPositionRef.current = next.position
    setPosition(next.position)
    setSize(next.size)
  }

  const onResizeMouseUp = () => {
    window.removeEventListener('mousemove', onResizeMouseMove);
    window.removeEventListener('mouseup', onResizeMouseUp);
    document.body.classList.remove("ev3-resizing")
    resizeStart.current = null
    setIsResizing(false)
  }

  // Stable, so the default menu (which takes it) skips drag and resize frames. Reads only refs and setters.
  const handleMaximize = useCallback(() => {
    if (isMax.current) setRegular();
    else setMax()
  }, [])
  const setMax = () => {
    isMax.current = true
    setMaxRendered(true)
    setPosition({
      x: 0,
      y: 0
    })
  }
  const setRegular = () => {
    isMax.current = false
    setMaxRendered(false)
    setPosition({
      x: initPositionRef.current.x,
      y: initPositionRef.current.y
    })
  }

  const currentSize = isMax.current && !isMin
    ? {
      w: "100%",
      h: "100%"
    }
    : size
  
  return { dragRef, position, isDragging, isResizing, gripRef, onResizeMouseDown, containerRef, size: currentSize, handleMaximize, isMax: isMax.current}
}
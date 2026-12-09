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
  const resizeRef = useRef<HTMLDivElement | null>(null)
  const initPositionRef = useRef<Position>(initPosition);
  const mousedownPosition = useRef<Position>(initPosition)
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
    dragRef.current?.addEventListener("mousedown", onDragMouseDown)
    return () => dragRef.current?.removeEventListener("mousedown", onDragMouseDown)
  }, [dragRef])



  //---------------RESIZE LOGIC---------------

  const checkResizeBounds = (input: Size) => {
    const screen = document.getElementById("window-container")
    if (!containerRef?.current || !screen) return input
    const size = { ...input }

    const minW = 200
    const minH = 200
    if (size.w < minW) size.w = minW;
    if (size.h < minH) size.h = minH;
    if (size.w + initPositionRef.current.x > screen.offsetWidth) size.w = screen.offsetWidth - initPositionRef.current.x
    if (size.h + initPositionRef.current.y > screen.offsetHeight) size.h = screen.offsetHeight - initPositionRef.current.y
    return size
  }

  const getResizeDimensions = (e: MouseEvent) => {
    const w = e.clientX - initPositionRef.current.x + 10;
    const h = e.clientY - initPositionRef.current.y + 10;
    return checkResizeBounds({w,h})
  }
  const onResizeMouseDown = () => {
    if (isMax.current) return
    setIsResizing(true)
    window.addEventListener('mousemove', onResizeMouseMove);
    window.addEventListener('mouseup', onResizeMouseUp);
  }

  const onResizeMouseMove = (e: MouseEvent) => {
    const size = getResizeDimensions(e)
    setSize(size)
  }

  const onResizeMouseUp = () => {
    window.removeEventListener('mousemove', onResizeMouseMove);
    window.removeEventListener('mouseup', onResizeMouseUp);
    setIsResizing(false)
  }

  useEffect(() => {
    resizeRef.current?.addEventListener("mousedown", onResizeMouseDown)
    return () => resizeRef.current?.removeEventListener("mousedown", onResizeMouseDown)
  }, [resizeRef])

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
  
  return { dragRef, position, isDragging, isResizing, resizeRef, containerRef, size: currentSize, handleMaximize, isMax: isMax.current}
}
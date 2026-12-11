import useDragResize, { Aspect, EDGE_CURSOR, Edge, Position, Size } from "../hooks/useDragResize";
import clsx from "clsx";
import Image from "next/image";
import { CSSProperties, FC, MouseEventHandler, ReactNode, SyntheticEvent, useEffect, useRef, useState } from "react";
import { WINDOWS, useWindowsContext } from "../context/WindowsProvider";
import { iconFor, iconKindClass } from "../data/groups";
import { workByWindowKey } from "../data/works";
import { aboutId, detailsId, titleId } from "./AboutPanel";
import DitheredIcon from "./DitheredIcon";
import Button from "./Button";
import WorkDetails from "./WorkDetails";
import DefaultMenu from "./DefaultMenu";
import PixelGlyph from "./PixelGlyph";

import useWindowSize from "@/hooks/useWindowSize";

export interface WindowMenuItem {
  label: string;
  function: () => void;
  component?: ReactNode;
}
/** Sizes a window to its media, in place of initSize. */
export interface MediaAspect {
  /** The media's width / height. */
  ratio: number;
  /** Px the piece itself keeps around its media inside the content box (on being human's action bar). */
  around?: Size;
  /** A piece that switches layout below a content box size, keeping other px around its media there (Sk3tch). */
  compact?: { below: Size; around: Size };
}

// Px a window adds around its content box: a bare window its border and title bar; any other
// also its menu row, inset bevel and status row.
const BARE_FRAME: Size = { w: 8, h: 30 }
const INSET_FRAME: Size = { w: 12, h: 76 }
const plus = (a: Size, b?: Size): Size => (b ? { w: a.w + b.w, h: a.h + b.h } : a)

// The invisible strips a window resizes from. All of them lie on the window's border
// (.classic-border's padding), the one part nothing else covers, so they take no clicks from
// the title bar's buttons, the grip or a bare window's content. A corner is the two ends of
// the border that meet there.
const BORDER = "var(--p95-window-border)"
const CORNER = 16
const zone = (edge: Edge, style: CSSProperties) => ({ edge, style: { ...style, cursor: EDGE_CURSOR[edge] } })
const corner = (edge: Edge, v: "top" | "bottom", h: "left" | "right") => [
  zone(edge, { [v]: 0, [h]: 0, width: CORNER, height: BORDER }),
  zone(edge, { [v]: 0, [h]: 0, width: BORDER, height: CORNER }),
]
const RESIZE_ZONES = [
  zone("n", { top: 0, left: CORNER, right: CORNER, height: BORDER }),
  zone("s", { bottom: 0, left: CORNER, right: CORNER, height: BORDER }),
  zone("w", { left: 0, top: CORNER, bottom: CORNER, width: BORDER }),
  zone("e", { right: 0, top: CORNER, bottom: CORNER, width: BORDER }),
  ...corner("nw", "top", "left"),
  ...corner("ne", "top", "right"),
  ...corner("sw", "bottom", "left"),
  ...corner("se", "bottom", "right"),
]

/** A maximized bare window's content box: the desktop less the frame. */
export function maximizedBareContent(): Size {
  const desktop = document.getElementById("window-container")
  return { w: (desktop?.offsetWidth ?? 0) - BARE_FRAME.w, h: (desktop?.offsetHeight ?? 0) - BARE_FRAME.h }
}

interface WindowProps {
  children: ReactNode;
  initPosition?: Position;
  initSize?: Size
  /** Size to the media's aspect ratio, as large as fits the desktop, in place of initSize. */
  aspect?: MediaAspect;
  windowKey: string;
  /** Shown in the title bar instead of windowKey. */
  title?: string;
  /** Title bar only: no menu row, inset or status row. The content box fills
   *  the rest of the window, with the grip overlaid at its bottom-right. */
  bare?: boolean;
  inset?: boolean;
  menu?: WindowMenuItem[];
  wrapperClassName?: string;
  /** A work window with no About panel of its own (Sk3tch): its catalog About goes in its hidden details. */
  aboutInDetails?: boolean;
  /** Maximizes or restores the window each time a new one is passed (each pick of Sk3tch's canvas shape). */
  maximized?: { on: boolean };
}
const Window: FC<WindowProps> = ({ children, initPosition, windowKey, title, bare = false, initSize, aspect, inset = true, menu, wrapperClassName = "bg-windowsGray", aboutInDetails = false, maximized }) => {
  // A work window describes itself by its About and its hidden details (SCOTT-997).
  const work = workByWindowKey(windowKey)
  const frame = bare ? BARE_FRAME : INSET_FRAME
  const fit: Aspect | undefined = aspect && {
    ratio: aspect.ratio,
    chrome: plus(frame, aspect.around),
    compact: aspect.compact && { below: plus(frame, aspect.compact.below), chrome: plus(frame, aspect.compact.around) },
  }
  const { dragRef, position, isDragging, isResizing, gripRef, onResizeMouseDown, containerRef, size, handleMaximize, isMax } = useDragResize(initPosition, initSize, windowKey, fit, maximized)
  const {orderState, minimizedState, openState, activeWindow, serverWindow} = useWindowsContext()
  const [orderList, setOrderList] = orderState
  const [minimizedMap, setMinimizedMap] = minimizedState
  const [openMap, setOpenMap] = openState

  const { width, isMdScreen } = useWindowSize()

  // A window open in a work page's server HTML would paint at its initial size and place until it's
  // fitted to the desktop (and maximized on a small screen), so it stays invisible till then, as Icons does.
  const [fitting, setFitting] = useState(serverWindow === windowKey)
  useEffect(() => {
    if (fitting && width && (!isMdScreen || isMax)) setFitting(false)
  }, [fitting, width, isMdScreen, isMax])

  // A menu item's dropdown (Seed) sits inside its button, which HTML can't parse from server markup
  // (a button in a button), so a server-opened window adds them once hydrated; they start closed.
  const menuComponents = serverWindow !== windowKey
  
  const [isHidden, setIsHidden] = useState(false)

  const menuRef = useRef<HTMLDivElement | null>(null)

  const invertIcon = [WINDOWS.MAURER].includes(windowKey)
  // The title bar's text, which also names the window's controls ("Close DUET").
  const name = title ?? windowKey
  const icon = iconFor(windowKey)

  
  const offsetHeight = menuRef.current && dragRef.current && gripRef.current
  ? menuRef.current.offsetHeight + dragRef.current.offsetHeight + gripRef.current.offsetHeight
  : 78 // estimate
  
  const isMin = minimizedMap[windowKey]
  const orderIndex = orderList.findIndex(item => item === windowKey);
  const isActive = activeWindow === windowKey

  const changeOrder = (e: SyntheticEvent) => {
    // Closing a window doesn't bring it to the front first (the live wallpaper would flash its icon).
    if ((e.target as Element).closest?.("[data-window-close]")) return
    // Already on top: no new state, so focus moving inside the window re-renders nothing.
    if (orderIndex === orderList.length - 1) return
    const newOrder = [...orderList]
    newOrder.splice(orderIndex, 1)
    newOrder.push(windowKey)
    setOrderList(newOrder)
  }

  const handleMinimize: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setMinimizedMap(prev => ({
      ...prev,
      [windowKey]: true
    }))
  }

  const handleClose: MouseEventHandler<HTMLButtonElement> = (e) => { 
    e.stopPropagation()
    e.preventDefault()
    setOpenMap(prev => ({
      ...prev,
      [windowKey]: false
    }))
  }
  useEffect(() => {
    let id: NodeJS.Timeout
    if (isMin) id = setTimeout(() => setIsHidden(true), 400) //needs to be longer that the transition duration so it's only hidden after animating
    else setIsHidden(false)

    return () => clearTimeout(id)
  }, [isMin])

  // A window that stops being active lets go of focus, so its keys stop too.
  useEffect(() => {
    const focused = document.activeElement
    if (!isActive && focused instanceof HTMLElement && containerRef.current?.contains(focused)) focused.blur()
  }, [isActive])

  const grip = (
    <div
      // In the status row: pt-[3px] keeps the 3px gap above the panes (the row is the grip's height),
      // and -ml-[3px] leaves 1px between the last pane and the grip.
      className={bare ? "absolute right-px bottom-px flex select-none" : "flex flex-none -ml-[3px] mr-px mb-px pt-[3px] select-none"}
      ref={gripRef}
    >
      <PixelGlyph name="grip" className="cursor-grab active:cursor-grabbing" />
    </div>
  )

  return (
    <div
      hidden={isHidden}
      ref={containerRef}
      // Not modal: the desktop and other windows stay usable around it.
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId(windowKey)}
      aria-describedby={work ? `${aboutId(windowKey)} ${detailsId(windowKey)}` : undefined}
      style={{
        width: size.w,
        height: size.h,
        top: position.y,
        left: position.x,
        zIndex: orderIndex + 5
      }}
      // Capture: content that cancels its pointerdown (Sk3tch's menus, dialogs, scrollbars) still activates the window.
      onPointerDownCapture={changeOrder}
      // Win95 activates a window when focus moves into it, e.g. by Tab, so only the active window takes keys.
      onFocusCapture={changeOrder}
      // A minimized window only fades out (`flex` outranks `hidden`): inert keeps all of its content,
      // pointer-events-auto included, from the pointer and from Tab. React 18 doesn't type `inert`.
      {...{ inert: isMin ? "" : undefined }}
      className={clsx(
        "absolute flex flex-col",
        "bg-windowsGray classic-border",
        fitting && "invisible",
        // A minimized window only fades out (`flex` outranks `hidden`), so it must not take clicks.
        isMin ? "animate-exit pointer-events-none" : "animate-enter"
      )}
    >
      <div
        className={clsx(
          "p95-chrome h-[22px] pl-1 pr-0.5 gap-[5px] cursor-grab active:cursor-grabbing flex justify-between items-center flex-none",
          isActive ? "bg-windowsHeader text-windowsTitleText" : "ev3-title-inactive bg-windowsDarkGray text-windowsHilight"
        )}
        ref={dragRef}
      >
        <div className="flex items-center gap-[5px] min-w-0">
          <DitheredIcon src={icon} box={16} className="w-4 h-4 flex-none">
            <Image src={icon} width={16} height={16} alt="" className={clsx("w-4 h-4 object-contain flex-none", iconKindClass(icon), invertIcon && "ev3-icon-invert")} />
          </DitheredIcon>
          <p id={titleId(windowKey)} className="translate-y-px whitespace-nowrap min-w-0 overflow-x-clip">{name}</p>
        </div>
        <div className="flex items-center">
          <Button className="w-[18px] h-4 flex justify-center items-center"
            onClick={handleMinimize}
            aria-label={`Minimize ${name}`}
          >
            <PixelGlyph name="minimize" />
          </Button>
          <Button className="w-[18px] h-4 flex justify-center items-center"
            onClick={handleMaximize}
            disabled={isMdScreen}
            aria-label={`${isMax ? "Restore" : "Maximize"} ${name}`}
          >
            <PixelGlyph name={isMax ? "restore" : "maximize"} />
          </Button>
          
          <Button className="w-[18px] h-4 flex justify-center items-center ml-0.5"
            data-window-close
            onClick={handleClose}
            aria-label={`Close ${name}`}
          >
            <PixelGlyph name="close" />
          </Button>
        </div>
      </div>

      {/* data-window-part: the idle melt's click push skips the menu row and content (SCOTT-1083). */}
      {!bare && <div className="p95-chrome flex flex-wrap pt-[3px] pb-0.5 text-windowsTextDisabled" ref={menuRef} data-window-part="menu">
        {menu
          ? menu.map(item => {
            return (
              <button key={item.label} aria-label={item.label} className="ev3-menu-item text-windowsText relative flex items-center h-[18px] px-1.5" onClick={item.function}>
                <span className="underline">{item.label[0]}</span>
                {item.label.slice(1)}
                {menuComponents && item.component}
              </button>
            )
          })
        : <DefaultMenu onMaximize={handleMaximize} canMaximize={!isMdScreen} isMax={isMax} />
        }
      </div>}

      <div
        className={clsx(bare ? "flex-1 min-h-0" : inset && "classic-inset",
          "bg-white relative"
        )}
      data-window-part="content"
      style={bare ? undefined : { height: `calc(100% - ${offsetHeight}px)` }}>
        <div className={clsx(
          // relative: absolutely placed content (a work, a selector, About) fills this box,
          // inside the inset's padding, so it can't cover the sunken bevel.
          bare ? "overflow-hidden h-full" : "relative overflow-auto h-full",
          // While dragging or resizing, keep iframes from swallowing mousemove.
          (isDragging || isResizing) && "pointer-events-none",
          // Inactive: other content takes the activating click too; iframes don't (see globals.css).
          !isActive && "ev3-window-inactive",
          wrapperClassName
        )}>
          {children}
          {work && <WorkDetails work={work} withAbout={aboutInDetails} />}
        </div>
        {bare && grip}
      </div>

      {!bare && <div className="p95-chrome flex gap-1 items-end">
        <div className="w-1/2 h-4 classic-inset p95-dithered"></div>
        <div className="w-1/2 h-4 classic-inset p95-dithered"></div>
        {grip}
      </div>}

      {/* Nowhere to resize to while maximized, which a phone's window always is. */}
      {!isMax && !isMdScreen && RESIZE_ZONES.map(({ edge, style }, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute"
          style={style}
          onMouseDown={e => onResizeMouseDown(edge, e)}
        />
      ))}
    </div>
  )
}

export default Window
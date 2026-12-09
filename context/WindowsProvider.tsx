import { useRouter } from "next/router";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";
import { WINDOWS } from "../data/windows";
import { DEFAULT_GROUP_BY, GroupBy, groupsFor, isGroupBy } from "../data/groups";

export { WINDOWS, ICONS } from "../data/windows";

/** A random open's piece for its window (SCOTT-1057); each open makes a new object, so identity tells requests apart. */
interface PieceRequest {
  windowKey: string;
  pieceId: string;
}

export const WALLPAPERS = ["live", "plain"] as const
export type Wallpaper = typeof WALLPAPERS[number]
export const DEFAULT_WALLPAPER: Wallpaper = "live"
export const WALLPAPER_OPTIONS: { value: Wallpaper, label: string }[] = [
  { value: "live", label: "Live" },
  { value: "plain", label: "Plain" },
]
const isWallpaper = (value: string | null): value is Wallpaper => WALLPAPERS.includes(value as Wallpaper)

/** The idle pixel-melt overlay (SCOTT-1083 spike), on or off. */
export const IDLE_EFFECTS = ["on", "off"] as const
export type IdleEffect = typeof IDLE_EFFECTS[number]
export const DEFAULT_IDLE_EFFECT: IdleEffect = "on"
export const IDLE_EFFECT_OPTIONS: { value: IdleEffect, label: string }[] = [
  { value: "on", label: "On" },
  { value: "off", label: "Off" },
]
const isIdleEffect = (value: string | null): value is IdleEffect => IDLE_EFFECTS.includes(value as IdleEffect)

interface InitContext {
  orderState: [
    string[],
    Dispatch<SetStateAction<string[]>>
  ];
  minimizedState: [
    { [key: string]: boolean; },
    Dispatch<SetStateAction<{ [key: string]: boolean; }>>
  ];
  openState: [
    { [key: string]: boolean; },
    Dispatch<SetStateAction<{ [key: string]: boolean; }>>
  ];
  /** Opens a window and brings it to the front; with a piece, the window shows that piece instead of its selector. */
  handleOpen: (windowKey: string, pieceId?: string) => void;
  /** The last open's piece; none after an open without one. */
  pieceRequest?: PieceRequest;
  activeWindow?: string;
  groupBy: GroupBy;
  setGroupBy: (groupBy: GroupBy) => void;
  /** The desktop background: the top window's icon moved by Techtonic's blobs, or the plain color. */
  wallpaper: Wallpaper;
  setWallpaper: (wallpaper: Wallpaper) => void;
  /** Whether the idle pixel melt runs. */
  idleEffect: IdleEffect;
  setIdleEffect: (idleEffect: IdleEffect) => void;
  /** False until the saved grouping is read, so nothing renders in the wrong grouping. */
  ready: boolean;
  /** The window a work page opened in its server HTML, until the page hydrates; then none. */
  serverWindow?: string;
}

/** The context's defaults: what renders before the provider mounts, and a base for test contexts. */
export const initContext: InitContext = {
  orderState: [[], ()=> null],
  minimizedState: [{}, () => null],
  openState: [{}, () => null],
  handleOpen: () => null,
  groupBy: DEFAULT_GROUP_BY,
  setGroupBy: () => null,
  wallpaper: DEFAULT_WALLPAPER,
  setWallpaper: () => null,
  idleEffect: DEFAULT_IDLE_EFFECT,
  setIdleEffect: () => null,
  ready: false
}

const GROUP_BY_STORAGE_KEY = "ev3-p95-group-by"
const WALLPAPER_STORAGE_KEY = "ev3-p95-wallpaper"
const IDLE_EFFECT_STORAGE_KEY = "ev3-p95-idle-effect"

export const WindowsContext = createContext(initContext)

export const useWindowsContext = () => useContext(WindowsContext)

/**
 * The piece a random open asked `windowKey` for. `initialPiece` is the request there at mount, for the
 * window's initial state, so it never draws its selector first; `request` is a newer one for it, made
 * while it was open, for the window to open with its own openWork.
 */
export const usePieceRequest = (windowKey: string) => {
  const { pieceRequest } = useWindowsContext()
  const mine = pieceRequest?.windowKey === windowKey ? pieceRequest : undefined
  const [initial] = useState(mine)
  return {
    initialPiece: initial?.pieceId,
    request: mine !== initial ? mine : undefined,
  }
}

const defaultMin = Object.values(WINDOWS).reduce((acc: {[key:string]: boolean}, curr) => {
  acc[curr] = false
  return acc
}, {})

/** The active window: the topmost in order that is open and not minimized. */
export const activeWindowOf = (
  orderList: string[],
  openMap: { [key: string]: boolean },
  minimizedMap: { [key: string]: boolean }
): string | undefined =>
  [...orderList].reverse().find(key => openMap[key] && !minimizedMap[key])

/**
 * The wallpaper's window: the topmost in order that is open, minimized or not, so minimizing a
 * window keeps its icon on the desktop while keys and the title highlight move on (activeWindowOf).
 */
export const wallpaperWindowOf = (orderList: string[], openMap: { [key: string]: boolean }): string | undefined =>
  [...orderList].reverse().find(key => openMap[key])

/** Only `windowKey` open. */
const onlyOpen = (windowKey: string) => ({ ...defaultMin, [windowKey]: true })

interface WindowsProviderProps {
  children: ReactNode;
  /** The window a work page opens alone, Welcome closed, from its first render (SCOTT-997). */
  initialWindow?: string;
}

export default function WindowsProvider({ children, initialWindow }: WindowsProviderProps) {
  const router = useRouter()
  const firstWindow = initialWindow ?? WINDOWS.HOME
  const orderState = useState([firstWindow])
  const minimizedState = useState(defaultMin)
  const openState = useState(() => onlyOpen(firstWindow))

  const [orderList, setOrderList] = orderState
  const [minimizedMap, setMinimizedMap] = minimizedState
  const [openMap, setOpenMap] = openState

  const activeWindow = activeWindowOf(orderList, openMap, minimizedMap)

  const openWindow = (router.query.window as string)?.toUpperCase() as keyof typeof WINDOWS;
  const queryWindow = openWindow && Object.keys(WINDOWS).includes(openWindow) ? WINDOWS[openWindow] : undefined
  // `?window=` after hydration, or a work page reached by client navigation: that window alone.
  const requestedWindow = queryWindow ?? initialWindow

  useEffect(() => {
    if (!requestedWindow) return
    setOpenMap(onlyOpen(requestedWindow))
    setOrderList([requestedWindow])
  }, [requestedWindow])

  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])

  const [pieceRequest, setPieceRequest] = useState<PieceRequest>()

  const handleOpen = (windowKey: string, pieceId?: string) => {
    setPieceRequest(pieceId ? { windowKey, pieceId } : undefined)
    const newOrder = [...orderList]
    const orderIndex = orderList.findIndex(item => item === windowKey);

    setMinimizedMap(prev => ({
      ...prev,
      [windowKey]: false
    }))
    setOpenMap(prev => ({
      ...prev,
      [windowKey]: true
    }))

    if (orderIndex >= 0) newOrder.splice(orderIndex, 1)
    newOrder.push(windowKey)
    setOrderList(newOrder)
  }

  const [groupBy, setGroupByState] = useState<GroupBy>(DEFAULT_GROUP_BY)
  const [ready, setReady] = useState(false)
  const [wallpaper, setWallpaperState] = useState<Wallpaper>(DEFAULT_WALLPAPER)
  const [idleEffect, setIdleEffectState] = useState<IdleEffect>(DEFAULT_IDLE_EFFECT)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(GROUP_BY_STORAGE_KEY)
      if (isGroupBy(saved)) setGroupByState(saved)
      const savedWallpaper = localStorage.getItem(WALLPAPER_STORAGE_KEY)
      if (isWallpaper(savedWallpaper)) setWallpaperState(savedWallpaper)
      const savedIdleEffect = localStorage.getItem(IDLE_EFFECT_STORAGE_KEY)
      if (isIdleEffect(savedIdleEffect)) setIdleEffectState(savedIdleEffect)
    } catch (e) {}
    setReady(true)
  }, [])

  const setWallpaper = (next: Wallpaper) => {
    try {
      localStorage.setItem(WALLPAPER_STORAGE_KEY, next)
    } catch (e) {}
    setWallpaperState(next)
  }

  const setIdleEffect = (next: IdleEffect) => {
    try {
      localStorage.setItem(IDLE_EFFECT_STORAGE_KEY, next)
    } catch (e) {}
    setIdleEffectState(next)
  }

  // Saves the choice and closes the old grouping's folder windows that the new one doesn't have.
  const setGroupBy = (next: GroupBy) => {
    try {
      localStorage.setItem(GROUP_BY_STORAGE_KEY, next)
    } catch (e) {}
    const nextNames = groupsFor(next).map(group => group.name)
    const stale = groupsFor(groupBy).map(group => group.name).filter(name => !nextNames.includes(name))
    setOpenMap(prev => {
      const map = { ...prev }
      stale.forEach(name => { map[name] = false })
      return map
    })
    setGroupByState(next)
  }

  return (
    <WindowsContext.Provider
      value={{
        orderState,
        minimizedState,
        openState,
        handleOpen,
        pieceRequest,
        activeWindow,
        groupBy,
        setGroupBy,
        wallpaper,
        setWallpaper,
        idleEffect,
        setIdleEffect,
        ready,
        serverWindow: hydrated ? undefined : initialWindow
      }}
    >
      {children}
    </WindowsContext.Provider>
  )
}
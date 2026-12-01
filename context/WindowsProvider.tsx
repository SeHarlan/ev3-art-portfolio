import { useRouter } from "next/router";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useRef, useState } from "react";
import { WINDOWS } from "../data/windows";
import { DEFAULT_GROUP_BY, GroupBy, groupsFor, isGroupBy } from "../data/groups";

export { WINDOWS, ICONS } from "../data/windows";

/** A random open's piece for its window (SCOTT-1057); `nonce` is new on each request. */
export interface PieceRequest {
  windowKey: string;
  pieceId: string;
  nonce: number;
}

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
  /** False until the saved grouping is read, so nothing renders in the wrong grouping. */
  ready: boolean;
}

const initContext: InitContext = {
  orderState: [[], ()=> null],
  minimizedState: [{}, () => null],
  openState: [{}, () => null],
  handleOpen: () => null,
  groupBy: DEFAULT_GROUP_BY,
  setGroupBy: () => null,
  ready: false
}

const GROUP_BY_STORAGE_KEY = "ev3-p95-group-by"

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
    request: mine && mine.nonce !== initial?.nonce ? mine : undefined,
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

const defaultOpen = { ...defaultMin }
defaultOpen[WINDOWS.HOME] = true
const defaultOrder = Object.entries(defaultOpen).filter(([key, open]) => open).map(([key, open]) => key)

export default function WindowsProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const orderState = useState(defaultOrder)
  const minimizedState = useState(defaultMin)
  const openState = useState(defaultOpen)

  const [orderList, setOrderList] = orderState
  const [minimizedMap, setMinimizedMap] = minimizedState
  const [openMap, setOpenMap] = openState

  const activeWindow = activeWindowOf(orderList, openMap, minimizedMap)

  const openWindow = (router.query.window as string)?.toUpperCase() as keyof typeof WINDOWS;

  useEffect(() => {
    if (openWindow && Object.keys(WINDOWS).includes(openWindow)) {
      const windowKey = WINDOWS[openWindow] as string;
      const defaultOpen = { ...defaultMin }
      defaultOpen[windowKey] = true
      const defaultOrder = Object.entries(defaultOpen).filter(([key, open]) => open).map(([key, open]) => key)

      setOpenMap(defaultOpen)
      setOrderList(defaultOrder)
    }
  }, [openWindow])

  const [pieceRequest, setPieceRequest] = useState<PieceRequest>()
  const nonceRef = useRef(0)

  const handleOpen = (windowKey: string, pieceId?: string) => {
    setPieceRequest(pieceId ? { windowKey, pieceId, nonce: ++nonceRef.current } : undefined)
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

  useEffect(() => {
    try {
      const saved = localStorage.getItem(GROUP_BY_STORAGE_KEY)
      if (isGroupBy(saved)) setGroupByState(saved)
    } catch (e) {}
    setReady(true)
  }, [])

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
        ready
      }}
    >
      {children}
    </WindowsContext.Provider>
  )
}
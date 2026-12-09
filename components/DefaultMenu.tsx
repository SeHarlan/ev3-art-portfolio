import { WINDOWS, useWindowsContext } from "@/context/WindowsProvider"
import { PALETTES, useThemeContext } from "@/context/ThemeProvider"
import { GROUP_BY_OPTIONS } from "@/data/groups"
import useRandomPick from "@/hooks/useRandomPick"
import { Menu } from "@headlessui/react"
import { FC, ReactNode, memo } from "react"
import { INSTAGRAM_URL, TWITTER_URL } from "../data/windows"
import PixelGlyph from "./PixelGlyph"

const ITEM = "ev3-menu-item flex items-center w-full h-[18px] pr-5 whitespace-nowrap text-left select-none"
const PANEL = "p95-chrome absolute z-10 left-0 top-full bg-windowsGray text-windowsText classic-border p-0.5 min-w-[8.5rem]"

const Divider: FC = () => <div className="classic-divider-h mx-0.5 my-1" />

/** A dropdown row: a gutter for the bullet of the checked choice, then the label. */
const Item: FC<{ onClick: () => void, checked?: boolean, disabled?: boolean, children: ReactNode }> = ({ onClick, checked, disabled, children }) => (
  <Menu.Item disabled={disabled}>
    <button type="button" className={ITEM} onClick={onClick} disabled={disabled} aria-checked={checked}>
      <span className="w-4 flex justify-center">{checked && <PixelGlyph name="radio" />}</span>
      {children}
    </button>
  </Menu.Item>
)

const LinkItem: FC<{ href: string, children: ReactNode }> = ({ href, children }) => (
  <Menu.Item>
    <a className={ITEM} href={href} target="_blank" rel="noopener noreferrer">
      <span className="w-4" />
      {children}
    </a>
  </Menu.Item>
)

/** A menu bar title with its dropdown below it. */
const Title: FC<{ label: string, children: ReactNode }> = ({ label, children }) => (
  <Menu as="div" className="relative">
    <Menu.Button className="ev3-menu-item text-windowsText flex items-center h-[18px] px-1.5" aria-label={label}>
      <span className="underline">{label[0]}</span>
      {label.slice(1)}
    </Menu.Button>
    <Menu.Items className={PANEL}>{children}</Menu.Items>
  </Menu>
)

/**
 * After an item's click, headlessui focuses the menu's title again two frames later, and a
 * window raises itself when focus moves into it. Opening another window waits past that,
 * so the window it opens stays on top.
 */
const afterMenuCloses = (fn: () => void) =>
  requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(fn)))

/** The View, Edit and Help menus of a window that passes no menu of its own (Folder, Find, My Computer). */
const DefaultMenu: FC<{ onMaximize: () => void, canMaximize: boolean, isMax: boolean }> = ({ onMaximize, canMaximize, isMax }) => {
  const { groupBy, setGroupBy, handleOpen, openState, minimizedState } = useWindowsContext()
  const [openMap, setOpenMap] = openState
  const [, setMinimizedMap] = minimizedState
  const { theme, setTheme } = useThemeContext()
  const nextPick = useRandomPick()

  const open = (windowKey: string, pieceId?: string) => afterMenuCloses(() => handleOpen(windowKey, pieceId))

  const randomPiece = () => {
    const pick = nextPick()
    open(pick.windowKey, pick.pieceId)
  }

  const minimizeAll = () => setMinimizedMap(prev =>
    ({ ...prev, ...Object.fromEntries(Object.keys(openMap).filter(key => openMap[key]).map(key => [key, true])) }))

  const closeAll = () => setOpenMap(prev => Object.fromEntries(Object.keys(prev).map(key => [key, false])))

  return (
    <>
      <Title label="View">
        {GROUP_BY_OPTIONS.map(option => (
          <Item key={option.value} checked={groupBy === option.value} onClick={() => setGroupBy(option.value)}>
            Arrange by {option.label}
          </Item>
        ))}
        <Divider />
        {PALETTES.map(option => (
          <Item key={option.value} checked={theme === option.value} onClick={() => setTheme(option.value)}>
            Palette {option.label}
          </Item>
        ))}
        <Divider />
        <Item onClick={onMaximize} disabled={!canMaximize}>{isMax ? "Restore" : "Maximize"}</Item>
        <Item onClick={minimizeAll}>Minimize all</Item>
        <Item onClick={closeAll}>Close all</Item>
      </Title>
      <Title label="Edit">
        <Item onClick={() => open(WINDOWS.FIND)}>Find…</Item>
        <Item onClick={randomPiece}>Random piece</Item>
      </Title>
      <Title label="Help">
        <Item onClick={() => open(WINDOWS.HOME)}>Welcome</Item>
        <Divider />
        <LinkItem href={INSTAGRAM_URL}>Instagram</LinkItem>
        <LinkItem href={TWITTER_URL}>Twitter</LinkItem>
      </Title>
    </>
  )
}

// Memoized: Window re-renders on every drag and resize frame, and the menu has nothing to redraw then.
export default memo(DefaultMenu)

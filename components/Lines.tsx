import clsx from "clsx"
import { FC, Fragment, ReactNode } from "react"
import { useWindowsContext } from "../context/WindowsProvider"
import type { ArtPick } from "../data/groups"
import { Line, Segment } from "../data/lines"
import Links from "./Links"

/** Opens a window, or a random pick, in place. */
const WindowLink: FC<{ windowKey: string | (() => ArtPick), label: string, tabIndex?: number }> = ({ windowKey, label, tabIndex }) => {
  const { handleOpen } = useWindowsContext()

  const open = () => {
    const pick = typeof windowKey === "function" ? windowKey() : { windowKey }
    handleOpen(pick.windowKey, pick.pieceId)
  }
  return (
    <button onClick={open} className="underline" tabIndex={tabIndex}>
      {label}
    </button>
  )
}

// Each line types as one run of characters; a links line counts as one, a blank line as none.
const lineLength = (line: Line) =>
  line.type === "links" ? 1 : line.type === "br" ? 0 : line.segments.reduce((sum, segment) => sum + segment.text.length, 0)

/** The characters before each line's end, for pausing after a line while typing. */
export const lineEnds = (lines: Line[]): number[] => {
  let sum = 0
  return lines.map(line => (sum += lineLength(line)))
}

// A block cursor in the text color, after Welcome's last typed character; it blinks while the typing holds.
const Cursor: FC<{ blinking: boolean }> = ({ blinking }) => (
  <span
    aria-hidden
    className={clsx("inline-block w-[0.5em] h-[1em] -mb-[0.15em] ml-px bg-current", blinking && "animate-blink")}
  />
)

const renderSegment = (segment: Segment, shown: number, key: number, tabIndex?: number) => {
  const visible = segment.text.slice(0, shown)
  switch (segment.type) {
    case "window": return <WindowLink key={key} windowKey={segment.windowKey} label={visible} tabIndex={tabIndex} />
    case "href": return <a key={key} href={segment.href} target="_blank" rel="noopener noreferrer" className="underline" tabIndex={tabIndex}>{visible}</a>
    default: return <Fragment key={key}>{visible}</Fragment>
  }
}

interface LinesProps {
  lines: Line[];
  /** Each paragraph's class, unless it's tight. */
  paragraphClassName?: string;
  /** The class of each list of consecutive items. */
  listClassName?: string;
  /** Show only this many characters, as Welcome types them out. */
  typed?: number;
  /** False for text that's only visually hidden: its links and buttons stay out of the Tab order. */
  tabbable?: boolean;
  /** While typing, a cursor after the last line typed into, or alone before anything is typed. */
  cursor?: { blinking: boolean };
}

/** Rich-text lines as markup, consecutive list items grouped into one list. */
const Lines: FC<LinesProps> = ({ lines, paragraphClassName, listClassName, typed = Infinity, tabbable = true, cursor }) => {
  const tabIndex = tabbable ? undefined : -1
  const blocks: ReactNode[] = []
  let items: ReactNode[] = []
  const flushList = () => {
    if (!items.length) return
    blocks.push(<ul key={`list-${blocks.length}`} className={listClassName}>{items}</ul>)
    items = []
  }

  // The last line typed into, which the cursor ends.
  let cursorLine = -1
  let remaining = typed
  lines.forEach((line, index) => {
    if (remaining <= 0) return
    cursorLine = index
    remaining -= lineLength(line)
  })

  remaining = typed
  lines.forEach((line, index) => {
    if (remaining <= 0) return

    if (line.type === "br") {
      flushList()
      blocks.push(<br key={index} />)
      return
    }

    if (line.type === "links") {
      remaining -= 1
      flushList()
      blocks.push(<div key={index}><Links className="flex gap-2" tabIndex={tabIndex} /></div>)
      return
    }

    const segments: ReactNode[] = []
    line.segments.forEach((segment, segmentIndex) => {
      if (remaining <= 0) return
      const shown = Math.min(remaining, segment.text.length)
      segments.push(renderSegment(segment, shown, segmentIndex, tabIndex))
      remaining -= shown
    })
    if (cursor && index === cursorLine) segments.push(<Cursor key="cursor" blinking={cursor.blinking} />)

    if (line.type === "li") items.push(<li key={index}>{segments}</li>)
    else {
      flushList()
      const className = clsx(!line.tight && paragraphClassName, line.bold && "font-bold") || undefined
      blocks.push(<p key={index} className={className}>{segments}</p>)
    }
  })
  flushList()
  if (cursor && cursorLine < 0) blocks.push(<p key="cursor"><Cursor blinking={cursor.blinking} /></p>)
  return <>{blocks}</>
}

export default Lines

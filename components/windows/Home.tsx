import { FC, useState, useEffect, useRef } from "react"
import { WINDOWS, useWindowsContext } from "../../context/WindowsProvider"
import { ArtPick, randomArtPick } from "../../data/groups"
import Window, { WindowMenuItem } from "../Window"
import Links from "../Links"

// Typing: each character waits a random time in this range, plus any pause it ends.
const TYPE_MIN = 35
const TYPE_MAX = 85
// Now and then a character hesitates this much longer, out of a run of about HESITATE_ODDS.
const HESITATE = 220
const HESITATE_ODDS = 25
const COMMA_PAUSE = 160
const SENTENCE_PAUSE = 380
const LINK_PAUSE = 420
const LINE_PAUSE = 750
const DELETE_MIN = 25
const DELETE_MAX = 45
// Holds the cursor blinks through: at the start, before the ghost line deletes, and each line's `hold`.
const START_HOLD = 1200
const GHOST_HOLD = 1400
// A wait at least this long blinks the cursor.
const BLINK_AFTER = 500

const between = (min: number, max: number) => min + Math.random() * (max - min)

type Segment =
  | { type: "text", text: string }
  | { type: "window", text: string, windowKey: string | (() => ArtPick) }

type TextLine = {
  type: "p" | "li"
  segments: Segment[]
  tight?: boolean
  /** Typed out in full, held, then deleted: never part of the final text. */
  ghost?: boolean
  /** Milliseconds to hold on the line's end, cursor blinking, instead of the usual line pause. */
  hold?: number
}

type Line = TextLine | { type: "element", element: JSX.Element }

const text = (text: string): Segment => ({ type: "text", text })

const contentList: Line[] = [
  { type: "p", segments: [text("Hello.")] },
  { type: "p", segments: [text("I’m a creative technologist. I go by EV3 online.")], hold: 1800 },
  { type: "p", segments: [text("I like to experiment and explore artistic expression with code.")], tight: true, ghost: true },
  { type: "p", segments: [text("I like falling down random tech rabbit holes and digging around, breaking things and mashing things together.")], tight: true, hold: 3200 },
  { type: "p", segments: [text("Sometimes I’ll come back up with something worth sharing.")] },
  { type: "p", segments: [text("I have recently finished two large projects:")], tight: true },
  { type: "li", segments: [
    { type: "window", text: "Sk3tch", windowKey: WINDOWS.SK3TCH },
    text(", an interactive glitch drawing program. Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit."),
  ] },
  { type: "li", segments: [
    { type: "window", text: "Techtonic", windowKey: WINDOWS.TECHTONIC },
    text(", a long-form generative collection. An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time."),
  ] },
  { type: "p", segments: [
    text("To explore my full portfolio double click on any of the folders, or "),
    { type: "window", text: "click here", windowKey: randomArtPick },
    text(" for a random piece."),
  ] },
  { type: "p", segments: [
    text("Click "),
    { type: "window", text: "My Computer", windowKey: WINDOWS.SETTINGS },
    text(" to sort the works into different groupings and change other elements of the site."),
  ] },
  { type: "p", segments: [text("Sincerely,")], tight: true },
  { type: "p", segments: [text("EV3")] },
  { type: "element", element: <Links className="flex gap-2" /> },
]

/**
 * One step of the typing: `typed` characters of the kept lines, `ghost` characters of the
 * ghost line being typed, and how long to stay on this step. An element counts as one character.
 */
export type Frame = { typed: number, ghost: number, wait: number }

const lineLength = (line: Line) =>
  line.type === "element" ? 1 : line.segments.reduce((sum, segment) => sum + segment.text.length, 0)

/** How long each character of a line waits once typed: a natural, uneven pace with pauses. */
const typingWaits = (line: TextLine) => {
  const chars = line.segments.flatMap(segment =>
    Array.from(segment.text, (char, i) => ({ char, endsLink: segment.type === "window" && i === segment.text.length - 1 })))
  return chars.map(({ char, endsLink }, i) => {
    const next = chars[i + 1]?.char
    let wait = between(TYPE_MIN, TYPE_MAX)
    if (Math.random() * HESITATE_ODDS < 1) wait += HESITATE
    if (next === " " && /[.!?:]/.test(char)) wait += SENTENCE_PAUSE
    else if (next === " " && char === ",") wait += COMMA_PAUSE
    if (endsLink) wait += LINK_PAUSE
    return wait
  })
}

const buildFrames = (): Frame[] => {
  const frames: Frame[] = [{ typed: 0, ghost: 0, wait: START_HOLD }]
  let typed = 0
  const step = (next: Omit<Frame, "wait">, wait: number) => frames.push({ ...next, wait })
  const setLastWait = (wait: number) => { frames[frames.length - 1].wait = wait }

  contentList.forEach(line => {
    if (line.type === "element") {
      step({ typed: ++typed, ghost: 0 }, 0)
      return
    }
    const waits = typingWaits(line)
    if (line.ghost) {
      waits.forEach((wait, i) => step({ typed, ghost: i + 1 }, wait))
      setLastWait(GHOST_HOLD)
      // Deleted down to its first character; the next line starts where it was.
      for (let ghost = waits.length - 1; ghost >= 1; ghost--) step({ typed, ghost }, between(DELETE_MIN, DELETE_MAX))
      setLastWait(LINE_PAUSE)
      return
    }
    waits.forEach(wait => step({ typed: ++typed, ghost: 0 }, wait))
    setLastWait(line.hold ?? between(LINE_PAUSE, LINE_PAUSE * 1.3))
  })
  setLastWait(0)
  return frames
}

export const FRAMES = buildFrames()
const LAST_FRAME = FRAMES.length - 1

// A block cursor in the text color; it blinks while the typing holds.
const Cursor: FC<{ blinking: boolean }> = ({ blinking }) => (
  <span
    aria-hidden
    className={`inline-block w-[0.5em] h-[1em] -mb-[0.15em] ml-px bg-current${blinking ? " animate-blink" : ""}`}
  />
)

const renderSegment = (segment: Segment, shown: number, key: number) => {
  const visible = segment.text.slice(0, shown)
  if (segment.type === "window") return <WindowLink key={key} windowKey={segment.windowKey} label={visible} />
  return <span key={key}>{visible}</span>
}

/**
 * The lines as far as `frame` has typed, consecutive list items grouped into one list. A cursor
 * follows the last character typed unless `cursor` is off.
 */
export const renderWelcome = (frame: Omit<Frame, "wait">, cursor?: { blinking: boolean }) => {
  const blocks: JSX.Element[] = []
  let items: JSX.Element[] = []
  const flushList = () => {
    if (!items.length) return
    blocks.push(<ul key={`list-${blocks.length}`} className="list-disc list-outside pl-5 mb-3">{items}</ul>)
    items = []
  }

  // The line the cursor ends: the ghost while it shows, else the last line typed into.
  let cursorLine = -1
  let remaining = frame.typed
  contentList.forEach((line, index) => {
    if (line.type !== "element" && line.ghost) {
      if (frame.ghost > 0) cursorLine = index
    } else if (remaining > 0) {
      cursorLine = index
      remaining -= lineLength(line)
    }
  })

  remaining = frame.typed
  contentList.forEach((line, index) => {
    if (line.type === "element") {
      if (remaining <= 0) return
      remaining -= 1
      flushList()
      blocks.push(<div key={index}>{line.element}</div>)
      return
    }

    let shownHere = line.ghost ? frame.ghost : remaining
    if (shownHere <= 0) return
    const segments: JSX.Element[] = []
    line.segments.forEach((segment, segmentIndex) => {
      if (shownHere <= 0) return
      const shown = Math.min(shownHere, segment.text.length)
      segments.push(renderSegment(segment, shown, segmentIndex))
      shownHere -= shown
      if (!line.ghost) remaining -= shown
    })
    if (cursor && index === cursorLine) segments.push(<Cursor key="cursor" blinking={cursor.blinking} />)

    if (line.type === "li") items.push(<li key={index}>{segments}</li>)
    else {
      flushList()
      blocks.push(<p key={index} className={line.tight ? undefined : "mb-3"}>{segments}</p>)
    }
  })
  flushList()
  if (cursor && cursorLine < 0) blocks.push(<p key="cursor"><Cursor blinking={cursor.blinking} /></p>)
  return blocks
}

const HomeWindow: FC = () => {
  const [frameIndex, setFrameIndex] = useState(0)
  const [isSkipping, setIsSkipping] = useState(false)
  const myDivRef = useRef<HTMLDivElement>(null);
  const frame = FRAMES[frameIndex]
  const typing = frameIndex < LAST_FRAME

  useEffect(() => {
    if (!typing) return
    const timerId = setTimeout(() => setFrameIndex(prev => prev + 1), frame.wait)
    return () => clearTimeout(timerId)
  }, [frameIndex, typing, frame.wait])

  useEffect(() => {
    if (!myDivRef.current || isSkipping) return;
    // Scroll to the bottom of the div while typing
    myDivRef.current.scrollTop = myDivRef.current.scrollHeight;
  }, [frameIndex, isSkipping]);

  const menu: WindowMenuItem[] = [
    {
      label: "Skip",
      function: () => {
        setIsSkipping(true)
        setFrameIndex(LAST_FRAME)
      }
    },
    {
      label: "Reset",
      function: () => {
        setIsSkipping(false)
        setFrameIndex(0)
      }
    }
  ]

  const initSize = {
    h: 460,
    w: 660,
  }
  const initPos = {
    x: 150,
    y: 100
  }

  return (
    <Window windowKey={WINDOWS.HOME} initSize={initSize} initPosition={initPos} menu={menu}>
      <div className="bg-windowsPaper h-full overflow-x-hidden p-3" ref={myDivRef}>
        {renderWelcome(frame, typing ? { blinking: frame.wait >= BLINK_AFTER } : undefined)}
      </div>
    </Window>
  )
}

export default HomeWindow

const WindowLink: FC<{ windowKey: string | (() => ArtPick), label: string }> = ({ windowKey, label }) => {
  const { handleOpen } = useWindowsContext()

  const open = () => {
    const pick = typeof windowKey === "function" ? windowKey() : { windowKey }
    handleOpen(pick.windowKey, pick.pieceId)
  }
  return (
    <button onClick={open} className="underline">
      {label}
    </button>
  )
}

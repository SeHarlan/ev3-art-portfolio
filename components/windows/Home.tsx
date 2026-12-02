import { FC, useState, useEffect, useRef } from "react"
import { WINDOWS, useWindowsContext } from "../../context/WindowsProvider"
import { ArtPick, randomArtPick } from "../../data/groups"
import Window, { WindowMenuItem } from "../Window"
import Links from "../Links"

// Keystroke gaps follow a lognormal curve, as measured in real typing: mostly quick, with a long
// tail of slower keys (Dhakal et al., CHI 2018). This is the median gap and the curve's spread.
const KEY_MEDIAN = 42
const KEY_SPREAD = 0.4
// Gaps between letter pairs typed often (and doubled letters) are this much shorter.
const FAST_PAIR = 0.65
// Starting a word, and reaching for a capital, digit or symbol, take this much longer.
const WORD_START = 1.7
const REACH = 1.4
// Typing pace drifts by up to this much either way over a run.
const PACE_DRIFT = 0.15
// Pause medians, each varied on the same curve.
const COMMA_PAUSE = 160
const SENTENCE_PAUSE = 380
const LINK_PAUSE = 420
const LINE_PAUSE = 800
// Holds the cursor blinks through: at the start, and each line's `hold`.
const START_HOLD = 1200
// A wait at least this long blinks the cursor.
const BLINK_AFTER = 500

const FAST_PAIRS = new Set(["th", "he", "in", "er", "an", "re", "on", "at", "en", "nd", "ti", "es", "or", "te", "of", "ed", "is", "it", "al", "ar", "st", "to", "nt", "ng", "se", "ha", "as", "ou", "io", "le", "ve", "co", "me", "de", "hi", "ri", "ro", "ic", "ne", "ea", "ra", "ce", "li", "ch", "ll", "be", "ma", "si", "om", "ur"])

// A standard normal draw (Box-Muller), and a lognormal one around `median`.
const gaussian = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
const vary = (median: number, spread = KEY_SPREAD) => median * Math.exp(spread * gaussian())

type Segment =
  | { type: "text", text: string }
  | { type: "window", text: string, windowKey: string | (() => ArtPick) }

type TextLine = {
  type: "p" | "li"
  segments: Segment[]
  tight?: boolean
  /** Milliseconds to hold on the line's end, cursor blinking, instead of the usual line pause. */
  hold?: number
}

type Line = TextLine | { type: "element", element: JSX.Element }

const text = (text: string): Segment => ({ type: "text", text })

const contentList: Line[] = [
  { type: "p", segments: [text("Hello.")] },
  { type: "p", segments: [text("I’m a creative technologist. I go by EV3 online.")], hold: 1800 },
  { type: "p", segments: [text("I like to experiment and explore artistic expression with code.")], tight: true },
  { type: "p", segments: [text("I like falling down random tech rabbit holes and digging around, breaking things and mashing things together.")], tight: true, hold: 1600 },
  { type: "p", segments: [text("Sometimes I’ll come back up with something worth sharing.")], hold: 1800 },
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

const lineLength = (line: Line) =>
  line.type === "element" ? 1 : line.segments.reduce((sum, segment) => sum + segment.text.length, 0)

/** How long each character of a line waits once typed, given the pace so far. */
const typingWaits = (line: TextLine, pace: { value: number }) => {
  const chars = line.segments.flatMap(segment =>
    Array.from(segment.text, (char, i) => ({ char, endsLink: segment.type === "window" && i === segment.text.length - 1 })))
  return chars.map(({ char, endsLink }, i) => {
    const next = chars[i + 1]?.char
    pace.value = Math.min(1 + PACE_DRIFT, Math.max(1 - PACE_DRIFT, pace.value + gaussian() * 0.02))
    // The gap before the next key.
    let wait = vary(KEY_MEDIAN) * pace.value
    if (next && (FAST_PAIRS.has((char + next).toLowerCase()) || char === next)) wait *= FAST_PAIR
    if (char === " ") wait *= WORD_START
    if (next && /[^a-z ]/.test(next)) wait *= REACH
    if (next === " " && /[.!?:]/.test(char)) wait += vary(SENTENCE_PAUSE)
    else if (next === " " && char === ",") wait += vary(COMMA_PAUSE)
    if (endsLink) wait += vary(LINK_PAUSE)
    return wait
  })
}

/** How long to stay with each count of characters typed (an element counts as one), from none to all. */
const buildWaits = (): number[] => {
  const waits = [START_HOLD]
  const pace = { value: 1 }
  contentList.forEach(line => {
    if (line.type === "element") return waits.push(0)
    waits.push(...typingWaits(line, pace))
    waits[waits.length - 1] = line.hold ?? vary(LINE_PAUSE, 0.2)
  })
  waits[waits.length - 1] = 0
  return waits
}

export const WAITS = buildWaits()
const TOTAL = WAITS.length - 1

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
 * The lines as far as `typed` characters, consecutive list items grouped into one list. A cursor
 * follows the last character typed unless `cursor` is off.
 */
export const renderWelcome = (typed: number, cursor?: { blinking: boolean }) => {
  const blocks: JSX.Element[] = []
  let items: JSX.Element[] = []
  const flushList = () => {
    if (!items.length) return
    blocks.push(<ul key={`list-${blocks.length}`} className="list-disc list-outside pl-5 mb-3">{items}</ul>)
    items = []
  }

  // The last line typed into, which the cursor ends.
  let cursorLine = -1
  let remaining = typed
  contentList.forEach((line, index) => {
    if (remaining <= 0) return
    cursorLine = index
    remaining -= lineLength(line)
  })

  remaining = typed
  contentList.forEach((line, index) => {
    if (line.type === "element") {
      if (remaining <= 0) return
      remaining -= 1
      flushList()
      blocks.push(<div key={index}>{line.element}</div>)
      return
    }

    if (remaining <= 0) return
    const segments: JSX.Element[] = []
    line.segments.forEach((segment, segmentIndex) => {
      if (remaining <= 0) return
      const shown = Math.min(remaining, segment.text.length)
      segments.push(renderSegment(segment, shown, segmentIndex))
      remaining -= shown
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
  const [typed, setTyped] = useState(0)
  const [isSkipping, setIsSkipping] = useState(false)
  const myDivRef = useRef<HTMLDivElement>(null);
  const wait = WAITS[typed]
  const typing = typed < TOTAL

  useEffect(() => {
    if (!typing) return
    const timerId = setTimeout(() => setTyped(prev => prev + 1), wait)
    return () => clearTimeout(timerId)
  }, [typed, typing, wait])

  useEffect(() => {
    if (!myDivRef.current || isSkipping) return;
    // Scroll to the bottom of the div while typing
    myDivRef.current.scrollTop = myDivRef.current.scrollHeight;
  }, [typed, isSkipping]);

  const menu: WindowMenuItem[] = [
    {
      label: "Skip",
      function: () => {
        setIsSkipping(true)
        setTyped(TOTAL)
      }
    },
    {
      label: "Reset",
      function: () => {
        setIsSkipping(false)
        setTyped(0)
      }
    }
  ]

  const initSize = {
    h: 545,
    w: 750,
  }
  const initPos = {
    x: 150,
    y: 100
  }

  return (
    <Window windowKey={WINDOWS.HOME} initSize={initSize} initPosition={initPos} menu={menu}>
      <div className="bg-windowsPaper h-full overflow-x-hidden p-3" ref={myDivRef}>
        {renderWelcome(typed, typing ? { blinking: wait >= BLINK_AFTER } : undefined)}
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

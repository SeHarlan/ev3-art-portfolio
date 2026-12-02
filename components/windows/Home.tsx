import { FC, useState, useEffect, useRef } from "react"
import { WINDOWS } from "../../context/WindowsProvider"
import { TextLine } from "../../data/lines"
import { contentList } from "../../data/welcome"
import Window, { WindowMenuItem } from "../Window"
import Lines from "../Lines"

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

/** How long each character of a line waits once typed, given the pace so far. */
const typingWaits = (line: TextLine, pace: { value: number }) => {
  const chars = line.segments.flatMap(segment =>
    Array.from(segment.text, (char, i) => ({ char, endsLink: segment.type !== "text" && i === segment.text.length - 1 })))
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

/** How long to stay with each count of characters typed (the links line counts as one), from none to all. */
const buildWaits = (): number[] => {
  const waits = [START_HOLD]
  const pace = { value: 1 }
  contentList.forEach(line => {
    if (line.type === "links") return waits.push(0)
    if (line.type === "br") return
    waits.push(...typingWaits(line, pace))
    waits[waits.length - 1] = line.hold ?? vary(LINE_PAUSE, 0.2)
  })
  waits[waits.length - 1] = 0
  return waits
}

export const WAITS = buildWaits()
const TOTAL = WAITS.length - 1

/** Welcome's text as far as `typed` characters, with a cursor while typing. */
export const renderWelcome = (typed: number, cursor?: { blinking: boolean }, tabbable = true) => (
  <Lines lines={contentList} typed={typed} cursor={cursor} tabbable={tabbable} paragraphClassName="mb-3" listClassName="list-disc list-outside pl-5 mb-3" />
)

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

  // Once typed out, the shown text is the whole text, its links and buttons in the Tab order.
  // While typing, the typed layer is aria-hidden, so what it has typed so far stays out of the Tab order too.
  const done = !typing

  return (
    <Window windowKey={WINDOWS.HOME} initSize={initSize} initPosition={initPos} menu={menu}>
      <div className="bg-windowsPaper h-full overflow-x-hidden p-3" ref={myDivRef}>
        {/* The whole text from the first render, for agents and screen readers (SCOTT-997); the typing is only for the eye. */}
        {!done && (
          <div className="sr-only top-0 left-0">
            <Lines lines={contentList} tabbable={false} />
          </div>
        )}
        <div aria-hidden={done ? undefined : true}>
          {renderWelcome(typed, typing ? { blinking: wait >= BLINK_AFTER } : undefined, done)}
        </div>
      </div>
    </Window>
  )
}

export default HomeWindow

import { FC, useState, useEffect, useRef } from "react"
import { WINDOWS } from "../../context/WindowsProvider"
import { contentList } from "../../data/welcome"
import Window, { WindowMenuItem } from "../Window"
import Lines, { lineEnds as lineEndsOf } from "../Lines"

const CHAR_DELAY = 15
const BREAK_DELAY = 120

const lineEnds = lineEndsOf(contentList)
const totalLength = lineEnds[lineEnds.length - 1] ?? 0

const HomeWindow: FC = () => {
  const [typed, setTyped] = useState(0)
  const [isSkipping, setIsSkipping] = useState(false)
  const myDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typed >= totalLength) return
    // Pause only after a line ends, never between segments of one line.
    const delay = lineEnds.includes(typed) ? BREAK_DELAY : CHAR_DELAY
    const timerId = setTimeout(() => setTyped(prev => prev + 1), delay)
    return () => clearTimeout(timerId)
  }, [typed])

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
        setTyped(totalLength)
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
    h: 460,
    w: 660,
  }
  const initPos = {
    x: 150,
    y: 100
  }

  // Once typed out, the shown text is the whole text, its links and buttons in the Tab order.
  // While typing, the typed layer is aria-hidden, so what it has typed so far stays out of the Tab order too.
  const done = typed >= totalLength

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
          <Lines lines={contentList} typed={typed} tabbable={done} paragraphClassName="mb-3" listClassName="list-disc list-outside pl-5 mb-3" />
        </div>
      </div>
    </Window>
  )
}

export default HomeWindow

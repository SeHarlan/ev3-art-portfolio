import { WINDOWS, usePieceRequest } from "@/context/WindowsProvider"
import AboutPanel from "../AboutPanel"
import usePieceFocus from "@/hooks/usePieceFocus"
import { ZEUMS, rememberSrc } from "@/data/zeums"
import { aboutOf } from "@/data/works"
import clsx from "clsx"
import { FC, useEffect, useState } from "react"
import SeedDropdown from "../SeedDropdown"
import Lines from "../Lines"
import Window, { WindowMenuItem } from "../Window"
import WorkSelector from "../WorkSelector"

type View = "selector" | "work" | "about"

const data = ZEUMS.REMEMBER
const windowKey = WINDOWS.REMEMBER

/** remember.exe: 21 memories, one engine. Each item, and the Seed menu, loads the engine with a seed. */
const RememberWindow: FC = () => {
  const { initialPiece, request } = usePieceRequest(windowKey)
  const seedOf = (id: string) => data.items.find(i => i.id === id)?.seed ?? ""
  const [view, setView] = useState<View>(initialPiece ? "work" : "selector")
  const [activeId, setActiveId] = useState(initialPiece)
  // undefined until a piece or seed is opened; "" is the engine's random seed.
  const [seed, setSeed] = useState(() => initialPiece && seedOf(initialPiece))
  const [seedOpen, setSeedOpen] = useState(false)
  const [refreshCount, setRefreshCount] = useState(0)

  const { iframeRef, focusPiece } = usePieceFocus(windowKey, view === "work")

  const openWork = (id: string) => {
    setActiveId(id)
    setSeed(seedOf(id))
    setView("work")
  }

  useEffect(() => { if (request) openWork(request.pieceId) }, [request])

  const useSeed = (s: string) => {
    // A typed seed is no longer a listed piece, even if it matches one.
    setActiveId(undefined)
    setSeed(s)
    // Reload even when the seed is unchanged, so the piece restarts and takes focus on load.
    setRefreshCount(n => n + 1)
    setView("work")
  }

  const menu: WindowMenuItem[] = [
    { label: "Select Piece", function: () => setView("selector") },
    {
      label: "Seed",
      function: () => setSeedOpen(open => !open),
      component: <SeedDropdown multiline initialSeed={seed ?? ""} onUseSeed={useSeed} seedOpen={seedOpen} setSeedOpen={setSeedOpen} />,
    },
    { label: "Refresh", function: () => setRefreshCount(n => n + 1) },
    { label: "About", function: () => setView("about") },
  ]

  return (
    <Window windowKey={windowKey} aspect={{ ratio: data.ratio }} initPosition={data.position} menu={menu} inset={view !== "selector"} wrapperClassName="bg-windowsPaper">
      <div className={clsx("absolute inset-0 bg-black", view !== "work" && "invisible")}>
        {seed !== undefined && (
          <iframe
            key={`${seed}-${refreshCount}`}
            ref={iframeRef}
            src={rememberSrc(seed)}
            title={data.items.find(i => i.id === activeId)?.title ?? data.title}
            onLoad={focusPiece}
            className="w-full h-full border-0 block"
          />
        )}
      </div>

      {view === "selector" && <WorkSelector works={data.items} selectedId={activeId} onOpen={openWork} />}

      <AboutPanel
        windowKey={windowKey}
        open={view === "about"}
        className="bg-windowsPaper"
        about={<Lines lines={aboutOf(windowKey)} paragraphClassName="mb-4" tabbable={view === "about"} />}
      >
        <button className="classic-button px-2" onClick={() => setView(seed !== undefined ? "work" : "selector")}>
          <span>Go back</span>
        </button>
      </AboutPanel>
    </Window>
  )
}

export default RememberWindow

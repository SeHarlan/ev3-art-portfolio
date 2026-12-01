import { WINDOWS, usePieceRequest } from "@/context/WindowsProvider"
import Window, { WindowMenuItem } from "../Window"
import { INSET_CHROME } from "@/hooks/useDragResize"
import { FC, useEffect, useState } from "react"
import clsx from "clsx"
import WorkSelector from "../WorkSelector"
import { About, PURCHASE_URL, works } from "./obh"

type View = "selector" | "piece" | "about"

const OnBeingHumanWindow: FC = () => {
  const { initialPiece, request } = usePieceRequest(WINDOWS.OBH)
  const [view, setView] = useState<View>(initialPiece ? "piece" : "selector")
  const [activeId, setActiveId] = useState(initialPiece)

  const initPos = {
    x: 200,
    y: 0
  }

  const active = works.find(w => w.id === activeId)
  // The open piece's ratio, else 9:16, plus the 44px action bar each piece page keeps under its art.
  const aspect = { ratio: (view === "piece" && active?.ratio) || 9 / 16, chrome: { w: INSET_CHROME.w, h: INSET_CHROME.h + 44 } }

  const openWork = (id: string) => {
    setActiveId(id)
    setView("piece")
  }

  useEffect(() => { if (request) openWork(request.pieceId) }, [request])

  const menu: WindowMenuItem[] = [
    {
      label: "Select Piece",
      function: () => setView("selector")
    },
    {
      label: "Purchase",
      function: () => window.open(PURCHASE_URL, "_blank", "noopener")
    },
    {
      label: "About",
      function: () => setView("about")
    },
  ]

  return (
    <Window
      windowKey={WINDOWS.OBH}
      aspect={aspect}
      initPosition={initPos}
      menu={menu}
      inset={view !== "selector"}
      wrapperClassName="bg-black"
    >
      <div
        className={clsx(
          "w-full h-full",
          view === "piece" ? "block" : "hidden"
        )}
      >
        {active && (
          <iframe
            key={active.id}
            src={`/obh/${active.id}.html`}
            title={active.title}
            className="w-full h-full block border-0"
          />
        )}
      </div>

      {view === "selector" && (
        <WorkSelector works={works} selectedId={activeId} onOpen={openWork} />
      )}

      <About
        visible={view === "about"}
        onBack={() => setView(active ? "piece" : "selector")}
      />
    </Window>
  )
}

export default OnBeingHumanWindow

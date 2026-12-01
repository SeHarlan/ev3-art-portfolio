import { WINDOWS, usePieceRequest, useWindowsContext } from "@/context/WindowsProvider"
import AboutPanel from "../AboutPanel"
import Window, { WindowMenuItem } from "../Window"
import Lines from "../Lines"
import { aboutOf } from "@/data/works"
import { FC, useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic";
import clsx from "clsx";
import WorkSelector from "../WorkSelector";
import { GP_WORKS } from "@/data/pieces";

const STEV3_3 = dynamic(() => import("../p5/Strakts/STEV3-n3/STEV3-n3"), {
  ssr: false,
}) as any;

const STEV3_2 = dynamic(() => import("../p5/Strakts/STEV3-n2/STEV3-n2"), {
  ssr: false,
}) as any;

const STEV3_1 = dynamic(() => import("../p5/Strakts/STEV3-n1/STEV3-n1"), {
  ssr: false,
}) as any;


type View = "selector" | "sketch" | "about"

const STEV3_Window: FC = () => {
  const { initialPiece, request } = usePieceRequest(WINDOWS.GP)
  const [seed, setSeed] = useState("")
  const [view, setView] = useState<View>(initialPiece ? "sketch" : "selector")
  const [sketchCounter, setSketchCounter] = useState(1)
  const [activeRemix, setActiveRemix] = useState(initialPiece)

  const { activeWindow } = useWindowsContext()
  const isActiveRef = useRef(false)

  useEffect(() => {
    isActiveRef.current = activeWindow === WINDOWS.GP
  }, [activeWindow])


  const initPos = {
    x: 160,
    y: 0
  }


  const openWork = (id: string) => {
    setActiveRemix(id)
    setView("sketch")
  }

  useEffect(() => { if (request) openWork(request.pieceId) }, [request])

  const menu: WindowMenuItem[] = [
    {
      label: "Select Piece",
      function: () => setView("selector")
    },
    {
      label: "Refresh",
      function: () => {
        setSketchCounter((prev) => prev + 1); //just needs to reset state for the component
      },
    },
    {
      label: "About",
      function: () => setView("about")
    },

  ];

  const content = useMemo(() => { 
    switch (activeRemix) {
      case "3":
        return (
          <STEV3_3
            key="STEV3-3"
            className={sketchCounter}
            menuOpen={false}
            seed={seed}
            isActive={isActiveRef}
          />
        );
      case "2":
        return (
          <STEV3_2
            key="STEV3-2"
            className={sketchCounter}
            menuOpen={false}
            seed={seed}
            isActive={isActiveRef}
          />
        );
      case "1":
        return (
          <STEV3_1
            key="STEV3-1"
            className={sketchCounter}
            menuOpen={false}
            seed={seed}
            isActive={isActiveRef}
          />
        );
      default:
        return null;
    }
  }, [activeRemix, sketchCounter, seed, isActiveRef])


  return (
    <Window
      windowKey={WINDOWS.GP}
      // All three pieces draw at 2:3.
      aspect={{ ratio: 2 / 3 }}
      initPosition={initPos}
      menu={menu}
      inset={view !== "selector"}
      wrapperClassName="bg-windowsPaper"
    >
      <div
        className={clsx(
          "w-full h-full duration-200",
          view === "sketch" ? "opacity-100" : "opacity-0"
        )}
      >
        {content}
      </div>

      {view === "selector" && (
        <WorkSelector works={GP_WORKS} selectedId={activeRemix} onOpen={openWork} />
      )}

      <AboutPanel
        windowKey={WINDOWS.GP}
        open={view === "about"}
        about={<Lines lines={aboutOf(WINDOWS.GP)} listClassName="list-disc list-inside" tabbable={view === "about"} />}
      >
        <br />
        <button
          className="classic-button px-2"
          onClick={() => setView(activeRemix ? "sketch" : "selector")}
        >
          <span>Go back</span>
        </button>
      </AboutPanel>
    </Window>
  );
}

export default STEV3_Window;
import { WINDOWS, usePieceRequest, useWindowsContext } from "@/context/WindowsProvider"
import Window, { WindowMenuItem } from "../Window"
import { INSET_CHROME } from "@/hooks/useDragResize"
import { FC, useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic";
import clsx from "clsx";
import Link from "next/link";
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


  // All three pieces draw at 2:3.
  const aspect = { ratio: 2 / 3, chrome: INSET_CHROME }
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
      aspect={aspect}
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

      <div
        className={clsx(
          "p-4 absolute top-0 left-0 h-full w-full overflow-auto",
          view === "about" ? "block" : "hidden"
        )}
      >
        <p className="font-bold">Three Glitch Preludes</p>
        <br />
        <p>“that which blooms in the desert”</p>
        <p>“floating on taken by the tempest”</p>
        <p>“icarus never did fall”</p>
        <br />
        <p>
          Original digital art by{" "}
          <Link
            href="https://x.com/strakts"
            target="_blank"
            className="underline"
          >
            Strakts
          </Link>
          , modified with code by EV3
        </p>
        <br />
        <p>
          The concept for the base images originates from a deliberate isolation
          of abstract, gestural forms. The glitch algorithms then interpret
          their flow and character, sometimes honoring them, sometimes
          deliberately distorting them.
        </p>
        <br />
        <p>
          Each piece begins with a preview of three motifs shown in succession,
          before entering a random flow state where tension rises and falls at
          unpredictable intervals.
        </p>
        <br />
        <p>
          The pieces remain in constant flux, glitched in real-time with
          randomized and interacting parameters. No two viewings are ever
          exactly the same. 
        </p>
        <br />
        <button
          className="classic-button px-2"
          onClick={() => setView(activeRemix ? "sketch" : "selector")}
        >
          <span>Go back</span>
        </button>
      </div>
    </Window>
  );
}

export default STEV3_Window;
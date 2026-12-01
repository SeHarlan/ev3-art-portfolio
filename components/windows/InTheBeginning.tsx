import { WINDOWS, useWindowsContext } from "@/context/WindowsProvider"
import AboutPanel from "../AboutPanel"
import Window, { WindowMenuItem } from "../Window"
import Lines from "../Lines"
import { aboutOf } from "@/data/works"
import { ITB_MINT } from "@/data/windows"
import { FC, useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic";
import SeedDropdown from "../SeedDropdown";
import clsx from "clsx";
const InTheBeginning = dynamic(() => import('../p5/in-the-beginning'), { ssr: false });

const contentOptions = ["sketch", "about"]

const ITBWindow: FC = () => {
  const [seed, setSeed] = useState("")
  const [seedOpen, setSeedOpen] = useState(false)
  const seedOpenRef = useRef(seedOpen)
  const [activeContent, setActiveContent] = useState(0)
  const [sketchCounter, setSketchCounter] = useState(1)

  const { activeWindow } = useWindowsContext()
  const isActiveRef = useRef(false)

  useEffect(() => {
    isActiveRef.current = activeWindow === WINDOWS.ITB
  }, [activeWindow])

  useEffect(() => {
    seedOpenRef.current = seedOpen
  }, [seedOpen])

  const handleDropDown = () => {
    setSeedOpen(prev => !prev)
  }
  
  const initSize = {
    h: 900,
    w: 1600,
  }
  const initPos = {
    x: 60,
    y: 30
  }


  const visit = () => {
    typeof window !== "undefined" &&
      window.open(ITB_MINT, "_blank");
  }

  const useSeed = (s: string) => {
    setSeed(s)
    setActiveContent(0)
  }

  const menu: WindowMenuItem[] = [
    {
      label: "Seed",
      function: handleDropDown,
      component: <SeedDropdown onUseSeed={useSeed} seedOpen={seedOpen} setSeedOpen={setSeedOpen} />,
    },
    {
      label: "Refresh",
      function: () => {
        setSketchCounter(prev => prev + 1) //just needs to reset state for the component
      },
    },
    {
      label: "Mint",
      function: visit
    },
    {
      label: "About",
      function: () => setActiveContent(prev => (prev + 1) % contentOptions.length)
    },
  ]


  return (
    <Window
      windowKey={WINDOWS.ITB}
      initSize={initSize}
      initPosition={initPos}
      menu={menu}
      wrapperClassName="bg-windowsPaper"
    >
      {/* {content} */}
      <div
        className={clsx(
          "w-full h-full duration-200",
          activeContent === 0 ? "opacity-100" : "opacity-0"
        )}
      >
        <InTheBeginning
          className={sketchCounter}
          menuOpen={seedOpenRef}
          seed={seed}
          isActive={isActiveRef}
        />
      </div>

      <AboutPanel
        windowKey={WINDOWS.ITB}
        open={activeContent === 1}
        about={<Lines lines={aboutOf(WINDOWS.ITB)} listClassName="list-disc list-inside" tabbable={activeContent === 1} />}
      >
        <br />
        <button
          className="classic-button px-2"
          onClick={() => setActiveContent(0)}
        >
          <span>Go back</span>
        </button>
      </AboutPanel>
    </Window>
  );
}

export default ITBWindow
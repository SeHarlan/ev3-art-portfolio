import { WINDOWS, useWindowsContext } from "@/context/WindowsProvider"
import AboutPanel from "../AboutPanel"
import Window, { WindowMenuItem } from "../Window"
import Lines from "../Lines"
import { aboutOf } from "@/data/works"
import { FC, ReactNode, use, useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic";
import SeedDropdown from "../SeedDropdown";
import clsx from "clsx";
const Maurer = dynamic(() => import('../p5/Maurer'), { ssr: false });

const contentOptions = ["sketch", "about"]

const MaurerWindow: FC = () => {
  const [seed, setSeed] = useState("")
  const [seedOpen, setSeedOpen] = useState(false)
  const seedOpenRef = useRef(seedOpen)
  const [activeContent, setActiveContent] = useState(0)
  const [sketchCounter, setSketchCounter] = useState(1)

  const { activeWindow } = useWindowsContext()
  const isActiveRef = useRef(false)


  useEffect(() => {
    isActiveRef.current = activeWindow === WINDOWS.MAURER
  }, [activeWindow])


  useEffect(() => {
    seedOpenRef.current = seedOpen
  }, [seedOpen])

  const handleDropDown = () => {
    setSeedOpen(prev => !prev)
  }

  const initSize = {
    h: 800,
    w: 1100,
  }
  const initPos = {
    x: 200,
    y: 80
  }


  const visitVoid = () => {
    typeof window !== "undefined" && window.open("https://exchange.art/editions/73TRBEAjF6LSTwwmyPwyNeMTruNyej99iqh339s1PWdy", "_blank")
  }
  const visitInk = () => { 
    typeof window !== "undefined" && window.open("https://exchange.art/editions/DZizSX75MZRqNtAnk3heJC2U726x3cq7W2VCvb7raJFb", "_blank")
  }
  const visitNeon = () => {
    typeof window !== "undefined" && window.open("https://exchange.art/editions/5YduTApZp1EQYe25xKgf3J2XoqdCQxddHP5wb6RNcVyn", "_blank")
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
      label: "About",
      function: () => setActiveContent(prev => (prev + 1) % contentOptions.length)
    },
    // {
    //   label: "Trade (Void)",
    //   function: visitVoid
    // },
    // {
    //   label: "Trade (Ink)",
    //   function: visitInk
    // },
    // {
    //   label: "Trade (Neon)",
    //   function: visitNeon
    // },
  ]


  return (
    <Window windowKey={WINDOWS.MAURER} initSize={initSize} initPosition={initPos} menu={menu} wrapperClassName="bg-windowsPaper">
      {/* {content} */}
      <div className={clsx("w-full h-full duration-200", activeContent === 0 ? "opacity-100" : "opacity-0")}>
        <Maurer className={sketchCounter} menuOpen={seedOpenRef} seed={seed} isActive={isActiveRef} />
      </div>

      <AboutPanel
        windowKey={WINDOWS.MAURER}
        open={activeContent === 1}
        about={<Lines lines={aboutOf(WINDOWS.MAURER)} listClassName="list-disc list-inside" tabbable={activeContent === 1} />}
      >
        <br />
        <button className="classic-button px-2" onClick={() => setActiveContent(0)}>
          <span>Go back</span>
        </button>
      </AboutPanel>
      
    </Window>
  )
}

export default MaurerWindow
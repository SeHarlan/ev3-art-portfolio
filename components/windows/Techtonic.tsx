import { WINDOWS } from "@/context/WindowsProvider"
import AboutPanel from "../AboutPanel"
import { TECHTONIC_SITE } from "@/data/windows"
import { aboutOf } from "@/data/works"
import usePieceFocus from "@/hooks/usePieceFocus"
import clsx from "clsx"
import { FC, useState } from "react"
import SeedDropdown from "../SeedDropdown"
import Lines from "../Lines"
import Window, { WindowMenuItem } from "../Window"

type View = "site" | "about"

/** The framed site's URL: the plain site for no seed, else the site booted with `?seed=`. */
export const techtonicSrc = (seed: string): string =>
  seed ? `${TECHTONIC_SITE}?seed=${encodeURIComponent(seed)}` : TECHTONIC_SITE

const windowKey = WINDOWS.TECHTONIC

/** Techtonic: the techtonic.ev3.art site in a frame. Seed reloads it with a seed. */
const TechtonicWindow: FC = () => {
  const [view, setView] = useState<View>("site")
  const [seed, setSeed] = useState("")
  const [seedOpen, setSeedOpen] = useState(false)
  const [loadCount, setLoadCount] = useState(0)

  const { iframeRef, focusPiece } = usePieceFocus(windowKey, view === "site")

  const initPos = {
    x: 180,
    y: 40
  }

  const useSeed = (s: string) => {
    setSeed(s)
    // Reload even when the seed is unchanged: the framed site shuffles its own seed, which this src never sees.
    setLoadCount(n => n + 1)
    setView("site")
  }

  const menu: WindowMenuItem[] = [
    {
      label: "Seed",
      function: () => setSeedOpen(open => !open),
      component: <SeedDropdown initialSeed={seed} onUseSeed={useSeed} seedOpen={seedOpen} setSeedOpen={setSeedOpen} />,
    },
    { label: "About", function: () => setView("about") },
  ]

  return (
    <Window windowKey={windowKey} aspect={{ ratio: 4 / 3 }} initPosition={initPos} menu={menu} wrapperClassName="bg-black">
      <div className={clsx("absolute inset-0 bg-black", view !== "site" && "invisible")}>
        <iframe
          // A remount reloads the frame without adding a Back entry to this page, as setting a live frame's src would.
          key={loadCount}
          ref={iframeRef}
          src={techtonicSrc(seed)}
          title="techtonic"
          allow="fullscreen"
          onLoad={focusPiece}
          className="w-full h-full border-0 block"
        />
      </div>

      <AboutPanel
        windowKey={windowKey}
        open={view === "about"}
        className="bg-windowsPaper"
        about={<Lines lines={aboutOf(windowKey)} paragraphClassName="mb-4" tabbable={view === "about"} />}
      >
        <button className="classic-button px-2" onClick={() => setView("site")}>
          <span>Go back</span>
        </button>
      </AboutPanel>
    </Window>
  )
}

export default TechtonicWindow

import { WINDOWS } from "@/context/WindowsProvider"
import usePieceFocus from "@/hooks/usePieceFocus"
import clsx from "clsx"
import { FC, useState } from "react"
import SeedDropdown from "../SeedDropdown"
import Window, { WindowMenuItem } from "../Window"
import { INSET_CHROME } from "@/hooks/useDragResize"

type View = "site" | "about"

const TECHTONIC_SITE = "https://techtonic.ev3.art/"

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

  const aspect = { ratio: 4 / 3, chrome: INSET_CHROME }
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
    <Window windowKey={windowKey} aspect={aspect} initPosition={initPos} menu={menu} wrapperClassName="bg-black">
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

      <div className={clsx("p-4 absolute top-0 left-0 h-full w-full overflow-auto bg-windowsPaper", view === "about" ? "block" : "hidden")}>
        <p className="mb-4">An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time.</p>
        <p className="mb-4">This long-form generative collection has 999 unique pieces, each grown from its own seed. Every piece opens at its snapshot, 33 seconds along its unique path, and keeps evolving from there for as long as you watch.</p>
        <p className="mb-4">View the full standalone app <a href="https://techtonic.ev3.art" target="_blank" rel="noopener noreferrer" className="underline">here</a>.</p>
        <button className="classic-button px-2" onClick={() => setView("site")}>
          <span>Go back</span>
        </button>
      </div>
    </Window>
  )
}

export default TechtonicWindow

// Welcome's copy, typed out by components/windows/Home.tsx.
import { randomArtPick } from "./groups"
import { href, li, Line, p } from "./lines"
import { TECHTONIC_MINT, WINDOWS } from "./windows"

export const contentList: Line[] = [
  p("I am EV3."),
  p("I explore art with code."),
  { ...p("I have recently finished two large projects:"), tight: true },
  li(
    { type: "window", text: "Sk3tch", windowKey: WINDOWS.SK3TCH },
    ", an interactive glitch drawing program. Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit.",
  ),
  li(
    href("Techtonic", TECHTONIC_MINT),
    ", a long-form generative art project that combines pixel and glitch elements with organic movements, ebbing and flowing over time.",
  ),
  p(
    "To explore my full portfolio double click on any of the folders, or ",
    { type: "window", text: "click here", windowKey: randomArtPick },
    " for a random piece.",
  ),
  p(
    "Click ",
    { type: "window", text: "My Computer", windowKey: WINDOWS.SETTINGS },
    " to sort the works into different groupings and change other elements of the site.",
  ),
  { ...p("Enjoy,"), tight: true },
  p("EV3"),
  { type: "links" },
]

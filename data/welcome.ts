// Welcome's copy, typed out by components/windows/Home.tsx.
import { randomArtPick } from "./groups"
import { li, Line, p } from "./lines"
import { WINDOWS } from "./windows"

export const contentList: Line[] = [
  p("Hey there."),
  { ...p("My name is Scott, I go by EV3 online. I’m a creative technologist."), hold: 1800 },
  { ...p("I like to experiment and explore artistic expression with code."), tight: true },
  { ...p("I like falling down random tech rabbit holes and digging around, breaking things and mashing things together."), tight: true, hold: 1600 },
  { ...p("Sometimes I’ll come back up with something worth sharing."), hold: 1800 },
  { ...p("I have recently finished two large projects:"), tight: true },
  li(
    { type: "window", text: "Sk3tch", windowKey: WINDOWS.SK3TCH },
    ", an interactive glitch drawing program. Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit.",
  ),
  li(
    { type: "window", text: "Techtonic", windowKey: WINDOWS.TECHTONIC },
    ", a long-form generative collection. An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time.",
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
  { ...p("Sincerely,"), tight: true },
  p("EV3"),
  { type: "links" },
]

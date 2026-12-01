// Welcome's copy, typed out by components/windows/Home.tsx.
import { randomArtPick } from "./groups"
import { Line, text } from "./lines"
import { TECHTONIC_MINT, WINDOWS } from "./windows"

export const contentList: Line[] = [
  { type: "p", segments: [text("I am EV3.")] },
  { type: "p", segments: [text("I explore art with code.")] },
  { type: "p", segments: [text("I have recently finished two large projects:")], tight: true },
  { type: "li", segments: [
    { type: "window", text: "Sk3tch", windowKey: WINDOWS.SK3TCH },
    text(", an interactive glitch drawing program. Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit."),
  ] },
  { type: "li", segments: [
    { type: "href", text: "Techtonic", href: TECHTONIC_MINT },
    text(", a long-form generative art project that combines pixel and glitch elements with organic movements, ebbing and flowing over time."),
  ] },
  { type: "p", segments: [
    text("To explore my full portfolio double click on any of the folders, or "),
    { type: "window", text: "click here", windowKey: randomArtPick },
    text(" for a random piece."),
  ] },
  { type: "p", segments: [
    text("Click "),
    { type: "window", text: "My Computer", windowKey: WINDOWS.SETTINGS },
    text(" to sort the works into different groupings and change other elements of the site."),
  ] },
  { type: "p", segments: [text("Enjoy,")], tight: true },
  { type: "p", segments: [text("EV3")] },
  { type: "links" },
]

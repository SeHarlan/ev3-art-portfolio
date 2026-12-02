// Rich text as data: Welcome's copy (data/welcome.ts) and every work's About (data/works.ts), rendered
// by components/Lines.tsx and, for agents, as Markdown. No runtime imports, so any data module can use it.
import type { ArtPick } from "./groups"

export type Segment =
  | { type: "text", text: string }
  /** Opens a window, or a random pick, in place. */
  | { type: "window", text: string, windowKey: string | (() => ArtPick) }
  | { type: "href", text: string, href: string }

/**
 * `tight` drops the paragraph's bottom margin; `bold` sets it in bold; `hold` is how many milliseconds
 * Welcome's typing holds on the line's end, cursor blinking, instead of its usual line pause.
 */
export type TextLine = { type: "p" | "li", segments: Segment[], tight?: boolean, bold?: boolean, hold?: number }

export type Line =
  | TextLine
  /** A blank line, as a window's `<br />` between paragraphs. */
  | { type: "br" }
  /** EV3's social links. */
  | { type: "links" }

export const text = (text: string): Segment => ({ type: "text", text })
export const href = (text: string, href: string): Segment => ({ type: "href", text, href })
export const p = (...segments: (Segment | string)[]): TextLine =>
  ({ type: "p", segments: segments.map(s => typeof s === "string" ? text(s) : s) })
export const li = (...segments: (Segment | string)[]): TextLine =>
  ({ type: "li", segments: segments.map(s => typeof s === "string" ? text(s) : s) })
export const br: Line = { type: "br" }

/** A line's plain text; blank for a `br` or links line. */
export const lineText = (line: Line): string =>
  line.type === "p" || line.type === "li" ? line.segments.map(s => s.text).join("") : ""

import clsx from "clsx"
import { FC, ReactNode } from "react"
import { aboutOf } from "../data/works"
import Lines from "./Lines"

/** A window's DOM id stem: its key, lowercased, non-alphanumerics as dashes. */
const idOf = (windowKey: string) => windowKey.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export const titleId = (windowKey: string) => `${idOf(windowKey)}-title`
export const aboutId = (windowKey: string) => `${idOf(windowKey)}-about`
export const detailsId = (windowKey: string) => `${idOf(windowKey)}-details`

interface AboutPanelProps {
  windowKey: string;
  open: boolean;
  /** The open panel's classes beyond its box. */
  className?: string;
  /** The About text's paragraph and list classes (Lines). */
  paragraphClassName?: string;
  listClassName?: string;
  /** Controls (Go back and the like), `hidden` while closed, so nothing focusable hides in the closed panel. */
  children?: ReactNode;
}

/** A window's catalog About, covering its content while open (SCOTT-997). Closed, it's screen-reader-only,
 *  never `display:none`, which agents' snapshots and text extractors drop, and its links leave the Tab
 *  order. The window describes itself by it. */
const AboutPanel: FC<AboutPanelProps> = ({ windowKey, open, className, paragraphClassName, listClassName, children }) => (
  <div
    id={aboutId(windowKey)}
    className={open ? clsx("p-4 absolute top-0 left-0 h-full w-full overflow-auto", className, "block") : "sr-only top-0 left-0"}
  >
    <Lines lines={aboutOf(windowKey)} paragraphClassName={paragraphClassName} listClassName={listClassName} tabbable={open} />
    {open ? children : <div hidden>{children}</div>}
  </div>
)

export default AboutPanel

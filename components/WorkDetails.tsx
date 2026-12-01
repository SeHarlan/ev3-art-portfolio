import { FC, memo } from "react"
import { KIND_LABEL, Work, absoluteUrl, workFacts, workUrl } from "../data/works"
import { aboutId, detailsId } from "./AboutPanel"
import Lines from "./Lines"

interface WorkDetailsProps {
  work: Work;
  /** The work's About too, for a window with no About panel of its own (Sk3tch). */
  withAbout?: boolean;
}

/** A work window's facts, still, media and links, screen-reader-only (SCOTT-997): what agents and
 *  screen readers get that the window shows only as pixels. Links are out of the Tab order. */
const WorkDetails: FC<WorkDetailsProps> = ({ work, withAbout = false }) => (
  // Pinned to the content box's corner, so the 1px box never adds to its scroll size.
  <div id={detailsId(work.windowKey)} className="sr-only top-0 left-0">
    <p>{workFacts(work)}</p>
    {withAbout && <div id={aboutId(work.windowKey)}><Lines lines={work.about} tabbable={false} /></div>}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={absoluteUrl(work.still)} alt={`${work.title} by EV3`} loading="lazy" decoding="async" />
    {work.items.length > 0 && (
      <ul>
        {work.items.map(item => (
          <li key={item.id}>
            {item.url ? <a href={absoluteUrl(item.url)} tabIndex={-1}>{item.title}</a> : item.title}
            {` (${KIND_LABEL[item.kind]})`}
          </li>
        ))}
      </ul>
    )}
    {work.links.length > 0 && (
      <ul>
        {work.links.map(link => (
          <li key={link.url}><a href={link.url} tabIndex={-1}>{`${work.title}: ${link.label}`}</a></li>
        ))}
      </ul>
    )}
    <p><a href={workUrl(work)} tabIndex={-1}>{`${work.title} on ev3.art`}</a></p>
  </div>
)

// Window re-renders on every drag and resize frame; the details never change with it.
export default memo(WorkDetails)

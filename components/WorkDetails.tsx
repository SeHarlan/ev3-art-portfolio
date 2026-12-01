import { FC } from "react"
import { Work, WorkItem, absoluteUrl, workPath } from "../data/works"
import { aboutId, detailsId } from "./AboutPanel"
import Lines from "./Lines"

const KIND_LABEL: Record<WorkItem["kind"], string> = {
  image: "image",
  video: "video",
  html: "HTML piece",
  code: "drawn live with code",
}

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
    <p>{`${work.title} by EV3, ${work.year}. Media: ${work.media.join(", ")}. Experience: ${work.experience}.`}</p>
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
    <p><a href={absoluteUrl(workPath(work))} tabIndex={-1}>{`${work.title} on ev3.art`}</a></p>
  </div>
)

export default WorkDetails

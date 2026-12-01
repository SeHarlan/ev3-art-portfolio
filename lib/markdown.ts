// Markdown for agents (SCOTT-997), from the works catalog and Welcome's copy: each work's page, the home
// page, llms.txt and llms-full.txt. Every catalog URL here is absolute on SITE_URL.
import { Line, Segment } from "../data/lines"
import { contentList } from "../data/welcome"
import { INSTAGRAM_URL, TWITTER_URL } from "../data/windows"
import { SITE_DESCRIPTION, WORKS, Work, WorkItem, absoluteUrl, workByWindowKey, workPath } from "../data/works"

const link = (text: string, url: string) => `[${text}](${url})`

/** A `window` segment links its work's page; one opening a random pick or a non-work window is text. */
const segment = (s: Segment): string => {
  if (s.type === "href") return link(s.text, s.href)
  if (s.type === "window" && typeof s.windowKey === "string") {
    const work = workByWindowKey(s.windowKey)
    if (work) return link(s.text, absoluteUrl(workPath(work)))
  }
  return s.text
}

/** Rich-text lines as Markdown: paragraphs apart, consecutive list items one list. */
export const linesMarkdown = (lines: Line[]): string => {
  const blocks: string[] = []
  let items: string[] = []
  const flush = () => {
    if (items.length) blocks.push(items.join("\n"))
    items = []
  }
  for (const line of lines) {
    if (line.type === "li") {
      items.push(`- ${line.segments.map(segment).join("")}`)
      continue
    }
    flush()
    if (line.type === "p") {
      const text = line.segments.map(segment).join("")
      blocks.push(line.bold ? `**${text}**` : text)
    } else if (line.type === "links") {
      blocks.push(`${link("Instagram", INSTAGRAM_URL)} · ${link("X (Twitter)", TWITTER_URL)}`)
    }
  }
  flush()
  return blocks.join("\n\n")
}

const KIND_LABEL: Record<WorkItem["kind"], string> = {
  image: "image",
  video: "video",
  html: "HTML piece",
  code: "drawn live with code",
}

const facts = (work: Work) =>
  `${work.title} by EV3, ${work.year}. Media: ${work.media.join(", ")}. Experience: ${work.experience}.`

/** A series piece: its name (linked to its file where it has one) and its image. */
const piece = (item: WorkItem) => {
  const name = item.url ? link(item.title, absoluteUrl(item.url)) : item.title
  return `- ${name} (${KIND_LABEL[item.kind]}): ![${item.title}](${absoluteUrl(item.thumb)})`
}

const media = (item: WorkItem) => `- ${link(item.title, absoluteUrl(item.url!))} (${KIND_LABEL[item.kind]})`

/** One work's page as Markdown. */
export const workMarkdown = (work: Work): string => {
  const sections = [
    `# ${work.title}`,
    facts(work),
    `> ${work.description}`,
    `![${work.title} by EV3](${absoluteUrl(work.still)})`,
    "## About",
    linesMarkdown(work.about),
  ]
  if (work.series && work.items.length) sections.push("## Pieces", work.items.map(piece).join("\n"))
  const files = work.series ? [] : work.items.filter(item => item.url)
  if (files.length) sections.push("## Media", files.map(media).join("\n"))
  if (work.links.length) sections.push("## Links", work.links.map(l => `- ${link(l.label, l.url)}`).join("\n"))
  sections.push(`Canonical URL: ${absoluteUrl(workPath(work))}`)
  return sections.join("\n\n") + "\n"
}

/** The home page as Markdown: Welcome's text and every work. */
export const homeMarkdown = (): string => [
  "# EV3",
  linesMarkdown(contentList),
  "## All works",
  WORKS.map(work => {
    const path = workPath(work)
    return `- ${link(work.title, absoluteUrl(path))} (${link("Markdown", absoluteUrl(`${path}.md`))}): ${work.year}, ${work.experience}. ${work.description}`
  }).join("\n"),
  `Canonical URL: ${absoluteUrl("/")}`,
].join("\n\n") + "\n"

/** The llmstxt.org index: H1, summary, then link lists. */
export const llmsTxt = (): string => [
  "# EV3",
  `> I am EV3. I explore art with code. ${SITE_DESCRIPTION}`,
  "## Works",
  WORKS.map(work => `- ${link(work.title, absoluteUrl(`${workPath(work)}.md`))}: ${work.description}`).join("\n"),
  "## About",
  `- ${link("EV3", absoluteUrl("/index.md"))}: Welcome text, social links and every work with its year and experience`,
  "## Optional",
  [
    `- ${link("Full text", absoluteUrl("/llms-full.txt"))}: the home page and every work's page in one file`,
    `- ${link("Sitemap", absoluteUrl("/sitemap.xml"))}: every page with its images and videos`,
  ].join("\n"),
].join("\n\n") + "\n"

/** The home page then every work's page, in one file. */
export const llmsFullTxt = (): string => [homeMarkdown(), ...WORKS.map(workMarkdown)].join("\n---\n\n")

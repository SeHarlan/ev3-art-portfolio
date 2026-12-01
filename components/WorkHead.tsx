// Each page's head, from the works catalog (SCOTT-997): title, description, canonical, Open Graph,
// Twitter, the Markdown alternate and JSON-LD. Every catalog URL here is absolute on SITE_URL.
import Head from "next/head"
import { FC } from "react"
import { SITE_URL, WORKS, Work, WorkItem, absoluteUrl, workPath } from "../data/works"

const PERSON_ID = `${SITE_URL}/#ev3`
const WEBSITE_ID = `${SITE_URL}/#website`

const SITE_DESCRIPTION =
  "Art portfolio of EV3 — generative and interactive works including techtonic, on being human, 3xGP, DUET, ITB, and R3MIX."

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "EV3",
  url: `${SITE_URL}/`,
  jobTitle: "Generative artist",
  sameAs: ["https://x.com/EV3_art", "https://www.instagram.com/ev3_art/"],
  workExample: [{ "@id": "https://techtonic.ev3.art/#techtonic" }],
}

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "EV3",
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  publisher: { "@id": PERSON_ID },
}

const workUrl = (work: Work) => absoluteUrl(workPath(work))

/** The works index on `/`. */
const worksList = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#works`,
  name: "Works",
  numberOfItems: WORKS.length,
  itemListElement: WORKS.map((work, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: work.title,
    url: workUrl(work),
  })),
}

const videoObject = (work: Work, item: WorkItem) => ({
  "@type": "VideoObject",
  name: item.title,
  description: work.description,
  thumbnailUrl: absoluteUrl(item.thumb),
  contentUrl: absoluteUrl(item.url!),
})

const htmlPiece = (item: WorkItem) => ({
  "@type": "MediaObject",
  name: item.title,
  encodingFormat: "text/html",
  contentUrl: absoluteUrl(item.url!),
  thumbnailUrl: absoluteUrl(item.thumb),
})

/** A series piece: its file where it has one, else (a piece drawn live in the window) its thumbnail. */
const seriesPiece = (work: Work, item: WorkItem) => ({
  "@type": "VisualArtwork",
  name: item.title,
  image: absoluteUrl(item.thumb),
  ...(item.url && { url: absoluteUrl(item.url) }),
  creator: { "@id": PERSON_ID },
  isPartOf: { "@id": `${workUrl(work)}#work` },
})

/** One work as a VisualArtwork: its media, series pieces, standalone site and collect links. */
export const visualArtwork = (work: Work) => {
  const ofKind = (kind: WorkItem["kind"]) => work.items.filter(item => item.kind === kind && item.url)
  const images = work.series ? [] : ofKind("image").map(item => absoluteUrl(item.url!))
  const videos = ofKind("video").map(item => videoObject(work, item))
  const pages = ofKind("html").map(htmlPiece)
  const standalone = work.links.filter(link => link.label === "Standalone app").map(link => link.url)
  const collect = work.links.filter(link => link.label !== "Standalone app")
  return {
    "@type": "VisualArtwork",
    "@id": `${workUrl(work)}#work`,
    name: work.title,
    url: workUrl(work),
    description: work.description,
    artform: work.experience === "Fixed" ? "Digital art" : `${work.experience} art`,
    artMedium: work.media.join(", "),
    dateCreated: work.year,
    image: [absoluteUrl(work.still), ...images],
    creator: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(videos.length && { video: videos }),
    ...(pages.length && { associatedMedia: pages }),
    ...(work.series && { hasPart: work.items.map(item => seriesPiece(work, item)) }),
    ...(standalone.length && { sameAs: standalone }),
    ...(collect.length && { offers: collect.map(link => ({ "@type": "Offer", name: link.label, url: link.url })) }),
  }
}

interface PageHeadProps {
  title: string;
  description: string;
  /** Root-relative. */
  path: string;
  /** Root-relative or absolute. */
  image: string;
  /** The page's Markdown version, root-relative. */
  markdownPath: string;
  /** JSON-LD nodes after the Person and WebSite every page carries. */
  graph: object[];
}

const PageHead: FC<PageHeadProps> = ({ title, description, path, image, markdownPath, graph }) => {
  const url = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <link rel="canonical" href={url} />
      <link rel="alternate" type="text/markdown" href={markdownPath} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="EV3" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={imageUrl} />
      <link rel="icon" href="/favicon.ico" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [person, website, ...graph] }),
        }}
      />
    </Head>
  )
}

export const HomeHead: FC = () => (
  <PageHead
    title="EV3"
    description="EV3's Art Portfolio"
    path="/"
    image="/images/big-banner-bg.png"
    markdownPath="/index.md"
    graph={[
      worksList,
      {
        "@type": "Collection",
        "@id": "https://techtonic.ev3.art/#techtonic",
        name: "techtonic",
        url: "https://techtonic.ev3.art/",
        creator: { "@id": PERSON_ID },
      },
    ]}
  />
)

export const WorkHead: FC<{ work: Work }> = ({ work }) => (
  <PageHead
    title={`${work.title} — EV3`}
    description={work.description}
    path={workPath(work)}
    image={work.still}
    markdownPath={`${workPath(work)}.md`}
    graph={[visualArtwork(work)]}
  />
)

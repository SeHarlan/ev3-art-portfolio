// The works catalog (SCOTT-997): one entry per art window, the single source for the windows' About,
// their tags, and every page, head, JSON-LD, Markdown, sitemap and llms file made for search and agents.
import type { Line } from "./lines"
import { br, href, li, p } from "./lines"
import { GP_WORKS, OBH_WORKS, R3MIX_WORKS } from "./pieces"
import { ITB_MINT, OBH_PURCHASE_URL, SK3TCH_SITE, TECHTONIC_MINT, TECHTONIC_SITE, WINDOWS } from "./windows"
import { isGallery, rememberSrc, SOMEDAYS, ZEUMS, ZeumsItem, ZeumsKey } from "./zeums"

export const SITE_URL = "https://www.ev3.art"

/** The site's one-line summary: the WebSite JSON-LD's description and llms.txt's. */
export const SITE_DESCRIPTION =
  "Art portfolio of EV3 — generative and interactive works including techtonic, on being human, 3xGP, DUET, ITB, and R3MIX."

export const MEDIA = ["code", "video", "image", "audio"] as const
export const EXPERIENCES = ["Interactive", "Generative", "Fixed"] as const

/** One piece of a series, or one of a work's own media files. */
export interface WorkItem {
  id: string;
  title: string;
  /** `code`: drawn live in the window, with no file of its own. */
  kind: "image" | "video" | "html" | "code";
  /** The image or video file, or the HTML piece's page: root-relative or absolute. */
  url?: string;
  thumb: string;
}

export interface ExternalLink {
  label: string;
  url: string;
  /** `site`: the work itself, elsewhere (a standalone app); `offer`: where to collect it. */
  kind: "site" | "offer";
}

export interface Work {
  slug: string;
  /** The work's key in WINDOWS, which is also its title. */
  windowKey: string;
  title: string;
  year: string;
  media: typeof MEDIA[number][];
  experience: typeof EXPERIENCES[number];
  /** The About's first sentence, verbatim. */
  description: string;
  about: Line[];
  /** A root-relative image standing for the work. */
  still: string;
  /** Whether `items` are a series' pieces, which the window offers in a selector. */
  series: boolean;
  items: WorkItem[];
  links: ExternalLink[];
}

/** A work's still: a full-size frame of its first piece, captured into public/images/thumbs/. */
const stillPath = (slug: string) => `/images/thumbs/${slug}.jpg`

const zeumsItems = (items: ZeumsItem[]): WorkItem[] => items.map(item => ({
  id: item.id,
  title: item.title,
  kind: item.kind,
  // A remember.exe piece is the engine seeded with its memory.
  url: item.seed !== undefined ? rememberSrc(item.seed) : item.src,
  thumb: item.thumb,
}))

const codeItems = (works: { id: string, title: string, thumb: string }[]): WorkItem[] =>
  works.map(({ id, title, thumb }) => ({ id, title, kind: "code", thumb }))

type Entry = Omit<Work, "title" | "series" | "items" | "links"> & Partial<Pick<Work, "items" | "links">>

/** A zeums entry's catalog fields: its items, and a gallery is a series. */
const zeums = (key: ZeumsKey, entry: Omit<Entry, "windowKey" | "still">): Work => {
  const items = zeumsItems(ZEUMS[key].items)
  return work({ ...entry, windowKey: WINDOWS[key], still: stillPath(entry.slug), items }, isGallery(ZEUMS[key]))
}

const work = (entry: Entry, series = false): Work =>
  ({ title: entry.windowKey, series, items: [], links: [], ...entry })

/** Each About paragraph as its own line, as the zeums windows show them. */
const paragraphs = (...texts: string[]): Line[] => texts.map(t => p(t))

const series = (entry: Entry): Work => work(entry, true)

// In WINDOWS order.
export const WORKS: Work[] = [
  series({
    slug: "3xgp",
    windowKey: WINDOWS.GP,
    year: "2024", media: ["code"], experience: "Generative",
    description: "Original digital art by Strakts, modified with code by EV3",
    about: [
      { ...p("Three Glitch Preludes"), bold: true },
      br,
      ...GP_WORKS.map(w => p(`“${w.title}”`)),
      br,
      p("Original digital art by ", href("Strakts", "https://x.com/strakts"), ", modified with code by EV3"),
      br,
      p("The concept for the base images originates from a deliberate isolation of abstract, gestural forms. The glitch algorithms then interpret their flow and character, sometimes honoring them, sometimes deliberately distorting them."),
      br,
      p("Each piece begins with a preview of three motifs shown in succession, before entering a random flow state where tension rises and falls at unpredictable intervals."),
      br,
      p("The pieces remain in constant flux, glitched in real-time with randomized and interacting parameters. No two viewings are ever exactly the same."),
    ],
    still: stillPath("3xgp"),
    items: codeItems(GP_WORKS),
  }),
  work({
    slug: "duet",
    windowKey: WINDOWS.DUET,
    year: "2023", media: ["code", "audio"], experience: "Interactive",
    description: "DUET is an audio-visual art algorithm.",
    about: [
      p("DUET is an audio-visual art algorithm."),
      br,
      p("Each visual element corresponds to a musical one. Line length determines note value, rhythms correlate with line opacity, and each color palette belongs to a specific musical scale."),
      br,
      p("The arrangement of lines is an exploration and mutation of Epicycloid patterns. Because the lines' placement and distance come from mathematic formulas, more often than not, it leads to repeating patterns in the notes."),
      br,
      p("The line/note patterns combine with rhythms to form endless motifs and melodies generated in real time."),
      br,
      p("Tap the \"Click Me\" button to begin the DUET."),
      li("\"m\" or swipe up/down from the bottom to toggle the menu"),
      li("Space bar or double tap to play/pause"),
      li("\"e\" to play the extended version"),
      li("\"f\" to fast forward"),
      li("\"s\" to save a screenshot"),
      li("\"r\" to replay"),
      li("\"n\" to generate a new DUET"),
    ],
    still: "/images/thumbs/duet.jpg",
  }),
  work({
    slug: "its-just-noise",
    windowKey: WINDOWS.NOISE,
    year: "2023", media: ["code"], experience: "Generative",
    description: "“it's just noise” started as a personal challenge to make a long-form algorithm in under 100 lines of code.",
    about: [
      p("“it's just noise” started as a personal challenge to make a long-form algorithm in under 100 lines of code."),
      br,
      p("This constraint meant that I had to rely on basic building blocks, mainly multiple layers of Perlin noise (known as domain warping) with some simple trigonometric functions for extra variation."),
      p("As I got serious about fine-tuning and adding additional functionality like “banner mode” it ended up at around 200 lines of code, so not quite my original goal, but I'm gonna say it still qualifies as code minimalism ¯\\_(ツ)_/¯"),
      br,
      p("Please enjoy and remember, it's just noise."),
      li("Press \"s\" to download the current output"),
      li("Press \"b\" to re-generate in a banner aspect ratio"),
      li("Press \"n\" to generate brand new noise"),
    ],
    still: "/images/thumbs/its-just-noise.jpg",
  }),
  work({
    slug: "itb",
    windowKey: WINDOWS.ITB,
    year: "2024", media: ["code"], experience: "Interactive",
    description: "\"in the beginning\" is interactive generative art that explores the metaphysical conflict of beauty and chaos.",
    about: [
      p("\"in the beginning\" is interactive generative art that explores the metaphysical conflict of beauty and chaos."),
      p("It's a simulation of primordial soup with imposed order and simple environmental rules."),
      br,
      p("From this arises two conflicting organic elements."),
      p("Each fighting for space, each spontaneously arising out of the other, each able to be molded by the viewer."),
      br,
      p("Both are finely tuned to balance each other and maintain the pieces form."),
      p("This form constantly shifts and grows around its initial momentum as well as the viewers modifications."),
      br,
      li("drag the mouse to introduce new organic material"),
      li("Hold \"e\" and drag the mouse to erase organic material"),
      li("Press \"k\" to enter kill mode"),
    ],
    still: "/images/thumbs/itb.jpg",
    links: [{ label: "Mint", url: ITB_MINT, kind: "offer" }],
  }),
  series({
    slug: "r3mix",
    windowKey: WINDOWS.R3MIX,
    year: "2024", media: ["code"], experience: "Generative",
    description: "R3MIX is a series of glitch studies.",
    about: [
      p("R3MIX is a series of glitch studies. Existing still art reimagined with constantly evolving movement."),
      br,
      p("Press \"c\" to clear the glitch effects and view the original piece"),
      br,
      p("Current R3MIX pieces:"),
      li("\"dithered sky #11\" by ", href("Rez", "https://x.com/Rez_inProgress")),
      li("\"DEGEN DOLLAR\" by ", href("degen poet", "https://x.com/solanapoet")),
      li("\"Seeing Beyond this Moment\" by ", href("culturehacker", "https://x.com/culturehacker")),
      li("\"7 Years of Abundance\" by ", href("MEK", "https://x.com/michaelmicasso")),
      li("\"Frame #35\" by ", href("Derech", "https://x.com/IDerech")),
      li("\"The Monitor\" by ", href("EmpressTrash", "https://x.com/EmpressTrash")),
      li("\"In Bloom\" by ", href("Strakts", "https://x.com/strakts")),
    ],
    still: stillPath("r3mix"),
    items: codeItems(R3MIX_WORKS),
  }),
  work({
    slug: "maurer-expanse",
    windowKey: WINDOWS.MAURER,
    year: "2023", media: ["code"], experience: "Interactive",
    description: "The Maurer Expanse is an infinite space filled with every possible iteration of a Maurer Rose.",
    about: [
      p("The Maurer Expanse is an infinite space filled with every possible iteration of a Maurer Rose."),
      br,
      p("This interactive, generative art is meant to encourage exploration and appreciation of the vast variety and beauty that can emerge from a simple algorithm."),
      br,
      p("Every time you view the piece, you are dropped into a new location with different parameters. Once there, you can control the coordinates and parameters to view any other part of the Maurer Expanse."),
      br,
      p("There are three versions, each with a distinct color palette and increasing rarity/decreasing supply. Void, Ink, and Neon"),
      br,
      p("Press \"m\" or swipe in from the top right to view a navigation menu."),
    ],
    still: "/images/thumbs/maurer-expanse.jpg",
  }),
  work({
    slug: "some-days",
    windowKey: WINDOWS.SOMEDAYS,
    year: "2024", media: ["video"], experience: "Fixed",
    description: "An original poem accompanied by a visual performance modified with code.",
    about: paragraphs("An original poem accompanied by a visual performance modified with code."),
    still: "/images/thumbs/some-days.jpg",
    items: zeumsItems(SOMEDAYS.items),
  }),
  work({
    slug: "techtonic",
    windowKey: WINDOWS.TECHTONIC,
    year: "2026", media: ["code"], experience: "Generative",
    description: "An exploration of pixels and natural movement.",
    about: [
      p("An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time."),
      p("This long-form generative collection has 999 unique pieces, each grown from its own seed. Every piece opens at its snapshot, 33 seconds along its unique path, and keeps evolving from there for as long as you watch."),
      p("View the full standalone app ", href("here", "https://techtonic.ev3.art"), "."),
    ],
    still: "/images/thumbs/techtonic.jpg",
    links: [{ label: "Standalone app", url: TECHTONIC_SITE, kind: "site" }, { label: "Mint", url: TECHTONIC_MINT, kind: "offer" }],
  }),
  series({
    slug: "on-being-human",
    windowKey: WINDOWS.OBH,
    year: "2026", media: ["code"], experience: "Generative",
    description: "A series of personal photographs glitched to enshrine the emotions and moments they hold.",
    about: [
      { ...p("on being human"), bold: true },
      br,
      p("A series of personal photographs glitched to enshrine the emotions and moments they hold."),
      br,
      ...OBH_WORKS.map(w => p(w.title)),
    ],
    still: stillPath("on-being-human"),
    // Each piece is the baked page its ETH token's animation_url points to, vendored in public/obh/.
    items: OBH_WORKS.map(({ id, title, thumb }) => ({ id, title, kind: "html", url: `/obh/${id}.html`, thumb })),
    links: [{ label: "Purchase", url: OBH_PURCHASE_URL, kind: "offer" }],
  }),
  work({
    slug: "sk3tch",
    windowKey: WINDOWS.SK3TCH,
    year: "2026", media: ["code"], experience: "Interactive",
    description: "An interactive glitchy painting app by EV3",
    about: paragraphs(
      "An interactive glitchy painting app by EV3",
      "Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit.",
    ),
    still: "/images/thumbs/sk3tch.jpg",
    links: [{ label: "Standalone app", url: SK3TCH_SITE, kind: "site" }],
  }),
  zeums("CEASEFIRE", {
    slug: "ceasefire",
    year: "2025", media: ["video"], experience: "Fixed",
    description: "A collaborative piece formed from conversations between EV3 and Celestial Body.",
    about: paragraphs(
      "A collaborative piece formed from conversations between EV3 and Celestial Body.",
      "It pays homage to the photography of Samar Abu Elouf and the poetry of Refaat Alareer, woven with original poetry, settler map data and repeated glitch and distortion work.",
      "All proceeds went to Islamic Relief USA and the Palestine Children's Relief Fund.",
    ),
  }),
  zeums("REMEMBER", {
    slug: "remember-exe",
    year: "2025", media: ["code"], experience: "Interactive",
    description: "Interactive glitch artwork generated from real memories: friends and community members wrote down personal memories, and each one seeds the remember algorithm, locking it to its own output.",
    about: paragraphs(
      "Interactive glitch artwork generated from real memories: friends and community members wrote down personal memories, and each one seeds the remember algorithm, locking it to its own output.",
      "Press c, f, g or r to toggle clear, feedback, glitch loop and reverse, s to save a screen capture, left/right to cycle sister remembrances and up/down to change the pixel size.",
      "Use Seed to render any memory of your own.",
    ),
  }),
  zeums("SEASONS", {
    slug: "s34s0ns",
    year: "2025", media: ["image"], experience: "Fixed",
    description: "A series of landscape photos taken over a year, \"glitched\" and transformed with a custom coded program.",
    about: paragraphs(
      "A series of landscape photos taken over a year, \"glitched\" and transformed with a custom coded program.",
    ),
  }),
  zeums("ISAAC", {
    slug: "exaltation-of-isaac",
    year: "2025", media: ["video"], experience: "Fixed",
    description: "Completed during the Primavera Digitale residency and exhibited in Florence, Italy.",
    about: paragraphs(
      "Completed during the Primavera Digitale residency and exhibited in Florence, Italy.",
      "It explores two interpretations of the biblical sacrifice of Isaac, one cynical and one inspiring, each exalting him as a willing sacrifice and foreshadowing Christ.",
      "Made with GLSL shaders and TouchDesigner, using elements from the painting \"The Sacrifice of Isaac\" by Valdés Leal.",
    ),
  }),
  zeums("PROGRESS", {
    slug: "progress",
    year: "2023", media: ["code"], experience: "Interactive",
    description: "Blocks try to maintain order by erasing the color, all the while experiencing entropy themselves.",
    about: paragraphs(
      "Blocks try to maintain order by erasing the color, all the while experiencing entropy themselves.",
      "Click or tap to introduce more color, and press \"n\" or swipe across the screen to start over.",
    ),
  }),
  zeums("SINGLEPATH", {
    slug: "a-single-path",
    year: "2023", media: ["image"], experience: "Fixed",
    description: "\"How many stories can you tell with a single line?\"",
    about: paragraphs(
      "\"How many stories can you tell with a single line?\"",
      "A code art study on detail and constrained composition, made entirely with code.",
    ),
  }),
  zeums("TERRA", {
    slug: "t3rra",
    year: "2023", media: ["image", "video"], experience: "Fixed",
    description: "Images and videos made with custom trained and modified GAN models, a precursor of text-to-image generators like Midjourney.",
    about: paragraphs(
      "Images and videos made with custom trained and modified GAN models, a precursor of text-to-image generators like Midjourney.",
      "One model learned textures such as stone, wood and fabric, another surreal and abstract art; the two were meshed together, and thousands of their images were curated into this collection.",
    ),
  }),
  zeums("FLOWER", {
    slug: "a-flower-blooms-in-autumn",
    year: "2022", media: ["video", "audio"], experience: "Fixed",
    description: "An original short composition, written, recorded, mixed and mastered in a home studio, paired with generative video.",
    about: paragraphs(
      "An original short composition, written, recorded, mixed and mastered in a home studio, paired with generative video.",
      "The visuals blend two StyleGAN2 models trained on abstract and surreal art, curated to each section of the music and finished with added textures, lighting and framing.",
    ),
  }),
  zeums("TUNEOUT", {
    slug: "tune-out",
    year: "2022", media: ["video", "audio"], experience: "Fixed",
    description: "Original musical compositions looped and paired with GAN generated videos.",
    about: paragraphs(
      "Original musical compositions looped and paired with GAN generated videos.",
    ),
  }),
]

export const workBySlug = (slug: string): Work | undefined => WORKS.find(w => w.slug === slug)

export const workByWindowKey = (windowKey: string): Work | undefined => WORKS.find(w => w.windowKey === windowKey)

/** A root-relative path on the canonical host; an absolute URL as it is. */
export const absoluteUrl = (path: string): string => /^https?:\/\//.test(path) ? path : SITE_URL + path

/** The work's page, root-relative. */
export const workPath = (work: Work): string => `/work/${work.slug}`

/** The work's page on the canonical host. */
export const workUrl = (work: Work): string => absoluteUrl(workPath(work))

/** How an item reads after its title, in the details block and the Markdown. */
export const KIND_LABEL: Record<WorkItem["kind"], string> = {
  image: "image",
  video: "video",
  html: "HTML piece",
  code: "drawn live with code",
}

/** The work's facts in a sentence, in the details block and the Markdown. */
export const workFacts = (work: Work): string =>
  `${work.title} by EV3, ${work.year}. Media: ${work.media.join(", ")}. Experience: ${work.experience}.`

/** A window's work page, root-relative; none for a window outside the catalog. */
export const workPathOf = (windowKey: string): string | undefined => {
  const work = workByWindowKey(windowKey)
  return work && workPath(work)
}

/** A window's About lines; none for a window outside the catalog. */
export const aboutOf = (windowKey: string): Line[] => workByWindowKey(windowKey)?.about ?? []

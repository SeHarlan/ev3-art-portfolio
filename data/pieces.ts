// The pieces of each multi-piece window, for the random pick (SCOTT-1057). The component windows' lists
// live here rather than in their components, which pull in p5 through next/dynamic.
import type { Work } from "../components/WorkSelector";
import { WINDOWS } from "./windows";
import { isGallery, ZEUMS, ZeumsKey } from "./zeums";

export const R3MIX_WORKS: Work[] = [
  { id: "dithered_sky", title: "dithered sky 11", thumb: "/images/thumbs/rmx-dithered-sky.jpg", ratio: 2 / 3 },
  { id: "degen_dollar", title: "DEGEN DOLLAR", thumb: "/images/thumbs/rmx-degen-dollar.jpg", ratio: 4000 / 1789 },
  { id: "seeing-beyond", title: "Seeing Beyond this Moment", thumb: "/images/thumbs/rmx-seeing-beyond.jpg", ratio: 2997 / 5338 },
  { id: "7_years", title: "7 years", thumb: "/images/thumbs/rmx-7-years.jpg", ratio: 1800 / 2100 },
  { id: "frame35", title: "Frame #35", thumb: "/images/thumbs/rmx-frame35.jpg", ratio: 1185 / 1080 },
  { id: "the-monitor", title: "The Monitor", thumb: "/images/thumbs/rmx-the-monitor.jpg", ratio: 1 },
  { id: "bloom", title: "In Bloom", thumb: "/images/thumbs/rmx-bloom.jpg", ratio: 1 },
]

export const GP_WORKS: Work[] = [
  { id: "1", title: "that which blooms in the desert", thumb: "/images/thumbs/3xgp-1.jpg" },
  { id: "2", title: "floating on taken by the tempest", thumb: "/images/thumbs/3xgp-2.jpg" },
  { id: "3", title: "icarus never did fall", thumb: "/images/thumbs/3xgp-3.jpg" },
]

// Each piece is the baked page its ETH token's animation_url points to, vendored in public/obh/.
export const OBH_WORKS: Work[] = [
  { id: "a", title: "A: there must be something", thumb: "/images/thumbs/obh-a.jpg", ratio: 9 / 16 },
  { id: "b", title: "B: there is nothing else", thumb: "/images/thumbs/obh-b.jpg", ratio: 9 / 16 },
  { id: "c", title: "C: was it all a dream", thumb: "/images/thumbs/obh-c.jpg", ratio: 16 / 9 },
  { id: "d", title: "D: the abyss gazes back", thumb: "/images/thumbs/obh-d.jpg", ratio: 9 / 16 },
  { id: "e", title: "E: something was found", thumb: "/images/thumbs/obh-e.jpg", ratio: 9 / 16 },
]

const ids = (works: { id: string }[]) => works.map(work => work.id)

/** Piece ids by window name, for each window with more than one piece. */
export const PIECES: Record<string, string[]> = {
  [WINDOWS.R3MIX]: ids(R3MIX_WORKS),
  [WINDOWS.GP]: ids(GP_WORKS),
  [WINDOWS.OBH]: ids(OBH_WORKS),
  // The zeums galleries, remember.exe among them.
  ...Object.fromEntries((Object.keys(ZEUMS) as ZeumsKey[])
    .filter(key => isGallery(ZEUMS[key]))
    .map(key => [WINDOWS[key], ids(ZEUMS[key].items)])),
}

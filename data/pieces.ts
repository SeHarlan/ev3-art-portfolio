// The pieces of each multi-piece window, for the random pick (SCOTT-1057). R3MIX's and 3xGP's lists
// live here rather than in their components, which pull in p5 through next/dynamic.
import type { Work } from "../components/WorkSelector";
import { works as OBH_WORKS } from "../components/windows/obh";
import { WINDOWS } from "./windows";
import { ZEUMS, ZeumsKey } from "./zeums";

export const R3MIX_WORKS: Work[] = [
  { id: "dithered_sky", title: "dithered sky 11", thumb: "/images/thumbs/rmx-dithered-sky.jpg" },
  { id: "degen_dollar", title: "DEGEN DOLLAR", thumb: "/images/thumbs/rmx-degen-dollar.jpg" },
  { id: "seeing-beyond", title: "Seeing Beyond this Moment", thumb: "/images/thumbs/rmx-seeing-beyond.jpg" },
  { id: "7_years", title: "7 years", thumb: "/images/thumbs/rmx-7-years.jpg" },
  { id: "frame35", title: "Frame #35", thumb: "/images/thumbs/rmx-frame35.jpg" },
  { id: "the-monitor", title: "The Monitor", thumb: "/images/thumbs/rmx-the-monitor.jpg" },
  { id: "bloom", title: "In Bloom", thumb: "/images/thumbs/rmx-bloom.jpg" },
]

export const GP_WORKS: Work[] = [
  { id: "1", title: "that which blooms in the desert", thumb: "/images/thumbs/3xgp-1.jpg" },
  { id: "2", title: "floating on taken by the tempest", thumb: "/images/thumbs/3xgp-2.jpg" },
  { id: "3", title: "icarus never did fall", thumb: "/images/thumbs/3xgp-3.jpg" },
]

const ids = (works: { id: string }[]) => works.map(work => work.id)

/** Piece ids by window name, for each window with more than one piece. */
export const PIECES: Record<string, string[]> = {
  [WINDOWS.R3MIX]: ids(R3MIX_WORKS),
  [WINDOWS.GP]: ids(GP_WORKS),
  [WINDOWS.OBH]: ids(OBH_WORKS),
  // The zeums galleries, remember.exe among them.
  ...Object.fromEntries((Object.keys(ZEUMS) as ZeumsKey[])
    .filter(key => ZEUMS[key].items.length > 1)
    .map(key => [WINDOWS[key], ids(ZEUMS[key].items)])),
}

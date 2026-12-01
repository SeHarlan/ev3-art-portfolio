import clsx from "clsx";
import { FC, ReactElement, useEffect, useState } from "react";
import { useThemeContext } from "../context/ThemeProvider";
import { iconKindClass } from "../data/groups";

// Art icons under the one-bit palettes (SCOTT-1067): an 8×8 ordered (Bayer)
// dither drawn on a canvas at device pixels, so a 2× screen gets 1-device-px
// dots, which the SVG filter can't (Chrome rasterizes feImage per CSS px).
// The SVG filter (components/IconFilters.tsx) shows until the canvas is ready.

// Bayer matrix of size n, built up from 2×2.
const bayer = (n: number): number[][] => {
  if (n === 1) return [[0]]
  const half = bayer(n / 2)
  return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) =>
    4 * half[y % (n / 2)][x % (n / 2)] + [[0, 2], [3, 1]][Math.floor(y / (n / 2))][Math.floor(x / (n / 2))]))
}
// Thresholds (v + 0.5) / 64, row by row.
const THRESHOLDS = bayer(8).flat().map(v => (v + 0.5) / 64)

interface Dithered {
  url: string;
  /** CSS px; the image itself is these times the device pixel ratio. */
  width: number;
  height: number;
}

const loadImage = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = src
})

/** `box` CSS px square: with `fill`, the image is contained in the whole box (object-contain);
    without, it keeps its natural size, capped at the box, and the output is its own size. */
const dither = async (src: string, box: number, fill: boolean, dpr: number): Promise<Dithered> => {
  const img = await loadImage(src)
  const fit = Math.min(box / img.naturalWidth, box / img.naturalHeight)
  const scale = fill ? fit : Math.min(1, fit)
  const width = fill ? box : Math.round(img.naturalWidth * scale)
  const height = fill ? box : Math.round(img.naturalHeight * scale)
  const w = Math.round(width * dpr), h = Math.round(height * dpr)
  // The image's device size, centered on whole device pixels.
  const dw = fill ? Math.round(img.naturalWidth * scale * dpr) : w
  const dh = fill ? Math.round(img.naturalHeight * scale * dpr) : h

  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("no 2d context")
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(img, Math.floor((w - dw) / 2), Math.floor((h - dh) / 2), dw, dh)
  const pixels = ctx.getImageData(0, 0, w, h)
  const data = pixels.data
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4
      if (data[o + 3] < 128) {
        data[o + 3] = 0
        continue
      }
      const luma = (0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255
      const v = luma > THRESHOLDS[(y % 8) * 8 + (x % 8)] ? 255 : 0
      data[o] = data[o + 1] = data[o + 2] = v
      data[o + 3] = 255
    }
  }
  ctx.putImageData(pixels, 0, 0)
  return { url: canvas.toDataURL(), width, height }
}

// One dither per icon, size and pixel ratio; the taskbar and title bars re-render often.
const cache = new Map<string, Promise<Dithered>>()
const ditherCached = (key: string, ...args: Parameters<typeof dither>) => {
  let result = cache.get(key)
  if (!result) {
    result = dither(...args)
    result.catch(() => cache.delete(key))
    cache.set(key, result)
  }
  return result
}

/** The device pixel ratio, kept current across zoom and moves between screens. */
const useDevicePixelRatio = () => {
  const [dpr, setDpr] = useState(1)
  useEffect(() => {
    let query: MediaQueryList | undefined
    const update = () => {
      query?.removeEventListener("change", update)
      setDpr(window.devicePixelRatio || 1)
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      query.addEventListener("change", update)
    }
    update()
    return () => query?.removeEventListener("change", update)
  }, [])
  return dpr
}

const useDitheredIcon = (src: string, box: number, fill: boolean): Dithered | null => {
  const { theme } = useThemeContext()
  const dpr = useDevicePixelRatio()
  const active = theme.startsWith("bw") && iconKindClass(src) === "ev3-icon-art"
  const key = `${src}|${box}|${fill}|${dpr}`
  const [result, setResult] = useState<{ key: string, value: Dithered } | null>(null)

  useEffect(() => {
    if (!active) return
    let live = true
    ditherCached(key, src, box, fill, dpr)
      .then(value => { if (live) setResult({ key, value }) })
      .catch(() => {})
    return () => { live = false }
  }, [active, key, src, box, fill, dpr])

  return active && result?.key === key ? result.value : null
}

interface Props {
  src: string;
  /** The icon's box, CSS px square. */
  box: number;
  /** Contain the image in the whole box (true), or keep its natural size capped at the box. */
  fill?: boolean;
  className?: string;
  /** The icon as it renders otherwise, and until the dither is ready. */
  children: ReactElement;
}

/** An icon that, for art under the one-bit palettes, swaps to its canvas dither. */
const DitheredIcon: FC<Props> = ({ src, box, fill = true, className, children }) => {
  const dithered = useDitheredIcon(src, box, fill)
  if (!dithered) return children
  return (
    <img src={dithered.url} width={dithered.width} height={dithered.height} alt="" draggable={false}
      className={clsx("ev3-icon-dithered", className)} />
  )
}

export default DitheredIcon

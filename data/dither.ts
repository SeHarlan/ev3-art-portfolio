// The per-pixel pass of the art icon dither (SCOTT-1067, components/DitheredIcon.tsx):
// an 8×8 ordered (Bayer) dither to pure black and white, pure so node tests can run it.

/** Rec. 709 luma weights for R, G, B, shared with the SVG dither in components/IconFilters.tsx. */
export const LUMA_WEIGHTS = [0.2126, 0.7152, 0.0722] as const

/** Bayer matrix of size n (a power of 2), built up from 2×2. */
export const bayer = (n: number): number[][] => {
  if (n === 1) return [[0]]
  const half = bayer(n / 2)
  return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) =>
    4 * half[y % (n / 2)][x % (n / 2)] + [[0, 2], [3, 1]][Math.floor(y / (n / 2))][Math.floor(x / (n / 2))]))
}
/** The 8×8 Bayer thresholds (v + 0.5) / 64, row by row; the wallpaper's output pass uses the same. */
export const THRESHOLDS = bayer(8).flat().map(v => (v + 0.5) / 64)

/** Dithers RGBA pixels (`width` × `height`, as from `getImageData`) in place: alpha under 128
    becomes transparent, the rest opaque #000 or #fff by luma against the 8×8 Bayer cell. */
export const ditherPixels = (data: Uint8ClampedArray, width: number, height: number): void => {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4
      if (data[o + 3] < 128) {
        data[o + 3] = 0
        continue
      }
      const luma = (LUMA_WEIGHTS[0] * data[o] + LUMA_WEIGHTS[1] * data[o + 1] + LUMA_WEIGHTS[2] * data[o + 2]) / 255
      const v = luma > THRESHOLDS[(y % 8) * 8 + (x % 8)] ? 255 : 0
      data[o] = data[o + 1] = data[o + 2] = v
      data[o + 3] = 255
    }
  }
}

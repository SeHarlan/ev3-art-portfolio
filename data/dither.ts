// The per-pixel pass of the art icon dither (SCOTT-1067, components/DitheredIcon.tsx):
// an 8×8 ordered (Bayer) dither to pure black and white, pure so node tests can run it.

// Bayer matrix of size n, built up from 2×2.
const bayer = (n: number): number[][] => {
  if (n === 1) return [[0]]
  const half = bayer(n / 2)
  return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) =>
    4 * half[y % (n / 2)][x % (n / 2)] + [[0, 2], [3, 1]][Math.floor(y / (n / 2))][Math.floor(x / (n / 2))]))
}
// Thresholds (v + 0.5) / 64, row by row.
const THRESHOLDS = bayer(8).flat().map(v => (v + 0.5) / 64)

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
      const luma = (0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255
      const v = luma > THRESHOLDS[(y % 8) * 8 + (x % 8)] ? 255 : 0
      data[o] = data[o + 1] = data[o + 2] = v
      data[o + 3] = 255
    }
  }
}

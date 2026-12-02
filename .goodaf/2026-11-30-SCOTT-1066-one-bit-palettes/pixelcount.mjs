// Acceptance check 2: every unmasked pixel of a screenshot is #000000 or #ffffff.
// Usage: node pixelcount.mjs <png> <mask.json>
// mask.json: { "scale": <device pixel ratio>, "rects": [[x, y, w, h], ...] } in CSS px,
// the boxes of raster images and artwork left out of the count.
import sharp from "sharp"
import { readFileSync } from "node:fs"

const [pngPath, maskPath] = process.argv.slice(2)
if (!pngPath || !maskPath) {
  console.error("usage: node pixelcount.mjs <png> <mask.json>")
  process.exit(2)
}
const mask = JSON.parse(readFileSync(maskPath, "utf8"))
const scale = mask.scale ?? 1

const { data, info } = await sharp(pngPath).raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info

// Masked device pixels, each rect grown outward to whole pixels so a scaled
// image's blended edge pixels count as masked too.
const masked = new Uint8Array(width * height)
for (const [x, y, w, h] of mask.rects) {
  const x0 = Math.max(0, Math.floor(x * scale)), y0 = Math.max(0, Math.floor(y * scale))
  const x1 = Math.min(width, Math.ceil((x + w) * scale)), y1 = Math.min(height, Math.ceil((y + h) * scale))
  for (let py = y0; py < y1; py++) masked.fill(1, py * width + x0, py * width + Math.max(x0, x1))
}

const hex = (n) => n.toString(16).padStart(2, "0")
const found = new Map()
let counted = 0
for (let i = 0; i < width * height; i++) {
  if (masked[i]) continue
  counted++
  const o = i * channels
  const color = `#${hex(data[o])}${hex(data[o + 1])}${hex(data[o + 2])}`
  const entry = found.get(color)
  if (entry) entry.count++
  else found.set(color, { count: 1, x: i % width, y: Math.floor(i / width) })
}

const allowed = new Set(["#000000", "#ffffff"])
const others = [...found].filter(([c]) => !allowed.has(c)).sort((a, b) => b[1].count - a[1].count)
console.log(`${pngPath}: ${width}x${height} @${scale}x, ${counted} pixels counted, ${width * height - counted} masked`)
if (others.length === 0) {
  console.log(`colors: ${[...found.keys()].sort().join(" ")}`)
  process.exit(0)
}
console.log(`colors: ${[...found.keys()].length} distinct, ${others.length} not one-bit`)
for (const [color, { count, x, y }] of others.slice(0, 25)) {
  console.log(`  ${color} ×${count}, e.g. device (${x}, ${y}) = css (${(x / scale).toFixed(1)}, ${(y / scale).toFixed(1)})`)
}
if (others.length > 25) console.log(`  … ${others.length - 25} more`)
process.exit(1)

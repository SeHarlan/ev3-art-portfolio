// Counts the icon pixels of a capture.mjs screenshot (SCOTT-1067).
// Usage: node pixelcount.mjs <png> <mask.json> [--gray | --against <other png>]
//   default: every icon pixel is #000000 or #ffffff (the one-bit palettes)
//   --gray: every icon pixel has R = G = B (Monochrome)
//   --against: every icon pixel equals the other screenshot's (Classic and Standard against main)
// mask.json: { "scale": <device pixel ratio>, "cells": [[x, y], ...] }, the CSS
// pixels where an icon is topmost; each covers scale × scale device pixels.
import sharp from "sharp"
import { readFileSync } from "node:fs"

const [pngPath, maskPath, flag, otherPath] = process.argv.slice(2)
if (!pngPath || !maskPath || (flag === "--against" && !otherPath)) {
  console.error("usage: node pixelcount.mjs <png> <mask.json> [--gray | --against <other png>]")
  process.exit(2)
}
const mask = JSON.parse(readFileSync(maskPath, "utf8"))
const scale = mask.scale ?? 1
const read = (path) => sharp(path).raw().toBuffer({ resolveWithObject: true })
const { data, info } = await read(pngPath)
const other = flag === "--against" ? await read(otherPath) : null
const { width, channels } = info

const hex = (n) => n.toString(16).padStart(2, "0")
const colorAt = (buf, o) => `#${hex(buf[o])}${hex(buf[o + 1])}${hex(buf[o + 2])}`
const ok = flag === "--gray"
  ? (o) => data[o] === data[o + 1] && data[o + 1] === data[o + 2]
  : other
    ? (o) => data[o] === other.data[o] && data[o + 1] === other.data[o + 1] && data[o + 2] === other.data[o + 2]
    : (o) => { const c = colorAt(data, o); return c === "#000000" || c === "#ffffff" }

const found = new Map(), bad = new Map()
let counted = 0
for (const [cx, cy] of mask.cells) {
  for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
    const x = cx * scale + dx, y = cy * scale + dy
    const o = (y * width + x) * channels
    counted++
    const color = colorAt(data, o)
    found.set(color, (found.get(color) ?? 0) + 1)
    if (!ok(o)) {
      const key = other ? `${color} (main ${colorAt(other.data, o)})` : color
      const entry = bad.get(key)
      if (entry) entry.count++
      else bad.set(key, { count: 1, x, y })
    }
  }
}

console.log(`${pngPath}: @${scale}x, ${counted} icon pixels counted, ${found.size} distinct colors`)
if (bad.size === 0) {
  if (found.size <= 8) console.log(`colors: ${[...found.keys()].sort().join(" ")}`)
  process.exit(0)
}
const others = [...bad].sort((a, b) => b[1].count - a[1].count)
console.log(`${others.length} failing colors, ${others.reduce((n, [, e]) => n + e.count, 0)} pixels`)
for (const [color, { count, x, y }] of others.slice(0, 15)) {
  console.log(`  ${color} ×${count}, e.g. device (${x}, ${y}) = css (${(x / scale).toFixed(1)}, ${(y / scale).toFixed(1)})`)
}
process.exit(1)

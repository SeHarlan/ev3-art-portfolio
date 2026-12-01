import { FC } from "react";
import { bayer, LUMA_WEIGHTS } from "../data/dither";

// SVG filters the palette rules in globals.css put on icons (SCOTT-1067):
// pixel icons are thresholded to ink and paper, art gets a 4×4 ordered dither.
// Inline, since Safari only lately supports data-URI filter url()s.

const LUMA = `${LUMA_WEIGHTS.join(" ")} 0 0`
// Luminance into RGB; alpha kept, or (for the dither) made opaque so the
// arithmetic add below works on straight, not premultiplied, values.
const lumaMatrix = (alpha: string) => `${LUMA} ${LUMA} ${LUMA} ${alpha}`

// The 4×4 Bayer matrix, each cell 1 CSS px, as grays (v + 0.5) / 16.
const BAYER = bayer(4).flat()
const bayerTile = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4" shape-rendering="crispEdges">${
    BAYER.map((v, i) => {
      const g = Math.round((v + 0.5) / 16 * 255)
      return `<rect x="${i % 4}" y="${Math.floor(i / 4)}" width="1" height="1" fill="rgb(${g},${g},${g})"/>`
    }).join("")
  }</svg>`
)

// Luminance at or above 0.6 is paper, like the chrome glyphs' dark/light split.
const Threshold: FC<{ id: string, table: string }> = ({ id, table }) => (
  <filter id={id} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values={lumaMatrix("0 0 0 1 0")} />
    <feComponentTransfer>
      <feFuncR type="discrete" tableValues={table} />
      <feFuncG type="discrete" tableValues={table} />
      <feFuncB type="discrete" tableValues={table} />
      <feFuncA type="discrete" tableValues="0 1" />
    </feComponentTransfer>
  </filter>
)

const IconFilters: FC = () => (
  <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      <Threshold id="ev3-threshold" table="0 0 0 1 1" />
      <Threshold id="ev3-threshold-invert" table="1 1 1 0 0" />
      <filter id="ev3-dither" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" type="matrix" values={lumaMatrix("0 0 0 0 1")} result="luma" />
        <feImage href={bayerTile} x="0" y="0" width="4" height="4" preserveAspectRatio="none" result="cell" />
        <feTile in="cell" result="bayer" />
        {/* luma + bayer - 0.5, then a step at 0.5: paper where luma >= 1 - bayer. */}
        <feComposite in="luma" in2="bayer" operator="arithmetic" k2="1" k3="1" k4="-0.5" />
        <feComponentTransfer result="ink">
          <feFuncR type="discrete" tableValues="0 1" />
          <feFuncG type="discrete" tableValues="0 1" />
          <feFuncB type="discrete" tableValues="0 1" />
        </feComponentTransfer>
        <feComponentTransfer in="SourceGraphic" result="shape">
          <feFuncA type="discrete" tableValues="0 1" />
        </feComponentTransfer>
        <feComposite in="ink" in2="shape" operator="in" />
      </filter>
    </defs>
  </svg>
)

export default IconFilters

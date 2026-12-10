// The idle melt's tunable parameters (SCOTT-1083 spike): the tuning panel's sliders, their
// defaults, and the JSON its "Copy values" writes and "Apply" reads back.

/**
 * One effect, two triggers: the idle delay, or a press on the desktop or a window's chrome. All
 * but the delay and the capture rate apply to both.
 */
export interface IdleMeltParams {
  /** Idle trigger: ms without activity before the effect starts. */
  idleDelay: number;
  /** CSS px around the focal point that come live at the start. */
  startRadius: number;
  /** Idle trigger: CSS px a second the area that comes live widens by while running; a press holds its start radius. */
  growth: number;
  /** Idle trigger: the widest the area that comes live gets, as a % of the viewport diagonal. */
  maxRadiusPct: number;
  /** CSS px a moving pixel steps per sim step; fractions step on some frames only. */
  speed: number;
  /** Sim steps a second. */
  simFps: number;
  /** CSS px of a block: the unit that moves together and the gate's cell. */
  blockSize: number;
  /** Idle trigger: share of the area moving at a time, 0–1. */
  coverage: number;
  /** Press trigger: share of the area moving at a time, 0–1. */
  pressCoverage: number;
  /** Noise frequency per block: lower makes larger moving regions. */
  noiseScale: number;
  /** How fast the noise field changes. */
  noiseSpeed: number;
  /** How ragged the live area's edge is: 0 a circle, 1 blocks cut anywhere down to the focal point. */
  edgeRough: number;
  /** CSS px of a block of the live area's edge. */
  edgeBlock: number;
  /** Ms the newest pixel lives once released (at least the drop-out dissolve); pixels that came live together run out together. */
  life: number;
  /** Ms after a release before any life starts ticking; pixels keep moving meanwhile. */
  releaseDelay: number;
  /** Share of a life the first pixels caught go before the newest, so they drop out in the order they came live; under 1. */
  spawnStagger: number;
  /** Ms over the end of its life a released pixel drops out across. */
  dissolveMs: number;
  /** Drop-out: 0 an even Bayer dither, 1 clumps only. */
  clump: number;
  /** Drop-out: CSS px of a clump. */
  clumpSize: number;
  /** Press trigger: screenshots a second until it has dispersed; a capture never overlaps the last. */
  captureHz: number;
}

export const DEFAULT_PARAMS: IdleMeltParams = {
  idleDelay: 5000,
  startRadius: 40,
  growth: 60,
  maxRadiusPct: 100,
  speed: 1.5,
  simFps: 30,
  blockSize: 8,
  coverage: 0.5,
  pressCoverage: 0.6,
  noiseScale: 0.15,
  noiseSpeed: 0.3,
  edgeRough: 0.6,
  edgeBlock: 16,
  life: 2500,
  releaseDelay: 400,
  spawnStagger: 0.6,
  dissolveMs: 500,
  clump: 0.6,
  clumpSize: 12,
  captureHz: 4,
}

export type NumericKey = keyof IdleMeltParams

/** One panel slider; `group` starts a new heading in the panel. */
export interface SliderSpec { key: NumericKey; label: string; min: number; max: number; step: number; group?: string }

export const SLIDERS: SliderSpec[] = [
  { key: "speed", group: "Effect", label: "Speed px/step", min: 0.1, max: 12, step: 0.1 },
  { key: "startRadius", label: "Start radius px", min: 1, max: 400, step: 1 },
  { key: "life", label: "Life ms", min: 100, max: 10000, step: 10 },
  { key: "releaseDelay", label: "Release delay ms", min: 0, max: 10000, step: 10 },
  { key: "spawnStagger", label: "Spawn stagger", min: 0, max: 0.9, step: 0.01 },
  { key: "dissolveMs", label: "Drop-out dissolve ms", min: 100, max: 8000, step: 10 },
  { key: "clump", label: "Clump", min: 0, max: 1, step: 0.01 },
  { key: "clumpSize", label: "Clump px", min: 1, max: 64, step: 1 },
  { key: "simFps", label: "Sim fps", min: 5, max: 60, step: 1 },
  { key: "blockSize", label: "Block px", min: 1, max: 64, step: 1 },
  { key: "noiseScale", label: "Noise scale", min: 0.01, max: 1, step: 0.01 },
  { key: "noiseSpeed", label: "Noise speed", min: 0, max: 3, step: 0.01 },
  { key: "edgeRough", label: "Edge rough", min: 0, max: 1, step: 0.01 },
  { key: "edgeBlock", label: "Edge block px", min: 1, max: 96, step: 1 },
  { key: "idleDelay", group: "Idle trigger", label: "Idle delay ms", min: 500, max: 30000, step: 10 },
  { key: "coverage", label: "Coverage", min: 0, max: 1, step: 0.01 },
  { key: "growth", label: "Growth px/s", min: 0, max: 600, step: 1 },
  { key: "maxRadiusPct", label: "Max radius %", min: 5, max: 100, step: 1 },
  { key: "captureHz", group: "Press trigger", label: "Captures /s", min: 0.5, max: 30, step: 0.5 },
  { key: "pressCoverage", label: "Coverage", min: 0, max: 1, step: 0.01 },
]

/** Ms the newest released pixel lives: Life, or the drop-out dissolve when that's longer. */
export const lifeSpan = (p: IdleMeltParams) => Math.max(p.life, p.dissolveMs)

/** The share of a life span the drop-out takes. */
export const dropOutShare = (p: IdleMeltParams) => p.dissolveMs / lifeSpan(p)

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/**
 * `base` with every valid key of `value` (a parsed object) over it: numbers clamped to their
 * slider's range, an unknown key ignored.
 */
export const mergeParams = (base: IdleMeltParams, value: unknown): IdleMeltParams => {
  if (!value || typeof value !== "object") return base
  const v = value as Record<string, unknown>
  const next = { ...base }
  for (const s of SLIDERS) {
    const n = v[s.key]
    if (typeof n === "number" && Number.isFinite(n)) next[s.key] = clamp(n, s.min, s.max)
  }
  return next
}

/** Params from JSON text over the defaults; null when it doesn't parse. */
export const parseParams = (text: string, base: IdleMeltParams = DEFAULT_PARAMS): IdleMeltParams | null => {
  try {
    return mergeParams(base, JSON.parse(text))
  } catch (e) {
    return null
  }
}

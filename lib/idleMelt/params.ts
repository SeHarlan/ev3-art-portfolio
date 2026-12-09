// The idle melt's tunable parameters (SCOTT-1083 spike): the tuning panel's sliders, their
// defaults, and the JSON its "Copy values" writes and "Apply" reads back.

/** How a moving pixel picks its outward step. */
export const METHODS = ["maze", "flow", "techtonic"] as const
export type Method = typeof METHODS[number]

export interface IdleMeltParams {
  method: Method;
  /** Ms without activity before the effect starts. */
  idleDelay: number;
  /** CSS px around the cursor that move at the start. */
  startRadius: number;
  /** CSS px a second the moving area widens by. */
  growth: number;
  /** The widest the moving area gets, as a % of the viewport diagonal. */
  maxRadiusPct: number;
  /** CSS px a moving pixel steps per sim step; fractions step on some frames only. */
  speed: number;
  /** Sim steps a second. */
  simFps: number;
  /** CSS px of a block: the unit that moves together (maze, techtonic) and the gate's cell. */
  blockSize: number;
  /** Share of the area moving at a time, 0–1. */
  coverage: number;
  /** Noise frequency per block: lower makes larger moving regions. */
  noiseScale: number;
  /** How fast the noise field changes. */
  noiseSpeed: number;
  /** Flow only: the most a pixel's heading turns from straight out, degrees (under 90). */
  deflect: number;
  /** Ms the moved pixels take to drop out once activity resumes. */
  dissolveMs: number;
  /** Dissolve: 0 an even Bayer dither, 1 clumps only. */
  clump: number;
  /** Dissolve: CSS px of a clump. */
  clumpSize: number;
  /** Push: CSS px around the cursor a click sends out. */
  pushRadius: number;
  /** Push: ms a sent-out pixel lives; with the speed, it sets the size of a held circle. */
  pushLife: number;
  /** Push: CSS px a pushed pixel steps per sim step. */
  pushSpeed: number;
  /** Push: the share of its life over which a pixel dithers out, 0–1. */
  fizzle: number;
  /** Push: screenshots a second while a push runs; a capture never overlaps the last. */
  captureHz: number;
}

export const DEFAULT_PARAMS: IdleMeltParams = {
  method: "maze",
  idleDelay: 3333,
  startRadius: 40,
  growth: 60,
  maxRadiusPct: 100,
  speed: 1.5,
  simFps: 30,
  blockSize: 8,
  coverage: 0.5,
  noiseScale: 0.15,
  noiseSpeed: 0.3,
  deflect: 60,
  dissolveMs: 2500,
  clump: 0.6,
  clumpSize: 12,
  pushRadius: 30,
  pushLife: 1200,
  pushSpeed: 4,
  fizzle: 0.35,
  captureHz: 4,
}

export type NumericKey = Exclude<keyof IdleMeltParams, "method">

/** One panel slider; `group` starts a new heading in the panel. */
export interface SliderSpec { key: NumericKey; label: string; min: number; max: number; step: number; group?: string }

export const SLIDERS: SliderSpec[] = [
  { key: "idleDelay", group: "Idle", label: "Idle delay ms", min: 500, max: 10000, step: 1 },
  { key: "startRadius", label: "Start radius px", min: 0, max: 400, step: 1 },
  { key: "growth", label: "Growth px/s", min: 0, max: 600, step: 1 },
  { key: "maxRadiusPct", label: "Max radius %", min: 5, max: 100, step: 1 },
  { key: "speed", group: "Movement", label: "Speed px/step", min: 0.1, max: 8, step: 0.1 },
  { key: "simFps", label: "Sim fps", min: 5, max: 60, step: 1 },
  { key: "blockSize", label: "Block px", min: 1, max: 64, step: 1 },
  { key: "coverage", label: "Coverage", min: 0, max: 1, step: 0.01 },
  { key: "noiseScale", label: "Noise scale", min: 0.01, max: 1, step: 0.01 },
  { key: "noiseSpeed", label: "Noise speed", min: 0, max: 3, step: 0.01 },
  { key: "deflect", label: "Flow deflect °", min: 0, max: 89, step: 1 },
  { key: "dissolveMs", group: "Drop-out", label: "Dissolve ms", min: 100, max: 8000, step: 10 },
  { key: "clump", label: "Clump", min: 0, max: 1, step: 0.01 },
  { key: "clumpSize", label: "Clump px", min: 1, max: 64, step: 1 },
  { key: "pushRadius", group: "Push", label: "Push radius px", min: 2, max: 200, step: 1 },
  { key: "pushLife", label: "Push life ms", min: 100, max: 10000, step: 10 },
  { key: "pushSpeed", label: "Push speed px/step", min: 0.1, max: 12, step: 0.1 },
  { key: "fizzle", label: "Fizzle", min: 0, max: 1, step: 0.01 },
  { key: "captureHz", label: "Captures /s", min: 0.5, max: 30, step: 0.5 },
]

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/**
 * `base` with every valid key of `value` (a parsed object) over it: numbers clamped to their
 * slider's range, an unknown method or key ignored.
 */
export const mergeParams = (base: IdleMeltParams, value: unknown): IdleMeltParams => {
  if (!value || typeof value !== "object") return base
  const v = value as Record<string, unknown>
  const next = { ...base }
  if (METHODS.includes(v.method as Method)) next.method = v.method as Method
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

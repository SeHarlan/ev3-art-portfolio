// The live wallpaper's movement parameters (SCOTT-1077 spike), drawn per visit from Techtonic
// engine 2.0's own ranges (Techtonic/packages/techtonic/src/engine/parameters.ts). Only the
// movement and reset subset is kept: everything that builds Techtonic's own colors is left out.

/** mulberry32, as Techtonic's createSeededRNG. */
const mulberry32 = (seed: number): (() => number) => {
  let a = seed
  return () => {
    let t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** xmur3: string → uint32, as Techtonic's hashSeed. */
const xmur3 = (str: string): number => {
  let h = 1779033703 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507)
  h = Math.imul(h ^ (h >>> 13), 3266489909)
  return (h ^ (h >>> 16)) >>> 0
}

const weighted = <T,>(weights: [T, number][], rng: () => number): T => {
  const total = weights.reduce((sum, [, w]) => sum + w, 0)
  const r = rng() * total
  let acc = 0
  for (const [value, w] of weights) {
    acc += w
    if (r <= acc) return value
  }
  return weights[weights.length - 1][0]
}

// Variance anchors on a 0.05 grid, travelling 0.25–0.75 of a cycle (Techtonic's VARIANCE_ANCHOR_PAIRS).
const ANCHOR_PAIRS: [[number, number], number][] = (() => {
  const pairs: [[number, number], number][] = []
  for (let start = 0; start < 20; start++) {
    for (let travel = 5; travel <= 15; travel++) pairs.push([[start / 20, ((start + travel) % 20) / 20], 1])
  }
  return pairs
})()

// Movement-shape scaling snapped to a uniform cell size on the block grid (Techtonic's snapMovementShapeScaling).
const snapScaling = (base: number, blockingScale: number): number => {
  if (base >= 1) return Math.max(1, Math.round(base))
  let best = 1
  let bestDist = Math.abs(base - 1)
  for (let k = 2; k <= Math.max(1, blockingScale); k *= 2) {
    const dist = Math.abs(base - 1 / k)
    if (dist <= bestDist) {
      bestDist = dist
      best = 1 / k
    }
  }
  return best
}

const MOVEMENT_NOISE_TIME_MULT_NORMAL = 0.013

export interface WallpaperParams {
  seed: string;
  shaderOffset: [number, number, number];
  /** Texels per 60 fps frame per unit, before the sim-rate scale (moveSpeed × chunk multiplier). */
  moveSpeed: number;
  defaultWaterfallMode: boolean;
  extraFallStutterScale: [number, number];
  extraMoveStutterScale: [number, number];
  fxWithBlocking: boolean;
  blockingScale: number;
  domainWarpAmount: number;
  patternMode: number;
  patternStrength: number;
  patternFreq: number;
  blackNoiseScale: [number, number];
  blockNoiseDisableShapeMovement: boolean;
  shouldMoveThreshold: number;
  shouldFallThreshold: number;
  movementShapeScaling: [number, number];
  movementNoiseTimeMultBase: number;
  resetVarianceStart: number;
  resetVarianceEnd: number;
  movementVarianceStart: number;
  movementVarianceEnd: number;
  /** Per-pixel re-render chance in reset regions, per 60 fps frame. */
  resetEdgeThreshold: number;
}

/** A fresh seed string for each visit. */
export const randomSeed = (): string =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

/** The seed's movement parameters, from Techtonic's ranges and weights. */
export const wallpaperParams = (seed: string): WallpaperParams => {
  const hash = xmur3(seed)
  const offsetRng = mulberry32(hash ^ 0x9e3779b9)
  const shaderOffset: [number, number, number] = [offsetRng() * 333, offsetRng() * 333, offsetRng() * 333]
  const rng = mulberry32(hash)
  const randomFloat = (min: number, max: number) => rng() * (max - min) + min

  const fall: [number, number] = [randomFloat(50, 100), randomFloat(100, 1000)]
  const chunkType = weighted<"normal" | "chunky" | "glitchy">([["normal", 882], ["chunky", 51], ["glitchy", 66]], rng)
  const defaultWaterfallMode = weighted([[true, chunkType === "normal" ? 6 : 1], [false, 2]], rng)
  const baseSpeed = 0.0025 + 0.005 * Math.pow(rng(), 1.5)
  const speedRoll = rng()
  const speedMult = chunkType === "chunky" ? 8 + speedRoll * 4 : chunkType === "glitchy" ? 80 + speedRoll * 40 : 1

  const fxWithBlocking = weighted([[true, 1], [false, 3]], rng)
  const blockingScale = weighted([[8, 1], [16, 2], [32, 30], [64, 50], [128, 100], [256, 75], [512, 50]], rng)
  let domainWarpAmount = weighted([[1, 2], [2, 4], [3, 6], [4, 7], [5, 6], [6, 5], [7, 4], [8, 3], [9, 2], [10, 1]], rng)
  const patternMode = weighted([[0, 124], [1, 77], [3, 33], [4, 77], [5, 11], [6, 11]], rng)
  let patternStrength = patternMode === 0 ? 0 : randomFloat(0.5, 2.5)
  if (blockingScale < 128) {
    domainWarpAmount = Math.max(1, Math.floor(domainWarpAmount * 0.33))
    patternStrength *= 0.5
  }
  const patternFreq = randomFloat(1, 4)
  const blackNoiseScaleBase = Math.floor(randomFloat(2, 8))
  const blockNoiseDisableShapeMovement = weighted([[true, 3], [false, 4]], rng)
  const shouldMoveThreshold = blockNoiseDisableShapeMovement ? 0.25 : 0.2
  const scalingBase = blockNoiseDisableShapeMovement
    ? weighted([[0.25, 66], [0.5, 88], [0.75, 146], [1, 33]], rng)
    : weighted([[0.25, 33], [0.5, 66], [0.75, 146], [1, 55], [2, 22]], rng)
  const scaling = snapScaling(scalingBase, blockingScale)
  const driftDraw = weighted([
    [MOVEMENT_NOISE_TIME_MULT_NORMAL / 2, 1],
    [MOVEMENT_NOISE_TIME_MULT_NORMAL, 2],
    [MOVEMENT_NOISE_TIME_MULT_NORMAL * 2, 3],
    [MOVEMENT_NOISE_TIME_MULT_NORMAL * 4, 2],
  ], rng)
  const [resetVarianceStart, resetVarianceEnd] = weighted(ANCHOR_PAIRS, rng)
  const [movementVarianceStart, movementVarianceEnd] = weighted(ANCHOR_PAIRS, rng)
  const resetEdgeThreshold = weighted([[0.33, 32], [0.033, 1]], rng)

  return {
    seed,
    shaderOffset,
    moveSpeed: baseSpeed * speedMult,
    defaultWaterfallMode,
    extraFallStutterScale: fall,
    extraMoveStutterScale: [fall[1], fall[0]],
    fxWithBlocking,
    blockingScale,
    domainWarpAmount,
    patternMode,
    patternStrength,
    patternFreq,
    blackNoiseScale: [blackNoiseScaleBase / blockingScale, blackNoiseScaleBase / blockingScale],
    blockNoiseDisableShapeMovement,
    shouldMoveThreshold,
    shouldFallThreshold: shouldMoveThreshold,
    movementShapeScaling: [scaling, scaling],
    movementNoiseTimeMultBase: blockNoiseDisableShapeMovement ? 0 : driftDraw,
    resetVarianceStart,
    resetVarianceEnd,
    movementVarianceStart,
    movementVarianceEnd,
    resetEdgeThreshold,
  }
}

// Techtonic's coverage oscillators (engine/variance.ts): the reset and movement thresholds swell and settle.
const VARIANCE_AMOUNT = 0.75
const VARIANCE_TRAVEL_TIME_SEC = 33

const periodFor = (start: number, end: number): number =>
  VARIANCE_TRAVEL_TIME_SEC / ((((end - start) % 1) + 1) % 1 || 1)

/** The coverage multiplier at `timeSec` for an oscillator anchored `start` → `end`. */
export const varianceAt = (timeSec: number, start: number, end: number): number => {
  const phase = (((start + timeSec / periodFor(start, end)) % 1) + 1) % 1
  return 1 - Math.sin(2 * Math.PI * phase + Math.PI / 2) * VARIANCE_AMOUNT
}

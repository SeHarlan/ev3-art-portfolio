// The idle melt's parameters (SCOTT-1083), at the values tuned in the spike.

/**
 * One effect, two triggers: the idle delay, or a press on the desktop or a window's chrome. Each
 * trigger's own values are marked; the rest apply to both.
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
  /**
   * Ms after a release the middle keeps refilling (blocks either side of the focal point pull
   * from each other); after it the middle clears and the pixels move off as a ring.
   */
  centerFeedMs: number;
  /** Share of a life the first pixels caught go before the newest, so they drop out in the order they came live; under 1. */
  spawnStagger: number;
  /** Ms over the end of its life a released pixel drops out across. */
  dissolveMs: number;
  /** Drop-out: 0 an even Bayer dither, 1 clumps only. */
  clump: number;
  /** Drop-out: CSS px of a clump. */
  clumpSize: number;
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
  releaseDelay: 250,
  centerFeedMs: 10,
  spawnStagger: 1.,
  dissolveMs: 500,
  clump: 0.6,
  clumpSize: 12,
}

/** Ms the newest released pixel lives: Life, or the drop-out dissolve when that's longer. */
export const lifeSpan = (p: IdleMeltParams) => Math.max(p.life, p.dissolveMs)

/** The share of a life span the drop-out takes. */
export const dropOutShare = (p: IdleMeltParams) => p.dissolveMs / lifeSpan(p)

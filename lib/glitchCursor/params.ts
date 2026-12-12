// The glitch cursor's parameters (SCOTT-1112, spike): set by taste, retune freely.

export interface GlitchCursorParams {
  /** CSS px a side of one art pixel of the glyph. */
  scale: number;
  /** Shortest and longest ms between glitches. */
  glitchGapMin: number;
  glitchGapMax: number;
  /** Shortest and longest ms a glitch lasts. */
  glitchMin: number;
  glitchMax: number;
  /** Ms between re-rolls of a glitch's shifts and drops while it lasts. */
  glitchStepMs: number;
  /** Art px a glitch moves the whole glyph by, at most, either way. */
  jitter: number;
  /** Art px a glitched band of rows slides sideways by, at most, either way. */
  rowShift: number;
  /** Share of the glyph's pixels a glitch drops, 0–1. */
  dropRate: number;
  /** Art px the red and blue copies sit off the green one over buttons and links. */
  splitOffset: number;
  /** Ms the split takes to open on hover, or to close on a press or on leaving. */
  splitMs: number;
}

export const DEFAULT_PARAMS: GlitchCursorParams = {
  scale: 2,
  glitchGapMin: 2000,
  glitchGapMax: 6000,
  glitchMin: 80,
  glitchMax: 200,
  glitchStepMs: 40,
  jitter: 1,
  rowShift: 2,
  dropRate: 0.15,
  splitOffset: 2,
  splitMs: 160,
}

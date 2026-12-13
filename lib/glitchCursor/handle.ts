// The live glitch cursor, as the idle melt reaches it (SCOTT-1112): the melt draws it into its
// capture so a still cursor washes away with the desktop.

/** What the idle melt needs of the glitch cursor. */
export interface CursorHandle {
  /** Whether it shows now. */
  isShown: () => boolean;
  /**
   * Draws the cursor as it shows now into a capture at one pixel per CSS pixel, whose top-left sits
   * at (originX, originY) in the viewport.
   */
  stamp: (ctx: CanvasRenderingContext2D, originX: number, originY: number) => void;
  /** Hides it until the next mouse move: the melt is showing it now. */
  hideUntilMove: () => void;
}

let current: CursorHandle | null = null

/** Set by GlitchCursor while it's mounted, null once it unmounts. */
export const setCursorHandle = (handle: CursorHandle | null) => { current = handle }

/** The mounted glitch cursor, if any. */
export const cursorHandle = () => current

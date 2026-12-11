// The idle melt's WebGL2 engine (SCOTT-1083): a capture of the desktop into a ping-pong
// feedback that moves pixels away from a focal point, started by the idle delay or a press, then
// an output pass that drops them out.
import { BAYER_THRESHOLDS, link, quad, target, Target, texture, uniforms } from "@/lib/wallpaper/engine"
import { DEFAULT_PARAMS as p, dropOutShare } from "./params"
import { OUTPUT_FRAG, RESET_FRAG, SIM_FRAG } from "./shaders"

/** 0 running, 1 released. */
export type Mode = 0 | 1

/** Per-step state the component owns; the rest is the fixed params, set once. */
export interface StepState {
  mode: Mode;
  /** The focal point, CSS px from the top-left. */
  cursor: { x: number; y: number };
  /** Running: CSS px around the focal point that come live. */
  radius: number;
  /** This step makes the pixels within the start radius live. */
  emit: boolean;
  /** Released: life lost a step, 0–1. */
  decay: number;
  /** Pixels may still be pulled across the focal point; false once a release's center feed time is up. */
  feed: boolean;
  /** Running: seconds of sim time since it started, before this step. */
  holdTime: number;
  /** Seconds of sim time a step. */
  stepTime: number;
  /** Share of the area moving at a time, 0–1: the trigger's coverage. */
  coverage: number;
  /** Seconds the effect has run. */
  time: number;
  /** Steps taken since the reset. */
  frame: number;
}

export interface IdleMeltEngine {
  /**
   * Sizes the canvas and the sim to the viewport's CSS size, one pixel per CSS pixel; the browser
   * scales the canvas up to device pixels, pixelated (its CSS says so).
   */
  resize: (cssWidth: number, cssHeight: number) => void;
  /** Uploads a capture: the source for resets, dead pixels and emits. */
  setCapture: (capture: TexImageSource) => void;
  /** Fills the feedback with the capture, nothing moved, under a new noise seed. */
  reset: () => void;
  step: (state: StepState) => void;
  /** Draws the feedback; released pixels drop out over the end of their lives. */
  render: () => void;
  clear: () => void;
  dispose: () => void;
}

/** The engine on `canvas`, or none when WebGL2 isn't there. */
export const createIdleMeltEngine = (canvas: HTMLCanvasElement): IdleMeltEngine | null => {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false })
  if (!gl) return null

  const resetProg = link(gl, RESET_FRAG)
  const simProg = link(gl, SIM_FRAG)
  const outProg = link(gl, OUTPUT_FRAG)
  const resetU = uniforms(gl, resetProg)
  const simU = uniforms(gl, simProg)
  const outU = uniforms(gl, outProg)
  const quadBuffer = quad(gl)

  // The params are fixed: their uniforms and the texture units are set once.
  gl.useProgram(resetProg)
  gl.uniform1i(resetU("u_capture"), 1)
  gl.useProgram(simProg)
  gl.uniform1i(simU("u_prev"), 0)
  gl.uniform1i(simU("u_capture"), 1)
  gl.uniform1f(simU("u_emitRadius"), p.startRadius)
  gl.uniform1f(simU("u_spawnStagger"), p.spawnStagger)
  gl.uniform1f(simU("u_fizzle"), dropOutShare(p))
  gl.uniform1f(simU("u_speed"), p.speed)
  gl.uniform1f(simU("u_blockSize"), p.blockSize)
  gl.uniform1f(simU("u_noiseScale"), p.noiseScale)
  gl.uniform1f(simU("u_noiseSpeed"), p.noiseSpeed)
  gl.uniform1f(simU("u_edgeRough"), p.edgeRough)
  gl.uniform1f(simU("u_edgeBlock"), p.edgeBlock)
  gl.useProgram(outProg)
  gl.uniform1i(outU("u_sim"), 0)
  gl.uniform1f(outU("u_fizzle"), dropOutShare(p))
  gl.uniform1fv(outU("u_bayer"), BAYER_THRESHOLDS)
  gl.uniform1f(outU("u_clump"), p.clump)
  gl.uniform1f(outU("u_clumpSize"), p.clumpSize)

  const captureTex = texture(gl, 1, 1)
  let simW = 1
  let simH = 1
  let feedback: Target[] = []
  let current = 0

  const freeTargets = () => {
    for (const t of feedback) {
      gl.deleteTexture(t.tex)
      gl.deleteFramebuffer(t.fbo)
    }
    feedback = []
  }

  const draw = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

  const resize = (cssWidth: number, cssHeight: number) => {
    const w = Math.max(1, Math.round(cssWidth))
    const h = Math.max(1, Math.round(cssHeight))
    if (canvas.width !== w) canvas.width = w
    if (canvas.height !== h) canvas.height = h
    if (w !== simW || h !== simH || !feedback.length) {
      simW = w
      simH = h
      freeTargets()
      feedback = [target(gl, simW, simH), target(gl, simW, simH)]
      gl.useProgram(simProg)
      gl.uniform2f(simU("u_resolution"), simW, simH)
      gl.useProgram(outProg)
      gl.uniform2f(outU("u_simResolution"), simW, simH)
    }
  }

  // Unit 1 holds the capture throughout; each pass binds only unit 0.
  const setCapture = (capture: TexImageSource) => {
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, captureTex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, capture)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  }

  const reset = () => {
    if (!feedback.length) return
    current = 0
    gl.bindFramebuffer(gl.FRAMEBUFFER, feedback[current].fbo)
    gl.viewport(0, 0, simW, simH)
    gl.useProgram(resetProg)
    draw()

    const seed: [number, number, number] = [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000]
    gl.useProgram(simProg)
    gl.uniform3f(simU("u_seedOffset"), ...seed)
    gl.useProgram(outProg)
    gl.uniform3f(outU("u_seedOffset"), ...seed)
  }

  const step = (state: StepState) => {
    if (!feedback.length) return
    const next = 1 - current
    gl.bindFramebuffer(gl.FRAMEBUFFER, feedback[next].fbo)
    gl.viewport(0, 0, simW, simH)
    gl.useProgram(simProg)
    gl.uniform1i(simU("u_mode"), state.mode)
    // GL's y runs up from the bottom.
    gl.uniform2f(simU("u_cursor"), state.cursor.x, simH - state.cursor.y)
    gl.uniform1f(simU("u_radius"), state.radius)
    gl.uniform1i(simU("u_emit"), state.emit ? 1 : 0)
    gl.uniform1f(simU("u_decay"), state.decay)
    gl.uniform1i(simU("u_feed"), state.feed ? 1 : 0)
    gl.uniform1f(simU("u_holdTime"), state.holdTime)
    gl.uniform1f(simU("u_stepTime"), state.stepTime)
    gl.uniform1f(simU("u_frame"), state.frame)
    gl.uniform1f(simU("u_time"), state.time)
    gl.uniform1f(simU("u_coverage"), state.coverage)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, feedback[current].tex)
    draw()
    current = next
  }

  const render = () => {
    if (!feedback.length) return
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(outProg)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, feedback[current].tex)
    draw()
  }

  const clear = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }

  const dispose = () => {
    freeTargets()
    gl.deleteTexture(captureTex)
    gl.deleteBuffer(quadBuffer)
    // No loseContext: React's dev double-mount reuses the same canvas (the wallpaper's lesson).
    for (const prog of [resetProg, simProg, outProg]) gl.deleteProgram(prog)
  }

  return { resize, setCapture, reset, step, render, clear, dispose }
}

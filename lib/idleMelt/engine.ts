// The idle melt's WebGL2 engine (SCOTT-1083 spike): a capture of the desktop into a ping-pong
// feedback that moves pixels away from a focal point, started by the idle delay or a press, then
// an output pass that drops them out.
import { THRESHOLDS } from "@/data/dither"
import { link, target, Target, texture } from "@/lib/wallpaper/engine"
import { IdleMeltParams } from "./params"
import { OUTPUT_FRAG, RESET_FRAG, SIM_FRAG } from "./shaders"

const BAYER_THRESHOLDS = new Float32Array(THRESHOLDS)

/** 0 running, 1 released. */
export type Mode = 0 | 1

/** Per-step state the component owns; the rest comes from the params. */
export interface StepState {
  mode: Mode;
  /** The focal point, CSS px from the top-left. */
  cursor: { x: number; y: number };
  /** Running: CSS px around the focal point that come live. */
  radius: number;
  /** Distance and sampling wrap around the edges. */
  wrap: boolean;
  /** This step makes the pixels within the start radius live. */
  emit: boolean;
  /** Released: life lost a step, 0–1. */
  decay: number;
  /** Running: seconds of sim time since it started, before this step. */
  holdTime: number;
  /** Seconds of sim time a step. */
  stepTime: number;
  /** Seconds the effect has run. */
  time: number;
  /** Steps taken since the reset. */
  frame: number;
}

export interface IdleMeltEngine {
  /** Sizes the canvas to the viewport and the sim to its CSS size, one sim pixel per CSS pixel. */
  resize: (cssWidth: number, cssHeight: number, dpr: number) => void;
  /** Uploads a capture: the source for resets, dead pixels and emits. */
  setCapture: (capture: TexImageSource) => void;
  /** Fills the feedback with the capture, nothing moved, under a new noise seed. */
  reset: () => void;
  step: (params: IdleMeltParams, state: StepState) => void;
  /** The rects of art, CSS px from the top-left, where nothing new comes live; up to 32. */
  setArt: (rects: { left: number; top: number; right: number; bottom: number }[]) => void;
  /** Draws the feedback; released pixels drop out over the end of their lives. */
  render: (params: IdleMeltParams) => void;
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
  const uniforms = (program: WebGLProgram) => {
    const cache = new Map<string, WebGLUniformLocation | null>()
    return (name: string) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name))
      return cache.get(name)!
    }
  }
  const resetU = uniforms(resetProg)
  const simU = uniforms(simProg)
  const outU = uniforms(outProg)

  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.disable(gl.BLEND)

  const captureTex = texture(gl, 1, 1)
  let simW = 1
  let simH = 1
  let feedback: Target[] = []
  let current = 0
  const MAX_ART = 32
  const art = new Float32Array(MAX_ART * 4)
  let artCount = 0

  const freeTargets = () => {
    for (const t of feedback) {
      gl.deleteTexture(t.tex)
      gl.deleteFramebuffer(t.fbo)
    }
    feedback = []
  }

  const draw = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

  const resize = (cssWidth: number, cssHeight: number, dpr: number) => {
    const deviceW = Math.max(1, Math.round(cssWidth * dpr))
    const deviceH = Math.max(1, Math.round(cssHeight * dpr))
    if (canvas.width !== deviceW) canvas.width = deviceW
    if (canvas.height !== deviceH) canvas.height = deviceH
    const w = Math.max(1, Math.round(cssWidth))
    const h = Math.max(1, Math.round(cssHeight))
    if (w !== simW || h !== simH || !feedback.length) {
      simW = w
      simH = h
      freeTargets()
      feedback = [target(gl, simW, simH), target(gl, simW, simH)]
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
    gl.uniform1i(resetU("u_capture"), 1)
    draw()

    const seed: [number, number, number] = [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000]
    gl.useProgram(simProg)
    gl.uniform3f(simU("u_seedOffset"), ...seed)
    gl.useProgram(outProg)
    gl.uniform3f(outU("u_seedOffset"), ...seed)
  }

  // GL's y runs up from the bottom.
  const setArt = (rects: { left: number; top: number; right: number; bottom: number }[]) => {
    artCount = Math.min(rects.length, MAX_ART)
    for (let i = 0; i < artCount; i++) art.set([rects[i].left, simH - rects[i].bottom, rects[i].right, simH - rects[i].top], i * 4)
  }

  const step = (params: IdleMeltParams, state: StepState) => {
    if (!feedback.length) return
    const next = 1 - current
    gl.bindFramebuffer(gl.FRAMEBUFFER, feedback[next].fbo)
    gl.viewport(0, 0, simW, simH)
    gl.useProgram(simProg)
    const u = simU
    gl.uniform1i(u("u_prev"), 0)
    gl.uniform1i(u("u_capture"), 1)
    gl.uniform1i(u("u_mode"), state.mode)
    gl.uniform1i(u("u_wrap"), state.wrap ? 1 : 0)
    gl.uniform2f(u("u_resolution"), simW, simH)
    // GL's y runs up from the bottom.
    gl.uniform2f(u("u_cursor"), state.cursor.x, simH - state.cursor.y)
    gl.uniform1f(u("u_radius"), state.radius)
    gl.uniform1i(u("u_emit"), state.emit ? 1 : 0)
    gl.uniform1f(u("u_emitRadius"), params.startRadius)
    gl.uniform1f(u("u_decay"), state.decay)
    gl.uniform1f(u("u_holdTime"), state.holdTime)
    gl.uniform1f(u("u_stepTime"), state.stepTime)
    gl.uniform1f(u("u_spawnStagger"), params.spawnStagger)
    gl.uniform1f(u("u_frame"), state.frame)
    gl.uniform1f(u("u_time"), state.time)
    gl.uniform1f(u("u_speed"), params.speed)
    gl.uniform1f(u("u_blockSize"), params.blockSize)
    gl.uniform1f(u("u_coverage"), params.coverage)
    gl.uniform1f(u("u_noiseScale"), params.noiseScale)
    gl.uniform1f(u("u_noiseSpeed"), params.noiseSpeed)
    gl.uniform1f(u("u_edgeRough"), params.edgeRough)
    gl.uniform1f(u("u_edgeBlock"), params.edgeBlock)
    gl.uniform4fv(u("u_art"), art)
    gl.uniform1i(u("u_artCount"), artCount)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, feedback[current].tex)
    draw()
    current = next
  }

  const render = (params: IdleMeltParams) => {
    if (!feedback.length) return
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(outProg)
    gl.uniform1i(outU("u_sim"), 0)
    gl.uniform2f(outU("u_simResolution"), simW, simH)
    // A released pixel drops out over the last dissolveMs of its life.
    gl.uniform1f(outU("u_fizzle"), Math.min(1, params.dissolveMs / params.life))
    gl.uniform1fv(outU("u_bayer"), BAYER_THRESHOLDS)
    gl.uniform1f(outU("u_clump"), params.clump)
    gl.uniform1f(outU("u_clumpSize"), params.clumpSize)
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
    gl.deleteBuffer(quad)
    // No loseContext: React's dev double-mount reuses the same canvas (the wallpaper's lesson).
    for (const p of [resetProg, simProg, outProg]) gl.deleteProgram(p)
  }

  return { resize, setCapture, reset, step, setArt, render, clear, dispose }
}

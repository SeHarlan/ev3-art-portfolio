// The live wallpaper's WebGL2 engine (SCOTT-1077 spike): Techtonic engine 2.0's movement
// (renderer.ts renderNoisePasses / drawSimPass) over a ping-pong feedback whose resets read
// the live source, then an output pass with the palette treatment.
import { bayer } from "@/data/dither"
import { BLOCK_NOISE_FRAG, MOVEMENT_SHAPE_FRAG, OUTPUT_FRAG, QUAD_VERT, SIM_FRAG } from "./shaders"
import { varianceAt, WallpaperParams } from "./params"

/** Sim steps per second, as Techtonic's SIM_FPS. */
export const SIM_FPS = 30
// Per-frame rates written against 60 fps scale by this (Techtonic's FPS_SCALE).
const FPS_SCALE = 60 / SIM_FPS
/** CSS px per sim pixel: the feedback runs at half the desktop's CSS size, NEAREST-magnified. */
const CSS_PX_PER_SIM_PX = 2
const BASE_ASPECT = 4 / 3
const START_SECONDS = 33

// Techtonic's renderer constants for the organic fields.
const ORGANIC_MOVE_TIME_PER_SEC = FPS_SCALE
const STRUCTURAL_TIME_MULT = 0.0025
const RESET_NOISE_TIME_MULT = 3.0
const MOVEMENT_NOISE_TIME_MULT = 0.008
const MOVEMENT_NOISE_DISABLED_TIME_MULT_FACTOR = 2
const STRUCTURAL_NOISE_DISABLED_TIME_MULT_FACTOR = 3.0
// Techtonic's is 0.4: more of the desktop is in reset regions, so more of it heals to the source.
const RESET_THRESHOLD = 0.6
// Scales every movement threshold, so blobs move less often (Techtonic's is 1).
const MOVEMENT_CHANCE = 0.5
// Scales the seed's per-pixel heal chance in reset regions, so they heal faster (Techtonic's is 1).
const RESET_EDGE_CHANCE = 1.5
const EXTRA_SHAPE_THRESHOLD = 0.0567
const EXTRA_STUTTER_THRESHOLD = 0.2
const FALL_WATERFALL_MULT = 1
const BLOCK_TIME_MULT = 1.1
// Reset-edge shimmer, cycles per second (Techtonic's RESET_EDGE_PHASE_RATE).
const RESET_EDGE_PHASE_RATE = 1.0

const BAYER_THRESHOLDS = new Float32Array(bayer(8).flat().map(v => (v + 0.5) / 64))

/** The output pass: 0 as is, 1 gray, 2 1-bit Bayer dither. */
export type OutputMode = 0 | 1 | 2

export type WallpaperSource = HTMLCanvasElement | HTMLVideoElement | HTMLImageElement

/** `wait`: not loaded or zero size yet; `unreadable`: the read threw (a tainted source). */
export type UploadResult = "ok" | "wait" | "unreadable"

/** The source's own pixel size: a video's frame, an image's natural size, a canvas's buffer. */
export const sourceSize = (el: WallpaperSource): [number, number] =>
  el instanceof HTMLVideoElement ? [el.videoWidth, el.videoHeight]
    : el instanceof HTMLImageElement ? [el.naturalWidth, el.naturalHeight]
      : [el.width, el.height]

/** The source's size on the desktop, CSS px, centered; tiled, copies of it fill the rest. */
export interface SourceLayout { width: number; height: number; tile: boolean }

export interface WallpaperEngine {
  /** Sizes the output to the desktop; the feedback restarts from the source on the next step. */
  resize: (cssWidth: number, cssHeight: number, dpr: number) => void;
  /** Uploads the source's current frame. */
  upload: (source: WallpaperSource) => UploadResult;
  /** Where the source sits on the desktop, from the next step on. */
  place: (layout: SourceLayout) => void;
  /** One sim step; with `fullReset`, the whole feedback becomes the source. */
  step: (fullReset: boolean) => void;
  /** Draws the feedback to the canvas with the palette treatment. */
  render: (mode: OutputMode) => void;
  /** Clears the canvas to transparent, so the plain color shows. */
  clear: () => void;
  dispose: () => void;
}

const compile = (gl: WebGL2RenderingContext, type: number, source: string): WebGLShader => {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed")
  return shader
}

const link = (gl: WebGL2RenderingContext, frag: string): WebGLProgram => {
  const program = gl.createProgram()!
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, QUAD_VERT))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, frag))
  gl.bindAttribLocation(program, 0, "a_position")
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "program link failed")
  return program
}

const texture = (gl: WebGL2RenderingContext, w: number, h: number, minFilter: number = gl.NEAREST): WebGLTexture => {
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return tex
}

interface Target { tex: WebGLTexture; fbo: WebGLFramebuffer }

const target = (gl: WebGL2RenderingContext, w: number, h: number): Target => {
  const tex = texture(gl, w, h)
  const fbo = gl.createFramebuffer()!
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
  return { tex, fbo }
}

/** The engine on `canvas`, or none when WebGL2 isn't there. */
export const createWallpaperEngine = (canvas: HTMLCanvasElement, params: WallpaperParams): WallpaperEngine | null => {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false })
  if (!gl) return null

  const noiseProg = link(gl, BLOCK_NOISE_FRAG)
  const shapeProg = link(gl, MOVEMENT_SHAPE_FRAG)
  const simProg = link(gl, SIM_FRAG)
  const outProg = link(gl, OUTPUT_FRAG)
  const loc = (program: WebGLProgram) => (name: string) => gl.getUniformLocation(program, name)

  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.disable(gl.BLEND)

  // Source: shrinks smoothly, grows in hard pixels.
  const source = texture(gl, 1, 1, gl.LINEAR)

  let cssW = 1
  let cssH = 1
  let layout: SourceLayout = { width: 1, height: 1, tile: false }
  let simW = 1
  let simH = 1
  let grid = { x: 1, y: 1 }
  let feedback: Target[] = []
  let noise: Target | null = null
  let shape: Target | null = null
  let current = 0
  // Starts 33 s along, as a Techtonic piece opens at its snapshot: past the coverage
  // oscillators' first seconds, which on many seeds sit in a near-still trough.
  let frame = START_SECONDS * SIM_FPS

  const freeTargets = () => {
    for (const t of [...feedback, noise, shape]) {
      if (!t) continue
      gl.deleteTexture(t.tex)
      gl.deleteFramebuffer(t.fbo)
    }
    feedback = []
    noise = shape = null
  }

  const noiseDomain = (program: WebGLProgram) => {
    const u = loc(program)
    gl.uniform3f(u("u_seedOffset"), ...params.shaderOffset)
    gl.uniform2f(u("u_blocking"), grid.x, grid.y)
    gl.uniform2f(u("u_blackNoiseScale"), ...params.blackNoiseScale)
    gl.uniform1f(u("u_domainWarpAmount"), params.domainWarpAmount)
    gl.uniform1i(u("u_patternMode"), params.patternMode)
    gl.uniform1f(u("u_patternStrength"), params.patternStrength)
    gl.uniform1f(u("u_patternFreq"), params.patternFreq)
    gl.uniform2f(u("u_canvasResolution"), simW, simH)
  }

  // Seed- and size-constant uniforms, uploaded after each resize.
  const uploadStatics = () => {
    gl.useProgram(noiseProg)
    noiseDomain(noiseProg)
    gl.uniform1f(loc(noiseProg)("u_resetNoiseTimeMult"), RESET_NOISE_TIME_MULT)

    gl.useProgram(shapeProg)
    noiseDomain(shapeProg)
    gl.uniform2f(loc(shapeProg)("u_movementShapeScaling"), ...params.movementShapeScaling)

    gl.useProgram(simProg)
    const u = loc(simProg)
    gl.uniform1i(u("u_texture"), 0)
    gl.uniform1i(u("u_blockNoiseTex"), 1)
    gl.uniform1i(u("u_movementShapeTex"), 2)
    gl.uniform1i(u("u_source"), 3)
    gl.uniform2f(u("u_resolution"), simW, simH)
    gl.uniform3f(u("u_seedOffset"), ...params.shaderOffset)
    gl.uniform1f(u("u_blockTimeMult"), BLOCK_TIME_MULT)
    gl.uniform1f(u("u_moveSpeed"), params.moveSpeed * FPS_SCALE)
    gl.uniform1f(u("u_resetEdgeThreshold"), 1 - Math.pow(1 - Math.min(1, params.resetEdgeThreshold * RESET_EDGE_CHANCE), FPS_SCALE))
    gl.uniform2f(u("u_extraMoveStutterScale"), ...params.extraMoveStutterScale)
    gl.uniform1f(u("u_extraMoveStutterThreshold"), EXTRA_STUTTER_THRESHOLD)
    gl.uniform2f(u("u_extraFallStutterScale"), ...params.extraFallStutterScale)
    gl.uniform1f(u("u_extraFallStutterThreshold"), EXTRA_STUTTER_THRESHOLD)
    gl.uniform1f(u("u_fallWaterfallMult"), FALL_WATERFALL_MULT)
    gl.uniform1i(u("u_defaultWaterfallMode"), params.defaultWaterfallMode ? 1 : 0)
    gl.uniform2f(u("u_blocking"), grid.x, grid.y)
    gl.uniform1i(u("u_fxWithBlocking"), params.fxWithBlocking ? 1 : 0)
    gl.uniform1f(u("u_shouldMoveThreshold"), params.shouldMoveThreshold * MOVEMENT_CHANCE)
    gl.uniform1f(u("u_shouldFallThreshold"), params.shouldFallThreshold * MOVEMENT_CHANCE)
    gl.uniform1f(u("u_extraMoveShapeThreshold"), EXTRA_SHAPE_THRESHOLD * MOVEMENT_CHANCE)
    gl.uniform1f(u("u_extraFallShapeThreshold"), EXTRA_SHAPE_THRESHOLD * MOVEMENT_CHANCE)
    gl.uniform1f(u("u_resetThreshold"), RESET_THRESHOLD)

    gl.useProgram(outProg)
    gl.uniform1i(loc(outProg)("u_sim"), 0)
    gl.uniform1fv(loc(outProg)("u_bayer"), BAYER_THRESHOLDS)
    gl.uniform1f(loc(outProg)("u_height"), canvas.height)
  }

  const resize = (cssWidth: number, cssHeight: number, dpr: number) => {
    cssW = Math.max(1, cssWidth)
    cssH = Math.max(1, cssHeight)
    canvas.width = Math.max(1, Math.round(cssWidth * dpr))
    canvas.height = Math.max(1, Math.round(cssHeight * dpr))
    const w = Math.max(1, Math.round(cssWidth / CSS_PX_PER_SIM_PX))
    const h = Math.max(1, Math.round(cssHeight / CSS_PX_PER_SIM_PX))
    if (w !== simW || h !== simH || !feedback.length) {
      simW = w
      simH = h
      grid = { x: Math.max(1, Math.round((params.blockingScale * (simW / simH)) / BASE_ASPECT)), y: params.blockingScale }
      freeTargets()
      feedback = [target(gl, simW, simH), target(gl, simW, simH)]
      noise = target(gl, grid.x, grid.y)
      shape = target(gl, grid.x, grid.y)
    }
    uploadStatics()
  }

  const upload = (el: WallpaperSource): UploadResult => {
    const [w, h] = sourceSize(el)
    if (!w || !h) return "wait"
    if (el instanceof HTMLVideoElement && el.readyState < el.HAVE_CURRENT_DATA) return "wait"
    if (el instanceof HTMLImageElement && !el.complete) return "wait"
    gl.activeTexture(gl.TEXTURE3)
    gl.bindTexture(gl.TEXTURE_2D, source)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el)
      return "ok"
    } catch (e) {
      // A cross-origin source without CORS taints and throws a SecurityError.
      return "unreadable"
    } finally {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    }
  }

  const place = (next: SourceLayout) => { layout = next }

  const draw = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

  const step = (fullReset: boolean) => {
    if (!noise || !shape) return
    const time = frame / SIM_FPS

    // Organic pre-passes (Techtonic renderNoisePasses).
    const moveTime = time * ORGANIC_MOVE_TIME_PER_SEC
    const disabled = params.blockNoiseDisableShapeMovement
    const smt = moveTime * STRUCTURAL_TIME_MULT * (disabled ? STRUCTURAL_NOISE_DISABLED_TIME_MULT_FACTOR : 1)
    const mnt = moveTime * MOVEMENT_NOISE_TIME_MULT * (disabled ? MOVEMENT_NOISE_DISABLED_TIME_MULT_FACTOR : 1)
    const [msx, msy] = params.movementShapeScaling
    const base = params.movementNoiseTimeMultBase
    gl.viewport(0, 0, grid.x, grid.y)

    gl.useProgram(noiseProg)
    gl.uniform1f(loc(noiseProg)("u_structuralMoveTime"), smt)
    gl.bindFramebuffer(gl.FRAMEBUFFER, noise.fbo)
    draw()

    gl.useProgram(shapeProg)
    gl.uniform1f(loc(shapeProg)("u_structuralMoveTime"), smt)
    gl.uniform1f(loc(shapeProg)("u_movementNoiseTime"), mnt)
    gl.uniform2f(loc(shapeProg)("u_movementNoiseXYTime"), moveTime * base * msx, moveTime * base * (simW / simH) * msy)
    gl.bindFramebuffer(gl.FRAMEBUFFER, shape.fbo)
    draw()

    // Main pass (Techtonic drawSimPass).
    const next = 1 - current
    gl.bindFramebuffer(gl.FRAMEBUFFER, feedback[next].fbo)
    gl.viewport(0, 0, simW, simH)
    gl.useProgram(simProg)
    const u = loc(simProg)
    gl.uniform1f(u("u_frame"), frame)
    gl.uniform1f(u("u_time"), time)
    gl.uniform1f(u("u_edgePhase"), (time * RESET_EDGE_PHASE_RATE) % 1)
    gl.uniform1f(u("u_resetThresholdVariance"), varianceAt(time, params.resetVarianceStart, params.resetVarianceEnd))
    gl.uniform1f(u("u_movementThresholdVariance"), varianceAt(time, params.movementVarianceStart, params.movementVarianceEnd))
    gl.uniform1i(u("u_fullReset"), fullReset ? 1 : 0)
    const w = Math.max(1, layout.width) / cssW
    const h = Math.max(1, layout.height) / cssH
    gl.uniform4f(u("u_sourceRect"), (1 - w) / 2, (1 - h) / 2, w, h)
    gl.uniform1i(u("u_sourceTile"), layout.tile ? 1 : 0)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, feedback[current].tex)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, noise.tex)
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, shape.tex)
    gl.activeTexture(gl.TEXTURE3)
    gl.bindTexture(gl.TEXTURE_2D, source)
    draw()
    current = next
    frame++
  }

  const render = (mode: OutputMode) => {
    if (!feedback.length) return
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(outProg)
    gl.uniform1i(loc(outProg)("u_mode"), mode)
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
    gl.deleteTexture(source)
    gl.deleteBuffer(quad)
    // No loseContext: React's dev double-mount reuses the same canvas, and a lost context can't
    // be had back synchronously. The context goes with the canvas on unmount.
    for (const p of [noiseProg, shapeProg, simProg, outProg]) gl.deleteProgram(p)
  }

  return { resize, upload, place, step, render, clear, dispose }
}

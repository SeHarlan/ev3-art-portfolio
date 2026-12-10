// The live wallpaper's WebGL2 engine (SCOTT-1077): Techtonic engine 2.0's movement
// (renderer.ts renderNoisePasses / drawSimPass) over a ping-pong feedback whose resets read
// the window's icon, then an output pass with the palette treatment.
import { THRESHOLDS } from "@/data/dither"
import { BLOCK_NOISE_FRAG, MOVEMENT_SHAPE_FRAG, OUTPUT_FRAG, QUAD_VERT, SIM_FRAG } from "./shaders"
import { varianceAt, WallpaperParams } from "./params"

/** Sim steps per second, as Techtonic's SIM_FPS. */
export const SIM_FPS = 30
// Per-frame rates written against 60 fps scale by this (Techtonic's FPS_SCALE).
const FPS_SCALE = 60 / SIM_FPS
const BASE_ASPECT = 4 / 3
const START_SECONDS = 33

// Techtonic's renderer constants for the organic fields.
const ORGANIC_MOVE_TIME_PER_SEC = FPS_SCALE
const STRUCTURAL_TIME_MULT = 0.0025
const RESET_NOISE_TIME_MULT = 3.0
const MOVEMENT_NOISE_TIME_MULT = 0.008
const MOVEMENT_NOISE_DISABLED_TIME_MULT_FACTOR = 2
const STRUCTURAL_NOISE_DISABLED_TIME_MULT_FACTOR = 3.0
const RESET_THRESHOLD = 0.4
const EXTRA_SHAPE_THRESHOLD = 0.0567
const EXTRA_STUTTER_THRESHOLD = 0.2
const BLOCK_TIME_MULT = 1.1

export const BAYER_THRESHOLDS = new Float32Array(THRESHOLDS)

/** The output pass: 0 as is, 1 gray, 2 1-bit Bayer dither. */
export type OutputMode = 0 | 1 | 2

export interface WallpaperEngine {
  /**
   * Sizes the output to the desktop. The feedback runs at the desktop's CSS size, one sim pixel
   * per CSS pixel, so a whole-number icon scale stays even.
   */
  resize: (cssWidth: number, cssHeight: number, dpr: number) => void;
  /**
   * The icon and its size on the desktop, CSS px, centered on the pixel grid; outside it the plain
   * color shows. Uploads only a new image, nearest-neighbor filtered; false while it hasn't loaded.
   */
  setIcon: (icon: HTMLImageElement, width: number, height: number) => boolean;
  /**
   * One sim step; with `fullReset`, the whole feedback becomes the source. With `settle`, nothing
   * moves and every region heals back to the icon.
   */
  step: (fullReset: boolean, settle: boolean) => void;
  /** Draws the feedback to the canvas with the palette treatment. */
  render: (mode: OutputMode) => void;
  /** Clears the canvas to transparent, so the plain color shows. */
  clear: () => void;
  dispose: () => void;
}

const compile =(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader => {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed")
  return shader
}

/** Links `frag` with the full-screen quad's vertex shader; throws with the info log on failure. */
export const link = (gl: WebGL2RenderingContext, frag: string): WebGLProgram => {
  const program = gl.createProgram()!
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, QUAD_VERT))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, frag))
  gl.bindAttribLocation(program, 0, "a_position")
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "program link failed")
  return program
}

/** Uniform locations of `program`, each looked up once. */
export const uniforms = (gl: WebGL2RenderingContext, program: WebGLProgram) => {
  const cache = new Map<string, WebGLUniformLocation | null>()
  return (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name))
    return cache.get(name)!
  }
}

/** Binds the full-screen quad `link`'s vertex shader draws, blending off; returns its buffer. */
export const quad = (gl: WebGL2RenderingContext): WebGLBuffer => {
  const buffer = gl.createBuffer()!
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.disable(gl.BLEND)
  return buffer
}

/** An empty RGBA8 texture, nearest-neighbor, clamped to its edges. */
export const texture = (gl: WebGL2RenderingContext, w: number, h: number): WebGLTexture => {
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return tex
}

export interface Target { tex: WebGLTexture; fbo: WebGLFramebuffer }

/** A texture and the framebuffer that draws into it. */
export const target = (gl: WebGL2RenderingContext, w: number, h: number): Target => {
  const tex = texture(gl, w, h)
  const fbo = gl.createFramebuffer()!
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
  return { tex, fbo }
}

/** The engine on `canvas`, or none when WebGL2 isn't there. */
export const createWallpaperEngine = (canvas: HTMLCanvasElement, params: WallpaperParams): WallpaperEngine | null => {
  const gl = canvas.getContext("webgl2", {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
    // The idle melt's capture (SCOTT-1083) reads the canvas back with toDataURL; without this it
    // reads blank between draws.
    preserveDrawingBuffer: true,
  })
  if (!gl) return null

  const noiseProg = link(gl, BLOCK_NOISE_FRAG)
  const shapeProg = link(gl, MOVEMENT_SHAPE_FRAG)
  const simProg = link(gl, SIM_FRAG)
  const outProg = link(gl, OUTPUT_FRAG)
  const noiseU = uniforms(gl, noiseProg)
  const shapeU = uniforms(gl, shapeProg)
  const simU = uniforms(gl, simProg)
  const outU = uniforms(gl, outProg)

  const quadBuffer = quad(gl)

  // The icon, nearest-neighbor both ways, so its pixels stay hard.
  const source = texture(gl, 1, 1)
  let icon: HTMLImageElement | null = null
  let iconW = 1
  let iconH = 1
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

  const noiseDomain = (u: (name: string) => WebGLUniformLocation) => {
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
    noiseDomain(noiseU)
    gl.uniform1f(noiseU("u_resetNoiseTimeMult"), RESET_NOISE_TIME_MULT)

    gl.useProgram(shapeProg)
    noiseDomain(shapeU)
    gl.uniform2f(shapeU("u_movementShapeScaling"), ...params.movementShapeScaling)

    gl.useProgram(simProg)
    const u = simU
    gl.uniform1i(u("u_texture"), 0)
    gl.uniform1i(u("u_blockNoiseTex"), 1)
    gl.uniform1i(u("u_movementShapeTex"), 2)
    gl.uniform1i(u("u_source"), 3)
    gl.uniform2f(u("u_resolution"), simW, simH)
    gl.uniform3f(u("u_seedOffset"), ...params.shaderOffset)
    gl.uniform1f(u("u_blockTimeMult"), BLOCK_TIME_MULT)
    gl.uniform1f(u("u_moveSpeed"), params.moveSpeed * FPS_SCALE)
    gl.uniform1f(u("u_resetEdgeThreshold"), 1 - Math.pow(1 - params.resetEdgeThreshold, FPS_SCALE))
    gl.uniform2f(u("u_extraMoveStutterScale"), ...params.extraMoveStutterScale)
    gl.uniform1f(u("u_extraMoveStutterThreshold"), EXTRA_STUTTER_THRESHOLD)
    gl.uniform2f(u("u_extraFallStutterScale"), ...params.extraFallStutterScale)
    gl.uniform1f(u("u_extraFallStutterThreshold"), EXTRA_STUTTER_THRESHOLD)
    gl.uniform1i(u("u_defaultWaterfallMode"), params.defaultWaterfallMode ? 1 : 0)
    gl.uniform2f(u("u_blocking"), grid.x, grid.y)
    gl.uniform1i(u("u_fxWithBlocking"), params.fxWithBlocking ? 1 : 0)
    gl.uniform1f(u("u_shouldMoveThreshold"), params.shouldMoveThreshold)
    gl.uniform1f(u("u_shouldFallThreshold"), params.shouldFallThreshold)
    gl.uniform1f(u("u_extraMoveShapeThreshold"), EXTRA_SHAPE_THRESHOLD)
    gl.uniform1f(u("u_extraFallShapeThreshold"), EXTRA_SHAPE_THRESHOLD)
    gl.uniform1f(u("u_resetThreshold"), RESET_THRESHOLD)
    placeIcon()

    gl.useProgram(outProg)
    gl.uniform1i(outU("u_sim"), 0)
    gl.uniform1fv(outU("u_bayer"), BAYER_THRESHOLDS)
    gl.uniform1f(outU("u_height"), canvas.height)

    // Units 1-3 hold the same textures until the next resize; each step binds only unit 0.
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, noise!.tex)
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, shape!.tex)
    gl.activeTexture(gl.TEXTURE3)
    gl.bindTexture(gl.TEXTURE_2D, source)
  }

  /** The icon's rect in the sim, in texture coords: whole sim pixels, corner on the grid. Sim program in use. */
  const placeIcon = () => {
    const x = Math.floor((simW - iconW) / 2)
    const y = Math.floor((simH - iconH) / 2)
    gl.uniform4f(simU("u_sourceRect"), x / simW, y / simH, iconW / simW, iconH / simH)
  }

  const resize = (cssWidth: number, cssHeight: number, dpr: number) => {
    const deviceW = Math.max(1, Math.round(cssWidth * dpr))
    const deviceH = Math.max(1, Math.round(cssHeight * dpr))
    // Assigning the size clears the canvas, even to the same value.
    if (canvas.width !== deviceW) canvas.width = deviceW
    if (canvas.height !== deviceH) canvas.height = deviceH
    const w = Math.max(1, Math.round(cssWidth))
    const h = Math.max(1, Math.round(cssHeight))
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

  const setIcon = (el: HTMLImageElement, width: number, height: number): boolean => {
    if (!el.complete || !el.naturalWidth || !el.naturalHeight) return false
    if (el !== icon) {
      gl.activeTexture(gl.TEXTURE3)
      gl.bindTexture(gl.TEXTURE_2D, source)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      icon = el
    }
    iconW = Math.max(1, Math.round(width))
    iconH = Math.max(1, Math.round(height))
    gl.useProgram(simProg)
    placeIcon()
    return true
  }

  const draw = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

  const step = (fullReset: boolean, settle: boolean) => {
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
    gl.uniform1f(noiseU("u_structuralMoveTime"), smt)
    gl.bindFramebuffer(gl.FRAMEBUFFER, noise.fbo)
    draw()

    gl.useProgram(shapeProg)
    gl.uniform1f(shapeU("u_structuralMoveTime"), smt)
    gl.uniform1f(shapeU("u_movementNoiseTime"), mnt)
    gl.uniform2f(shapeU("u_movementNoiseXYTime"), moveTime * base * msx, moveTime * base * (simW / simH) * msy)
    gl.bindFramebuffer(gl.FRAMEBUFFER, shape.fbo)
    draw()

    // Main pass (Techtonic drawSimPass).
    const next = 1 - current
    gl.bindFramebuffer(gl.FRAMEBUFFER, feedback[next].fbo)
    gl.viewport(0, 0, simW, simH)
    gl.useProgram(simProg)
    const u = simU
    gl.uniform1f(u("u_frame"), frame)
    gl.uniform1f(u("u_time"), time)
    // Reset-edge shimmer, one cycle a second (Techtonic's RESET_EDGE_PHASE_RATE).
    gl.uniform1f(u("u_edgePhase"), time % 1)
    gl.uniform1f(u("u_resetThresholdVariance"), varianceAt(time, params.resetVarianceStart, params.resetVarianceEnd))
    gl.uniform1f(u("u_movementThresholdVariance"), varianceAt(time, params.movementVarianceStart, params.movementVarianceEnd))
    gl.uniform1i(u("u_fullReset"), fullReset ? 1 : 0)
    gl.uniform1i(u("u_settle"), settle ? 1 : 0)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, feedback[current].tex)
    draw()
    current = next
    frame++
  }

  const render = (mode: OutputMode) => {
    if (!feedback.length) return
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(outProg)
    gl.uniform1i(outU("u_mode"), mode)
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
    gl.deleteBuffer(quadBuffer)
    // No loseContext: React's dev double-mount reuses the same canvas, and a lost context can't
    // be had back synchronously. The context goes with the canvas on unmount.
    for (const p of [noiseProg, shapeProg, simProg, outProg]) gl.deleteProgram(p)
  }

  return { resize, setIcon, step, render, clear, dispose }
}

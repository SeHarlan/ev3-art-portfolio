// GLSL for the live wallpaper (SCOTT-1077), ported from Techtonic engine 2.0
// (Techtonic/packages/techtonic/src/engine/shaders). Its #include chunks are inlined here.
// Kept: the block-noise reset field, the four-direction movement mask, the stepped movement
// and the reset decision. initColor is the icon at the pixel's own position.

import { LUMA_WEIGHTS } from "@/data/dither"

export const QUAD_VERT = `#version 300 es
in vec2 a_position;
out vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`

// The PCG hash both noise and the sim's random() build on.
const PCG3D = `
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
`

/** Techtonic's stepped shift: a fractional rate becomes whole pixels on some frames. Shared with the idle melt (SCOTT-1083). */
export const STEPPED_SHIFT = `
float steppedTexelShift(float v, float frame) {
  float whole = floor(v);
  float fr = v - whole;
  return whole + floor(frame * fr) - floor((frame - 1.0) * fr);
}
`

/**
 * Seeded value noise on the PCG hash, with the seed uniform it reads; the idle melt
 * (SCOTT-1083) shares it.
 */
export const NOISE3D = `
uniform vec3 u_seedOffset;
${PCG3D}
float random3D(vec3 st) {
  uvec3 h = pcg3d(floatBitsToUint(st + u_seedOffset));
  return float(h.x) * (1.0 / 4294967296.0);
}

float noise3D(vec3 st) {
  st += u_seedOffset;
  vec3 i = floor(st);
  vec3 f = fract(st);
  float a = random3D(i);
  float b = random3D(i + vec3(1.0, 0.0, 0.0));
  float c = random3D(i + vec3(0.0, 1.0, 0.0));
  float d = random3D(i + vec3(1.0, 1.0, 0.0));
  float e = random3D(i + vec3(0.0, 0.0, 1.0));
  float fc = random3D(i + vec3(1.0, 0.0, 1.0));
  float g = random3D(i + vec3(0.0, 1.0, 1.0));
  float h = random3D(i + vec3(1.0, 1.0, 1.0));
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, fc, u.x), mix(g, h, u.x), u.y), u.z);
}
`

// chunks/blockNoiseDomain.glsl, with the uniforms it reads.
const BLOCK_NOISE_DOMAIN = `
uniform vec2 u_blocking;
uniform vec2 u_blackNoiseScale;
uniform float u_structuralMoveTime;
uniform float u_domainWarpAmount;
uniform int u_patternMode;
uniform float u_patternStrength;
uniform float u_patternFreq;
uniform vec2 u_canvasResolution;
${NOISE3D}

float structuralNoise(vec2 st, float t) {
  return noise3D(vec3(st, t));
}

vec2 blockNoiseDomain(vec2 texCoord) {
  vec2 noiseSt = floor(texCoord * u_blocking) * u_blackNoiseScale;
  vec2 patternOffset = vec2(0.0);
  if (u_patternMode > 0) {
    vec2 uv = texCoord - vec2(0.5);
    float pattern = 0.0;
    vec2 shapeUv = uv * u_canvasResolution / min(u_canvasResolution.x, u_canvasResolution.y);
    if (u_patternMode == 1) {
      pattern = sin(length(shapeUv * 0.9) * u_patternFreq * 6.2832) * 0.5 + 0.5;
    } else if (u_patternMode == 3) {
      float ridgeNoise = structuralNoise(noiseSt * 0.8 + 333.0, u_structuralMoveTime);
      pattern = 1.0 - abs(2.0 * ridgeNoise - 1.0);
    } else if (u_patternMode == 4) {
      float rect = max(abs(shapeUv.x), abs(shapeUv.y));
      pattern = sin(rect * u_patternFreq * 6.2832) * 0.5 + 0.5;
    } else if (u_patternMode == 5 || u_patternMode == 6) {
      float dist = u_patternMode == 5 ? length(shapeUv * 0.9) : max(abs(shapeUv.x), abs(shapeUv.y));
      pattern = 1.0 - smoothstep(0.32, 0.35, dist * 1.25);
    }
    patternOffset = vec2(pattern) * u_patternStrength;
  }
  float warp = structuralNoise(noiseSt * 0.5 + 500.0, u_structuralMoveTime * 0.05);
  return noiseSt + vec2(warp) * u_domainWarpAmount + patternOffset;
}
`

/** blockNoise.frag, the R channel (the reset noise) only. */
export const BLOCK_NOISE_FRAG = `#version 300 es
precision highp float;
uniform float u_resetNoiseTimeMult;
in vec2 v_texCoord;
out vec4 fragColor;
${BLOCK_NOISE_DOMAIN}
void main() {
  vec2 noiseSt = blockNoiseDomain(v_texCoord);
  fragColor = vec4(structuralNoise(noiseSt, u_structuralMoveTime * u_resetNoiseTimeMult), 0.0, 0.0, 1.0);
}`

/** movementShape.frag: the four-direction blob mask (R left, G right, B up, A down). */
export const MOVEMENT_SHAPE_FRAG = `#version 300 es
precision highp float;
uniform float u_movementNoiseTime;
uniform vec2 u_movementNoiseXYTime;
uniform vec2 u_movementShapeScaling;
in vec2 v_texCoord;
out vec4 fragColor;
${BLOCK_NOISE_DOMAIN}
void main() {
  float t = u_movementNoiseTime;
  vec2 leftDomain = blockNoiseDomain(fract(v_texCoord * u_movementShapeScaling + vec2(u_movementNoiseXYTime.x, 0.0)));
  vec2 rightDomain = blockNoiseDomain(fract(v_texCoord * u_movementShapeScaling + vec2(-u_movementNoiseXYTime.x, 0.0)));
  vec2 downDomain = blockNoiseDomain(fract(v_texCoord * u_movementShapeScaling + vec2(0.0, u_movementNoiseXYTime.y)));
  vec2 upDomain = blockNoiseDomain(fract(v_texCoord * u_movementShapeScaling + vec2(0.0, -u_movementNoiseXYTime.y)));
  float leftNoise = structuralNoise(leftDomain, t);
  float rightNoise = structuralNoise(rightDomain + vec2(11.31, 11.31), 1.1 + t);
  float downNoise = structuralNoise(downDomain + vec2(173.29, 173.29), 2.2 + t);
  float upNoise = structuralNoise(upDomain + vec2(111.11, 111.11), 3.3 + t);
  fragColor = vec4(leftNoise, rightNoise, upNoise, downNoise);
}`

/** main.frag sections 2 and 4 and the reset decision, with initColor read from the icon. */
export const SIM_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_texture;
uniform sampler2D u_blockNoiseTex;
uniform sampler2D u_movementShapeTex;
uniform sampler2D u_source;
uniform vec2 u_resolution;
uniform vec3 u_seedOffset;
uniform float u_frame;
uniform float u_time;
uniform float u_edgePhase;
uniform float u_blockTimeMult;
uniform float u_moveSpeed;
uniform float u_resetEdgeThreshold;
uniform vec2 u_extraMoveStutterScale;
uniform float u_extraMoveStutterThreshold;
uniform vec2 u_extraFallStutterScale;
uniform float u_extraFallStutterThreshold;
uniform bool u_defaultWaterfallMode;
uniform vec2 u_blocking;
uniform bool u_fxWithBlocking;
uniform float u_shouldMoveThreshold;
uniform float u_shouldFallThreshold;
uniform float u_extraMoveShapeThreshold;
uniform float u_extraFallShapeThreshold;
uniform float u_resetThreshold;
// Settling: nothing moves and every region heals back to the icon (SCOTT-1083: art is up).
uniform bool u_settle;
uniform float u_resetThresholdVariance;
uniform float u_movementThresholdVariance;
// The whole frame becomes the source: the first frame, and each change of active window.
uniform bool u_fullReset;
// Where the source sits, in texture coords: xy its corner, zw its size. Outside it is
// transparent, so the plain color shows.
uniform vec4 u_sourceRect;

in vec2 v_texCoord;
out vec4 fragColor;

const float BG_BASE_HEIGHT = 1080.;
const float MOVE_RATE_BASE_PX = 100.;
${PCG3D}
float random(vec2 st) {
  uvec3 h = pcg3d(floatBitsToUint(vec3(st.xyx) + u_seedOffset));
  return float(h.x) * (1.0 / 4294967296.0);
}

${STEPPED_SHIFT}
void decodeMaskDirections(vec2 uv, float hThresh, float vThresh,
                          out bool hMoves, out bool vMoves, out float hDir, out float vDir) {
  vec4 m = texture(u_movementShapeTex, uv);
  bool L = m.r < hThresh;
  bool R = m.g < hThresh;
  bool U = m.b < vThresh;
  bool D = m.a < vThresh;
  hMoves = L || R;
  vMoves = U || D;
  hDir = hMoves ? float(L) - float(R) : 1.0;
  vDir = vMoves ? float(D) - float(U) : 1.0;
}

vec4 sourceAt(vec2 st) {
  vec2 uv = (st - u_sourceRect.xy) / u_sourceRect.zw;
  if (any(lessThan(uv, vec2(0.))) || any(greaterThan(uv, vec2(1.)))) return vec4(0.);
  return texture(u_source, uv);
}

void main() {
  vec2 st = v_texCoord;
  vec2 orgSt = st;
  vec4 initColor = sourceAt(orgSt);
  if (u_fullReset) {
    fragColor = initColor;
    return;
  }

  vec2 blockingSt = floor(orgSt * u_blocking);
  vec2 blockCellUV = (blockingSt + 0.5) / u_blocking;

  // 2. Movement-mask decode.
  float shouldMoveThreshold = max(0.0, u_shouldMoveThreshold * u_movementThresholdVariance);
  float shouldFallThreshold = max(0.0, u_shouldFallThreshold * u_movementThresholdVariance);
  float extraMoveShapeThreshold = max(0.0, u_extraMoveShapeThreshold * u_movementThresholdVariance);
  float extraFallShapeThreshold = max(0.0, u_extraFallShapeThreshold * u_movementThresholdVariance);

  bool shouldMove, shouldFall;
  float direction, fallDirection;
  decodeMaskDirections(blockCellUV, shouldMoveThreshold, shouldFallThreshold,
    shouldMove, shouldFall, direction, fallDirection);

  bool inExtraMove, inExtraFall;
  float extraDirection, extraFallDirection;
  decodeMaskDirections(fract(0.5 + blockCellUV * 2.), extraMoveShapeThreshold, extraFallShapeThreshold,
    inExtraMove, inExtraFall, extraDirection, extraFallDirection);

  // 3. The reset field.
  bool willReset = u_settle || texture(u_blockNoiseTex, blockCellUV).r < u_resetThreshold * u_resetThresholdVariance;

  // 4. Movement offset + edge wrapping.
  float moveTime = u_time * 2.;
  bool extraMoves = random(floor(orgSt * u_extraMoveStutterScale) + moveTime + 1.49) < u_extraMoveStutterThreshold && inExtraMove;
  if (extraMoves && !shouldMove) direction = extraDirection;
  bool extraFall = random(floor(orgSt * u_extraFallStutterScale) + moveTime + 2.) < u_extraFallStutterThreshold && inExtraFall;
  if (extraFall && !shouldFall) fallDirection = extraFallDirection;
  if (u_settle) shouldMove = shouldFall = extraMoves = extraFall = false;

  float texelRate = u_moveSpeed * MOVE_RATE_BASE_PX * (u_resolution.y / BG_BASE_HEIGHT) * 2.;

  float moveAmount = 0.0;
  if (shouldMove || extraMoves) {
    moveAmount = direction * steppedTexelShift(texelRate, u_frame) / u_resolution.x;
  }
  float fallAmount = 0.0;
  if (shouldFall || extraFall) {
    float texelRateY = texelRate;
    if (u_defaultWaterfallMode) {
      float waterX = u_fxWithBlocking ? blockingSt.x : floor(orgSt.x * (u_resolution.x / 2.));
      float blockTime = floor(u_time * u_blockTimeMult);
      float waterFallVariance = 0.5 - random(vec2(waterX, blockTime));
      texelRateY = texelRate * (1.1 + waterFallVariance);
    }
    fallAmount = fallDirection * steppedTexelShift(texelRateY, u_frame) / u_resolution.y;
  }
  st.x += moveAmount;
  st.y += fallAmount;

  vec2 margin = (1.0 / u_resolution) * 2.;
  if (shouldMove && (st.x >= 1. - margin.x || st.x <= margin.x)) {
    if (direction < 0. && st.x < margin.x) st.x = 1. - st.x;
    if (direction > 0. && st.x > 1. - margin.x) st.x = mod(st.x + margin.x, 1.);
  }
  if (shouldFall && (st.y >= 1. - margin.y || st.y <= margin.y)) {
    if (fallDirection < 0. && st.y < margin.y) st.y = 1. - st.y;
    if (fallDirection > 0. && st.y > 1. - margin.y) st.y = mod(st.y + margin.y, 1.);
  }

  // 6. Reset: inside reset regions that aren't moving, pixels heal back to the source.
  bool resetEdge = random(2. * orgSt + u_edgePhase) < u_resetEdgeThreshold;
  bool useReset = !shouldMove && !shouldFall && willReset && resetEdge;

  vec4 color = texture(u_texture, st);
  if (useReset) color = initColor;
  fragColor = color;
}`

/**
 * The output pass, at device pixels: the palette treatment the icons get (data/dither.ts).
 * Mode 0 as is, 1 luma gray, 2 the 8×8 Bayer dither to pure black and white, counted from
 * the canvas's top-left as ditherPixels does. Writes premultiplied alpha.
 */
export const OUTPUT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_sim;
uniform int u_mode;
uniform float u_bayer[64];
uniform float u_height;
in vec2 v_texCoord;
out vec4 fragColor;
void main() {
  vec4 c = texture(u_sim, v_texCoord);
  vec3 rgb = c.rgb;
  float a = c.a;
  float luma = dot(rgb, vec3(${LUMA_WEIGHTS.join(", ")}));
  if (u_mode == 1) {
    rgb = vec3(luma);
  } else if (u_mode == 2) {
    int x = int(gl_FragCoord.x);
    int y = int(u_height - gl_FragCoord.y);
    float v = luma > u_bayer[(y % 8) * 8 + (x % 8)] ? 1.0 : 0.0;
    rgb = vec3(v);
    a = a < 0.5 ? 0.0 : 1.0;
  }
  fragColor = vec4(rgb * a, a);
}`

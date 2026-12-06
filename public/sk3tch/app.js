// Sk3tch app bundle: sk3tch packages/sketch-engine dist/app.js at d3f0ef33 (branch goodaf/SCOTT-1074-sk3tch-canvas-shapes). Don't edit; rebuild there (bun run --cwd packages/sketch-engine build) and copy.
const fo = (e) => Math.max(2, Math.floor(e / 2) * 2), ia = [
  [1, 256],
  [0.5, 44],
  [0.25, 33]
], Qo = Math.max(...ia.map(([e]) => e));
function Oa(e, n) {
  return n ? Math.max(1, Qo / e) : 1;
}
function Na() {
  return { width: 1440 * Qo, height: 1080 * Qo };
}
const No = [0.09, 0.07, 0.1], Ho = 333, Io = 30, Jo = 1 / 180, ur = 0.5;
function la(e) {
  let n = e;
  return function() {
    let o = n += 1831565813;
    return o = Math.imul(o ^ o >>> 15, o | 1), o ^= o + Math.imul(o ^ o >>> 7, o | 61), ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Ha(e) {
  let n = 1779033703 ^ e.length;
  for (let o = 0; o < e.length; o++)
    n = Math.imul(n ^ e.charCodeAt(o), 3432918353), n = n << 13 | n >>> 19;
  return n = Math.imul(n ^ n >>> 16, 2246822507), n = Math.imul(n ^ n >>> 13, 3266489909), (n ^ n >>> 16) >>> 0;
}
function sa(e) {
  return Ha(e);
}
function ca() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function Xa(e) {
  const n = sa(e), o = la(n ^ 2654435769);
  return [
    o() * Ho,
    o() * Ho,
    o() * Ho
  ];
}
function kn(e, n = Math.random) {
  if (e.length === 0) return;
  const o = e.reduce(
    (t, [, c]) => t + Math.max(0, c),
    0
  );
  if (o === 0) return;
  const a = n() * o;
  let i = 0;
  for (const [t, c] of e)
    if (i += Math.max(0, c), a <= i)
      return t;
  return e[e.length - 1][0];
}
const Ga = {
  name: "Primary",
  colors: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ],
  useColorCycle: !0
}, wr = [
  {
    name: "B&W",
    colors: [
      [0.66, 0.66, 0.66],
      [0.33, 0.33, 0.33],
      [1, 1, 1]
    ],
    useColorCycle: !1
  },
  {
    name: "CMY",
    colors: [
      [1, 0, 1],
      [1, 1, 0],
      [0, 1, 1]
    ],
    useColorCycle: !1
  },
  {
    name: "Y2K",
    colors: [
      [0, 0.25, 1],
      [0, 0.9, 0.9],
      [0.75, 0, 1]
    ],
    useColorCycle: !1
  },
  {
    name: "Win95",
    colors: [
      [0, 0.5, 0.55],
      [0, 0, 0.55],
      [0.85, 0.85, 0.85]
    ],
    useColorCycle: !1
  },
  {
    name: "Matrix",
    colors: [
      [0, 0.2, 0.1],
      [0, 1, 0.25],
      [0.6, 1, 0.65]
    ],
    useColorCycle: !1
  },
  {
    name: "Bondi Blue",
    colors: [
      [0, 0.35, 0.3],
      [0.1, 0.6, 0.7],
      [0.9, 0.95, 1]
    ],
    useColorCycle: !1
  },
  {
    name: "Jazz Cup",
    colors: [
      [0, 0.9, 1],
      [0.2, 0.1, 0.5],
      [0.85, 0.35, 0.7]
    ],
    useColorCycle: !1
  },
  {
    name: "Lava Lamp",
    colors: [
      [0.5, 0, 0],
      [1, 0.3, 0],
      [1, 0.7, 0.1]
    ],
    useColorCycle: !1
  }
];
function Va(e = Math.random) {
  return e() < 0.5 ? Ga : wr[Math.floor(e() * wr.length)];
}
function er(e) {
  const n = sa(e), o = Xa(e), a = la(n), i = (V, M) => a() * (M - V) + V;
  a();
  const t = 0.33, c = [
    i(222, 1111),
    i(222, 1111)
  ], d = [
    i(50, 150),
    i(0.1, 1)
  ], u = kn(
    [
      [0.4, 1],
      [0.5, 3],
      [0.6, 4],
      [0.7, 8],
      [0.9, 4]
    ],
    a
  ), g = [
    i(50, 100),
    i(100, 1e3)
  ], p = [
    g[1],
    g[0]
  ], f = kn(
    [
      ["normal", 389],
      ["chunky", 22],
      ["glitchy", 22]
    ],
    a
  ), v = kn(
    [
      [!0, f === "normal" ? 6 : 1],
      [!1, 2]
    ],
    a
  ), x = Va(a);
  let T = Jo;
  x.useColorCycle && (T = kn(
    [
      [!1, 311],
      [!0, 22]
    ],
    a
  ) ? ur : Jo);
  const C = kn(
    [
      ["two", 4],
      ["grow", 1],
      ["breathe", 1]
    ],
    a
  ), O = kn(
    [
      [0, 33],
      // linear (classic stripes)
      [1, 33],
      // dots
      [2, 0],
      // diagonal stripes
      [3, 33],
      // plaid
      [4, 0],
      // zigzag
      [5, 33],
      // sawtooth
      [6, 0],
      // wavy
      [7, 33],
      // hyperbolic
      [8, 33],
      // saddle
      [9, 33],
      // zone plate
      [10, 231]
      // noise, half of all seeds: the sum of the weights above
    ],
    a
  ), y = kn(ia, a), L = i(25e-4, 75e-4), F = a() > 11 / 333 ? 1 : 3, I = Math.floor(a() * 1111) + 1, G = a(), j = f === "chunky" ? 8 + G * 4 : f === "glitchy" ? 80 + G * 40 : 1, $ = a(), h = f === "chunky" ? 2 : f === "glitchy" ? $ < 0.5 ? 8 : 0.1 : 1;
  return {
    seed: e,
    shaderOffset: o,
    chunkType: f,
    canvasScale: y,
    moveSpeed: L,
    moveSpeedMult: j,
    checkerScale: h,
    gradientBlockPattern: O,
    noiseMultiplier: I,
    defaultWaterfallMode: v,
    resetEdgeThreshold: t,
    dirtNoiseScale: c,
    blankStaticScale: d,
    blankStaticThreshold: u,
    extraFallStutterScale: g,
    extraMoveStutterScale: p,
    cycleColorHueBaseSpeed: T,
    backgroundStyle: C,
    palette: x,
    globalBloomMult: F
  };
}
function Wa(e) {
  const { canvasScale: n } = er(e);
  return { width: 1440 * n, height: 1080 * n };
}
function ua(e) {
  const n = [];
  if (e.chunkType === "glitchy" && n.push("Corrupted"), e.chunkType === "chunky" && n.push("Macroblocked"), e.cycleColorHueBaseSpeed === ur && n.push("Overclocked"), e.globalBloomMult > 1 && n.push("Blown Out"), n.length === 0) return "None";
  const o = Math.max(...n.map((i) => i.length));
  let a = "";
  for (let i = 0; i <= o; i++)
    for (const t of n) t[i] && (a += t[i]);
  return a;
}
const Ya = {
  0: "Linear",
  1: "Dots",
  2: "Diagonal",
  3: "Plaid",
  4: "Zigzag",
  5: "Ramps",
  6: "Wavy",
  7: "Hyperbolic",
  8: "Saddle",
  9: "Zone Plate",
  10: "Noise"
}, qa = {
  two: "Checkered",
  grow: "Grow",
  breathe: "Breathe"
}, $a = {
  0.4: "Heavy",
  0.5: "Dense",
  0.6: "Medium",
  0.7: "Light",
  0.9: "Sparse"
};
function Ka(e) {
  const n = 1440 * e.canvasScale, o = 1080 * e.canvasScale, a = Math.sqrt(
    Math.max(1, n / e.dirtNoiseScale[0]) * Math.max(1, o / e.dirtNoiseScale[1])
  );
  return a < 1.6 ? "Fine" : a < 2.3 ? "Medium" : "Coarse";
}
function Za(e) {
  return [
    ["Sketch Seed", e.seed],
    ["Color Palette", e.palette.name],
    ["Resolution", `${1440 * e.canvasScale}x${1080 * e.canvasScale}`],
    ["Gem", Ya[e.gradientBlockPattern] ?? e.gradientBlockPattern],
    ...e.gradientBlockPattern === 10 ? [["Noise Multiplier", e.noiseMultiplier]] : [],
    ["Movement Speed", (e.moveSpeed * e.moveSpeedMult).toFixed(3)],
    ["Background", qa[e.backgroundStyle]],
    ["Static Density", $a[e.blankStaticThreshold] ?? e.blankStaticThreshold],
    ["Static Grain", Ka(e)],
    ["Error", ua(e)]
  ].map(([o, a]) => ({ trait_type: o, value: String(a) }));
}
const ja = ["two", "grow", "breathe"], Qa = ["normal", "chunky", "glitchy"], Ja = "square", tr = !1, fa = !1;
var ei = `#version 300 es
in vec2 a_position;
in vec2 a_texCoord;

out vec2 v_texCoord;

void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
}`, ti = `#version 300 es

precision highp float;

precision highp int;

uniform sampler2D u_texture;
uniform vec2 u_resolution;

uniform float u_staticLoopPhase;

uniform float u_steppedHuePhase;

uniform float u_staticCyclesBlank;
uniform float u_staticCyclesBlock;
uniform float u_staticCyclesEdge;
uniform float u_pixelDensity;

uniform float u_brushFrameCount, u_brushTime;

uniform float u_brushLoopFrames;

uniform float u_brushBlockTime;
uniform vec3 u_seedOffset;
uniform float u_targetFps;

uniform int u_chunkType;

uniform float u_checkerScale;
uniform float u_moveSpeed;
uniform float u_resetEdgeThreshold;
uniform float u_staticResetThreshold;
uniform vec2 u_extraMoveStutterScale;
uniform float u_extraMoveStutterThreshold;
uniform vec2 u_extraFallStutterScale;
uniform float u_extraFallStutterThreshold;
uniform float u_fallWaterfallMult;
uniform vec2 u_dirtNoiseScale;
uniform float u_ribbonDirtThreshold;
uniform vec2 u_blankStaticScale;
uniform float u_blankStaticThreshold;
uniform float u_blankStaticTimeMult;
uniform bool u_useColorCycle;

uniform int u_bgStyle;

uniform int u_gradientBlockPattern;
uniform uint u_noiseMultiplier;
uniform vec3 u_staticColor1;
uniform vec3 u_staticColor2;
uniform vec3 u_staticColor3;
uniform float u_globalFreeze;

uniform float u_noiseFreeze;

uniform sampler2D u_resolvedTexture;
uniform sampler2D u_movementTexture;
uniform sampler2D u_paintTexture;

in vec2 v_texCoord;
out vec4 fragColor;

const float PI = 3.14159265;

const float DRAW_ACTIVE_THRESHOLD = 0.25;
const float DRAW_SHIFT_THRESHOLD = 0.5;
const float DRAW_DIRECTION_THRESHOLD = 0.75;

const float R_STRAIGHT_RIGHT_MAX = 0.6875;
const float R_STRAIGHT_LEFT_MAX = 0.9375;

const float G_TRICKLE_MAX = 0.40;
const float G_STRAIGHT_DOWN_MAX = 0.55;
const float G_WATERFALL_DOWN_MAX = 0.70;
const float G_STRAIGHT_UP_MAX = 0.85;
const float B_FLOW_MIN = 0.5;
const float B_FLOW_MAX = 0.75;

const float PAINT_LIVE_MIN = 0.125;
const float PAINT_EMPTY_MIN = 0.25;
const float PAINT_BRIGHT_MIN = 0.53;
const float PAINT_EMPTY_MAX = 0.625;
const float PAINT_SOLID_MIN = 0.625;
const float PAINT_SOLID2_MIN = 0.6875;
const float PAINT_SOLID3_MIN = 0.75;
const float PAINT_SOLID_CYCLE_MIN = 0.8125;
const float PAINT_GEM_MIN = 0.875;

const float SOLID_FLAT_ALPHA = 0.5;
const float SOLID_CYCLE_ALPHA = 0.25;
const float LOOP_COORD_ALPHA = 0.875;

const float BG_ALPHA = 0.96;

const float SOLID_CYCLE_ALPHA_MAX = 0.375;
const float LOOP_COORD_ALPHA_MAX = 0.9375;
const float BG_ALPHA_MAX = 0.98;

const float EMPTY_ALPHA_MAX = 0.025;

uvec3 pcg3d(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
}

float random(vec2 st) {
    uvec3 h = pcg3d(floatBitsToUint(vec3(st.xyx) + u_seedOffset));
    return float(h.x) * (1.0 / 4294967296.0);
}

vec3 rotateHue(vec3 color, float angle) {
    float cosA = cos(angle * 6.28318);
    float sinA = sin(angle * 6.28318);
    vec3 k = vec3(0.57735); 
    return color * cosA + cross(k, color) * sinA + k * dot(k, color) * (1.0 - cosA);
}

vec2 encodeTurn16Units(float v) {
    float hi = floor(v / 256.0);
    return vec2(hi, v - hi * 256.0) / 255.0;
}

vec2 encodeTurn16(float t) {
    return encodeTurn16Units(floor(fract(t) * 65535.0 + 0.5));
}

float turn16Units(vec2 hiLo) {
    return dot(floor(hiLo * 255.0 + 0.5), vec2(256.0, 1.0));
}

float decodeTurn16(vec2 hiLo) {
    return turn16Units(hiLo) / 65535.0;
}

vec4 holdCycle(vec4 texel) {
    bool cyclingSolid = texel.a >= EMPTY_ALPHA_MAX && texel.a < SOLID_CYCLE_ALPHA_MAX;
    bool background = texel.a >= LOOP_COORD_ALPHA_MAX && texel.a < BG_ALPHA_MAX;
    if (!cyclingSolid && !background) return texel;
    return vec4(texelFetch(u_resolvedTexture, ivec2(gl_FragCoord.xy), 0).rgb, SOLID_FLAT_ALPHA);
}

const vec3 GEM_CELLS = vec3(8., 80., 800.);

const vec3 NOISE_CELL_PX = vec3(2., 8., 32.);

float chunkDirection(vec2 st, float cellPx) {
    vec2 chunk = vec2(10. * cellPx) / u_resolution;
    return random(floor(st / chunk) + vec2(17.17, 3.31)) < 0.5 ? 1. : -1.;
}

float gradientBlockAmount(vec2 st, bool horizontal, vec2 px) {
  float wavelength = 32.;

  
  
  float across = horizontal ? st.y : st.x;
  float along = horizontal ? st.x : st.y;

  float amount = 0.;

  if(u_gradientBlockPattern == 1) {
    
    wavelength *= 0.5;
    wavelength += 0.33;

    amount = (cos(PI/2. + st.y * PI * wavelength) + sin(PI/2. + st.x * PI * wavelength)) + 1. * 0.25;
  } else if(u_gradientBlockPattern == 2) {
    
    
    
    wavelength += .666;
    wavelength *= 0.75;
    float directionalSt = horizontal ? st.x + st.y : st.x - st.y;
    amount = cos(PI/2. + directionalSt * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 3) {
    
    wavelength *= .555;
    amount = cos(st.x * PI * wavelength) * cos(st.y * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 4) {
    wavelength += 7.77;
    wavelength *= 0.75;
    
    
    
    
    float zigFreq = 4.;
    float zig = abs(fract(along * zigFreq) - 0.5) / zigFreq;
    amount = cos(PI/2. + (across + zig) * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 5) {
    
    wavelength *= 0.66;
    wavelength += 0.99;
    amount = fract(across * wavelength);
  } else if(u_gradientBlockPattern == 6) {
    wavelength += 0.66;
    
    amount = cos(PI/2. + (across + sin(along * PI * 7.5) * 0.05) * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 7) {
    
    wavelength *= 22.2;
    amount = cos(st.x * st.y * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 8) {
    
    wavelength *= 11.1;
    amount = cos((st.x * st.x - st.y * st.y) * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 9) {
    
    wavelength *= 7.77;
    amount = cos((st.x * st.x + st.y * st.y) * PI * wavelength) * 0.5 + 0.5;
  } else if(u_gradientBlockPattern == 10) {
    
    
    
    
    
    
    
    uvec2 cell = uvec2(floor(px / NOISE_CELL_PX[u_chunkType])) + uvec2(u_seedOffset.xy * 256.);
    uint phase = cell.x * 0x11408759u + cell.y * 0x737FCA1Cu;
    uint halfTurn = (phase >> 15u) & 0xFFFFu;
    uint wave = halfTurn * (65536u - halfTurn);
    amount = float(((wave * u_noiseMultiplier) >> 14u) & 0xFFFFu) / 65535.;
  } else {
    wavelength += 0.33;
    
    amount = cos(PI/2. + across * PI * wavelength) * 0.5 + 0.5; 
  }

  return amount;
}

const float BG_GROW_TURNS = 0.5;

const float BG_BREATHE_TURNS = 1. / 3.;

const float BG_CELL_BASE_PX = 16.;
const float BG_BASE_HEIGHT = 1080.;

const float MOVE_RATE_BASE_PX = 100.;

const vec3 ZIG_SIZE_CELLS = vec3(0., 4., 10.);   
const vec3 ZIG_FREQ = vec3(0., 2., 4.);          
const vec3 ZIG_VARIETY = vec3(0., 1.5, 2.);
const float ZIG_BAND_CELLS = 5.;
const float ZIG_COVER = 0.25;

const vec3 ZIG_OFF = vec3(0., 0.75, 0.5);
const vec3 ZIG_STEPS = vec3(0., 10., 6.);

float zigzagShiftPx(float y, float cellPx) {
    if (u_chunkType == 0) return 0.;
    float size = ZIG_SIZE_CELLS[u_chunkType];
    float variety = ZIG_VARIETY[u_chunkType];
    
    float freq = ZIG_FREQ[u_chunkType] / 100. * (BG_CELL_BASE_PX / cellPx);
    float dx = 0.;
    for (int o = 0; o < 3; o++) {
        float k = o == 0 ? 1. / 3. : o == 1 ? 1. : 3.;
        float w = o == 1 ? 1. : variety;
        float bandPx = max(1., ZIG_BAND_CELLS * cellPx * k);
        vec2 key = vec2(floor(y / bandPx), 41.3 + float(o) * 7.1);
        if (random(key) >= ZIG_COVER) continue;
        
        
        
        
        vec2 stepKey = vec2(floor(u_staticLoopPhase * ZIG_STEPS[u_chunkType]), key.x + key.y * 3.7);
        if (random(stepKey + 7.) < ZIG_OFF[u_chunkType]) continue;
        float amp = size * cellPx * sqrt(k) * mix(1., random(key + 1.), variety);
        float bandFreq = freq * pow(2., (random(key + 2.) - 0.5) * 2. * variety);
        amp *= random(stepKey + 5.);
        bandFreq *= random(stepKey + 6.);
        float tri = abs(fract(y * bandFreq + random(key + 3.)) - 0.5) * 4. - 1.;
        dx += w * amp * tri;
    }
    return floor(dx + 0.5);
}

float bgLoopCoord(vec2 st) {
    float cellPx = max(2., floor(BG_CELL_BASE_PX * u_resolution.y / BG_BASE_HEIGHT * u_checkerScale + 0.5));
    
    vec2 pos = (floor(st * u_resolution) + 0.5) / cellPx;
    vec2 cell = floor(pos);
    float odd = mod(cell.x + cell.y, 2.);
    
    float base = floor(fract(u_seedOffset.z) * 3.);
    if (u_bgStyle == 0) return mod(base + odd, 3.) / 3.;
    
    vec2 local = abs(fract(pos) - 0.5);
    float d = 2. * max(local.x, local.y);
    
    
    if (u_bgStyle == 1) return base / 3. + odd * 0.5 - d * BG_GROW_TURNS;
    
    
    
    return base / 3. + (1. - 2. * odd) * (1. - d) * BG_BREATHE_TURNS;
}

float steppedTexelShift(float v, float frame) {
    int loopFrames = int(u_brushLoopFrames + 0.5);
    int k = int(round(v * u_brushLoopFrames));
    
    
    
    int f = int(frame + 0.5) + loopFrames;
    return float(f * k / loopFrames - (f - 1) * k / loopFrames);
}

void main() {
    vec2 st = v_texCoord;
    vec2 orgSt = st; 

    bool useGlobalFreeze = u_globalFreeze > 0.5;

    float densityAdjustment = ceil(2. / u_pixelDensity);

    
    float cellPx = max(2., floor(BG_CELL_BASE_PX * u_resolution.y / BG_BASE_HEIGHT + 0.5));

    
    
    vec4 movementColor = texture(u_movementTexture, orgSt);
    
    
    
    
    float movementMax = max(movementColor.r, max(movementColor.g, movementColor.b));
    bool useMovementBuffer = movementMax >= DRAW_ACTIVE_THRESHOLD;

    if (useMovementBuffer) {
      
      
      bool flowMode = movementColor.b >= B_FLOW_MIN && movementColor.b < B_FLOW_MAX;
      
      bool freezeMode = !flowMode && movementColor.b >= DRAW_ACTIVE_THRESHOLD;

      
      
      if (useGlobalFreeze) {
        fragColor = texture(u_texture, orgSt);
        if (freezeMode) fragColor = holdCycle(fragColor);
        return;
      }

      float moveTime = u_brushTime * (u_targetFps / 30.);

      float direction = 1.;
      bool shouldMove = false;
      bool shuffleMode = false;
      bool hWaterfallMode = false;
      float moveDirectionOverride = 0.0;

      vec2 flowDir = vec2(0.0);  
      vec2 flowStep = vec2(0.0); 

      if (!flowMode && movementColor.r >= DRAW_ACTIVE_THRESHOLD) {
        if (movementColor.r < DRAW_SHIFT_THRESHOLD) {
          shuffleMode = true;
        } else if (movementColor.r < DRAW_DIRECTION_THRESHOLD) {
          shouldMove = true;
          hWaterfallMode = movementColor.r >= R_STRAIGHT_RIGHT_MAX;
          moveDirectionOverride = -1.0;
        } else {
          shouldMove = true;
          hWaterfallMode = movementColor.r >= R_STRAIGHT_LEFT_MAX;
          moveDirectionOverride = 1.0;
        }
      }
      
      bool trickleMode = false;
      bool waterfallMode = false;
      bool straightFallMode = false;
      float fallDirection = 1.0;

      if (!flowMode && movementColor.g >= DRAW_ACTIVE_THRESHOLD) {
        if (movementColor.g < G_TRICKLE_MAX) {
          trickleMode = true;
        } else if (movementColor.g < G_STRAIGHT_DOWN_MAX) {
          straightFallMode = true;
          fallDirection = 1.0;
        } else if (movementColor.g < G_WATERFALL_DOWN_MAX) {
          waterfallMode = true;
          fallDirection = 1.0;
        } else if (movementColor.g < G_STRAIGHT_UP_MAX) {
          straightFallMode = true;
          fallDirection = -1.0;
        } else {
          waterfallMode = true;
          fallDirection = -1.0;
        }
      }

      
      
      
      if (flowMode) {
        flowDir = (movementColor.rg * 255.0 - 128.0) / 127.0;
        flowStep = -sign(flowDir);
        shouldMove = flowDir.x != 0.0;
        moveDirectionOverride = flowStep.x;
        straightFallMode = flowDir.y != 0.0;
        fallDirection = flowStep.y;
      }

      if (moveDirectionOverride != 0.0) {
        direction = moveDirectionOverride;
      }
      bool shouldFall = waterfallMode || straightFallMode;

      float moveAmount = 0.0;
      float fallAmount = 0.0;

      
      bool extraMoves = false;
      if (shuffleMode) {
        extraMoves = random(floor(st * u_extraMoveStutterScale) + moveTime + 1.49) < u_extraMoveStutterThreshold;
      }
      if (shuffleMode && !shouldMove) {
        direction = chunkDirection(orgSt, cellPx);
      }

      
      
      
      
      
      float texelRate = u_moveSpeed * MOVE_RATE_BASE_PX * (u_resolution.y / BG_BASE_HEIGHT) * densityAdjustment;

      
      if (!flowMode && (shouldMove || extraMoves)) {
        
        
        
        float moveRateX = texelRate;
        if (hWaterfallMode && u_fallWaterfallMult > 0.) {
          float waterY = floor(st.y * (u_resolution.y / 2.));
          float variance = (0.5 - random(vec2(waterY, u_brushBlockTime) + 7.)) * u_fallWaterfallMult;
          moveRateX = texelRate * (1.1 + variance);
        }
        
        
        
        moveAmount = direction * steppedTexelShift(moveRateX, u_brushFrameCount)
                   / (u_resolution.x * densityAdjustment);
      }

      bool extraFall = false;
      if (trickleMode) {
        extraFall = random(floor(st * u_extraFallStutterScale) + moveTime + 2.) < u_extraFallStutterThreshold;
      }
      if (trickleMode && !shouldFall) {
        fallDirection = chunkDirection(orgSt, cellPx);
      }

      if (!flowMode && (shouldFall || extraFall)) {
        
        
        
        
        
        
        
        float texelRateY = texelRate;
        if (waterfallMode && u_fallWaterfallMult > 0.) {
          float waterX = floor(st.x * (u_resolution.x / 2.));
          vec2 waterFallSt = vec2(waterX, u_brushBlockTime);
          float waterFallVariance = (0.5 - random(waterFallSt)) * u_fallWaterfallMult;
          texelRateY = texelRate * (1.1 + waterFallVariance);
        }

        fallAmount = steppedTexelShift(texelRateY, u_brushFrameCount)
                   / (u_resolution.y * densityAdjustment);

        fallAmount *= fallDirection;
      }

      
      
      
      
      
      if (flowMode) {
        moveAmount = flowStep.x * steppedTexelShift(texelRate * abs(flowDir.x), u_brushFrameCount)
                   / (u_resolution.x * densityAdjustment);
        fallAmount = flowStep.y * steppedTexelShift(texelRate * abs(flowDir.y), u_brushFrameCount)
                   / (u_resolution.y * densityAdjustment);
      }

      if (freezeMode) {
        moveAmount = 0.0;
        fallAmount = 0.0;
      }

      
      st.x += moveAmount * densityAdjustment;
      st.y += fallAmount * densityAdjustment;

      
      vec2 margin = (1.0 / u_resolution) * 2.;
      bool isOutOfXBounds = st.x >= 1. - margin.x || st.x <= margin.x;
      bool isOutOfYBounds = st.y >= 1. - margin.y || st.y <= margin.y;

      if (isOutOfXBounds && shouldMove) {
        if (direction < 0. && st.x < margin.x) {
          st.x = 1. - st.x;
        }
        if (direction > 0. && st.x > 1. - margin.x) {
          st.x = mod(st.x + margin.x, 1.);
        }
      }

      if (isOutOfYBounds && shouldFall) {
        if (fallDirection < 0. && st.y < margin.y) {
          st.y = 1. - st.y;
        }
        if (fallDirection > 0. && st.y > 1. - margin.y) {
          st.y = mod(st.y + margin.y, 1.);
        }
      }

      
      fragColor = texture(u_texture, st);
      if (freezeMode) fragColor = holdCycle(fragColor);
      return;
    }

    
    
    
    vec4 livePaint = texelFetch(u_paintTexture, ivec2(gl_FragCoord.xy), 0);
    if (livePaint.r >= PAINT_LIVE_MIN && livePaint.r < PAINT_EMPTY_MIN) {
      uvec3 b = uvec3(round(livePaint.gba * 255.));
      ivec2 src = ivec2((b.z >> 4u) << 8u | b.x, (b.z & 15u) << 8u | b.y);
      fragColor = texelFetch(u_texture, src, 0);
      return;
    }

    
    
    vec3 paint = texture(u_paintTexture, orgSt).rgb;

    
    
    
    float shiftPx = zigzagShiftPx(gl_FragCoord.y, cellPx);
    vec2 dSt = vec2(fract(orgSt.x + shiftPx / u_resolution.x), orgSt.y);
    
    vec2 dPx = mod(gl_FragCoord.xy + vec2(shiftPx, 0.), u_resolution);
    float paintR = paint.r;
    bool useBlack = false;  
    bool useBright = false; 
    bool useRibbon = false; 
    int solidIndex = 0;     
    if (paintR >= PAINT_GEM_MIN) {
      useRibbon = true;
    } else if (paintR >= PAINT_SOLID_CYCLE_MIN) {
      solidIndex = 4;
    } else if (paintR >= PAINT_SOLID3_MIN) {
      solidIndex = 3;
    } else if (paintR >= PAINT_SOLID2_MIN) {
      solidIndex = 2;
    } else if (paintR >= PAINT_SOLID_MIN) {
      solidIndex = 1;
    } else if (paintR >= PAINT_EMPTY_MIN && paintR < PAINT_EMPTY_MAX) {
      useBlack = true;
      useBright = paintR >= PAINT_BRIGHT_MIN;
    }

    
    vec4 initColor = vec4(1.);

    
    
    
    bool useBlankStatic = false;
    if (solidIndex == 0 && (useGlobalFreeze || (!useRibbon && !useBlack))) {
      useBlankStatic = random(st * u_blankStaticScale + floor(
        fract(u_staticLoopPhase * u_staticCyclesBlank) * u_blankStaticTimeMult) + 1.) < u_blankStaticThreshold;
    }

    bool useBlank = (useBlankStatic && !useRibbon && solidIndex == 0) || useBlack;

    bool usingStatic = useBlankStatic;

    if (solidIndex > 0) {
      
      
      
      
      
      vec2 cyclePhase = paint.gb;
      if (solidIndex == 4) {
        vec3 dPaint = textureLod(u_paintTexture, dSt, 0.).rgb;
        if (dPaint.r >= PAINT_SOLID_CYCLE_MIN && dPaint.r < PAINT_GEM_MIN) cyclePhase = dPaint.gb;
      }
      vec3 solidRgb = solidIndex == 4 ? vec3(cyclePhase, 0.)
                    : solidIndex == 2 ? u_staticColor2
                    : solidIndex == 3 ? u_staticColor3
                    : u_staticColor1;
      initColor = vec4(solidRgb, solidIndex == 4 ? SOLID_CYCLE_ALPHA : SOLID_FLAT_ALPHA);
      usingStatic = false;
    } else if (useBlank) {
      
      
      
      initColor = vec4(encodeTurn16(bgLoopCoord(dSt)), useBright ? 1. : 0., BG_ALPHA);
    } else {
      float staticBlockTime = floor(u_staticLoopPhase * u_staticCyclesBlock);

      vec2 dirtNoiseSt = floor(orgSt * u_dirtNoiseScale);
      float rnd = random(dirtNoiseSt + staticBlockTime);

      bool useBlock = useRibbon && rnd < u_ribbonDirtThreshold;

      
      
      vec2 gemBlock = vec2(GEM_CELLS[u_chunkType] * cellPx) / u_resolution;
      vec2 stPlus = dSt / gemBlock;
      
      
      bool horizontalGem = random(vec2(17.17, 3.31)) < 0.5;

      
      
      bool isGradient = useBlock || rnd < .25;
      int colorIdx = rnd < .5 ? 0 : rnd < .75 ? 1 : 2;
      float t = isGradient ? gradientBlockAmount(stPlus, horizontalGem, dPx) : float(colorIdx) / 3.;
      if (!useBlock) usingStatic = true;

      
      if (u_useColorCycle) {
        vec3 rgb = isGradient ? rotateHue(vec3(1., 0., .5), t)
                 : colorIdx == 0 ? u_staticColor1
                 : colorIdx == 1 ? u_staticColor2
                 : u_staticColor3;
        initColor = vec4(rotateHue(rgb, u_steppedHuePhase), 1.);
      } else {
        
        initColor = vec4(encodeTurn16(t + u_steppedHuePhase), 0., LOOP_COORD_ALPHA);
      }
    }

    
    
    
    float resetThreshold = paintR < PAINT_LIVE_MIN ? u_staticResetThreshold : u_resetEdgeThreshold;
    bool useReset = random(2. * orgSt + fract(u_staticLoopPhase * u_staticCyclesEdge)) < resetThreshold;
    
    if (useGlobalFreeze) useReset = useReset && usingStatic;
    if (u_noiseFreeze > 0.5) useReset = false;

    vec4 color = texture(u_texture, orgSt);
    
    if (color.a < EMPTY_ALPHA_MAX || useReset) {
      color = initColor;
    }

    
    
    fragColor = color;
}`, ni = `#version 300 es
in vec2 a_position;
uniform mediump vec2 u_resolution;

void main() {
    vec2 clipSpace = (a_position / u_resolution) * 2.0 - 1.0;
    gl_Position = vec4(clipSpace, 0.0, 1.0);
}`, oi = `#version 300 es
precision highp float;

uniform vec3 u_color;

uniform float u_alpha;
uniform float u_squareMode;

uniform float u_fuzzyEdge;
uniform vec2 u_center;
uniform vec2 u_radius;

uniform vec2 u_segDelta;

uniform vec2 u_phase;
uniform float u_phaseWrite;

uniform vec2 u_gradStart;
uniform vec2 u_gradStep;

uniform float u_liveWrite;
uniform float u_liveRestore;
uniform sampler2D u_paintPrev;

uniform float u_liveMask;
uniform vec2 u_liveOrigin;
uniform vec2 u_liveSize;
uniform vec2 u_liveCorner;

out vec4 outColor;

vec2 encodeTurn16Units(float v) {
    float hi = floor(v / 256.0);
    return vec2(hi, v - hi * 256.0) / 255.0;
}

vec2 encodeTurn16(float t) {
    return encodeTurn16Units(floor(fract(t) * 65535.0 + 0.5));
}

float turn16Units(vec2 hiLo) {
    return dot(floor(hiLo * 255.0 + 0.5), vec2(256.0, 1.0));
}

float decodeTurn16(vec2 hiLo) {
    return turn16Units(hiLo) / 65535.0;
}

const uint LIVE_BYTE_BASE = 32u; 
const uint LIVE_BYTE_END = 64u;  

const float TYPE_R[8] = float[8](0., .5, .65625, .71875, .78125, .84375, 1., 144. / 255.);
const int TYPE_SOLID_CYCLE = 5;

int paintType(float r) {
    if (r >= 0.875) return 6;
    if (r >= 0.8125) return 5;
    if (r >= 0.75) return 4;
    if (r >= 0.6875) return 3;
    if (r >= 0.625) return 2;
    if (r >= 0.53) return 7; 
    if (r >= 0.25) return 1;
    return 0;
}

bool prevPaint(out int type) {
    vec4 prev = texelFetch(u_paintPrev, ivec2(gl_FragCoord.xy), 0);
    uint byte = uint(round(prev.r * 255.));
    if (byte >= LIVE_BYTE_BASE && byte < LIVE_BYTE_END) {
        type = int((byte - LIVE_BYTE_BASE) / 4u);
        return true;
    }
    type = paintType(prev.r);
    return false;
}

const float EDGE_FALLOFF_FRAC = 0.5;     
const float EDGE_FALLOFF_MAX_PX = 30.0;  

float hash(vec2 p) {
    highp vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

void fuzzyEdge(float d) {
    if (u_fuzzyEdge < 0.5) return;
    float r = max(min(u_radius.x, u_radius.y), 1.0);
    float bandPx = min(r * EDGE_FALLOFF_FRAC, EDGE_FALLOFF_MAX_PX);
    float start = 1.0 - bandPx / r;
    float chance = 1.0 - smoothstep(start, 1.0, d);
    if (hash(gl_FragCoord.xy) > chance) discard;
}

vec4 shade(float t) {
    if (u_liveRestore > 0.5) {
        int type;
        if (!prevPaint(type)) discard;
        vec2 gb = type == TYPE_SOLID_CYCLE ? encodeTurn16(u_phase.x) : vec2(0.);
        return vec4(TYPE_R[type], gb, 1.);
    }
    if (u_liveWrite > 0.5) {
        int type;
        prevPaint(type); 
        vec2 local = clamp(floor(gl_FragCoord.xy - u_liveCorner), vec2(0.), u_liveSize - 1.);
        uvec2 src = uvec2(u_liveOrigin + local);
        uvec3 bytes = uvec3(src.x & 255u, src.y & 255u, ((src.x >> 8u) << 4u) | (src.y >> 8u));
        float r = float(LIVE_BYTE_BASE + 4u * uint(type) + 2u) / 255.;
        return vec4(r, vec3(bytes) / 255.);
    }
    vec3 c = u_color;
    if (u_phaseWrite > 0.5) {
        if (any(notEqual(u_gradStep, vec2(0.)))) {
            t = clamp(dot(gl_FragCoord.xy - u_gradStart, u_gradStep), 0., 1.);
        }
        c.gb = encodeTurn16(u_phase.x + t * u_phase.y);
    }
    return vec4(c, u_alpha);
}

void main() {
    if (u_liveMask > 1.5) {
        
        
        vec2 h = u_liveSize * 0.5;
        vec2 q = (gl_FragCoord.xy - (u_liveOrigin + h)) / h;
        if (length(q) <= 1.0) discard;
    } else if (u_liveMask > 0.5
        && all(greaterThanEqual(gl_FragCoord.xy, u_liveOrigin))
        && all(lessThan(gl_FragCoord.xy, u_liveOrigin + u_liveSize))) discard;

    
    
    vec2 p = (gl_FragCoord.xy - u_center) / u_radius;
    vec2 seg = u_segDelta / u_radius;

    
    
    
    if (u_squareMode > 0.5) {
        vec2 lo = vec2(0.0);
        vec2 hi = vec2(1.0);
        for (int i = 0; i < 2; i++) {
            if (abs(seg[i]) < 1e-5) {
                if (abs(p[i]) > 1.0) discard;
            } else {
                float a = (p[i] - 1.0) / seg[i];
                float b = (p[i] + 1.0) / seg[i];
                lo[i] = max(0.0, min(a, b));
                hi[i] = min(1.0, max(a, b));
            }
        }
        float t0 = max(lo.x, lo.y);
        float t1 = min(hi.x, hi.y);
        if (t0 > t1) discard;
        
        
        
        float tm = 0.5 * (t0 + t1);
        fuzzyEdge(max(abs(p.x - tm * seg.x), abs(p.y - tm * seg.y)));
        outColor = shade(tm);
        return;
    }

    
    float segLen2 = dot(seg, seg);
    float t = segLen2 > 0.0 ? clamp(dot(p, seg) / segLen2, 0.0, 1.0) : 0.0;
    float d = length(p - t * seg); 
    if (d > 1.0) discard;
    fuzzyEdge(d); 

    outColor = shade(t);
}`, lo = `#version 300 es
in vec2 a_position;
in vec2 a_texCoord;
out vec2 v_texCoord;
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
}`, ri = `#version 300 es

precision highp float;

uniform sampler2D u_texture;  

uniform float u_crtEnabled;   

uniform float u_viewZoom;
uniform vec2 u_viewCenter;

uniform float u_bloomEnabled;  
uniform sampler2D u_bloomTex;  
uniform float u_bloomIntensity;
uniform float u_bloomEdgeFade;  

in vec2 v_texCoord;
out vec4 fragColor;

const float CRT_CURVATURE = 5.5;

const float VIGNETTE_START    = 0.85;  
const float VIGNETTE_END      = 1.45;  
const float VIGNETTE_DARKNESS = 0.30;  
const float CORNER_START      = 1.20;  
const float CORNER_END        = 1.45;  
const float CORNER_DARKNESS   = 0.5;  

const float CENTER_BRIGHTNESS = 0.15;  
const float CENTER_RADIUS     = 0.65;  

const float EDGE_BAND = 0.012;

const float CORNER_RADIUS = 0.1;

vec2 crtWarp(vec2 uv) {
    vec2 c = uv * 2.0 - 1.0;            
    vec2 offset = c.yx / CRT_CURVATURE;
    c += c * offset * offset;          
    return c * 0.5 + 0.5;              
}

float roundedTubeDist(vec2 uv) {
    vec2 res = vec2(textureSize(u_texture, 0));
    float minDim = min(res.x, res.y);
    vec2 pix = (uv - 0.5) * res;                   
    float radius = CORNER_RADIUS * 0.5 * minDim;   
    vec2 b = res * 0.5;                            
    vec2 q = abs(pix) - (b - radius);
    float d = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
    return d / minDim;                            
}

void main() {
    bool crt = u_crtEnabled >= 0.5;

    
    
    vec2 uv = crt ? crtWarp(v_texCoord) : v_texCoord;
    
    
    vec2 sceneUV = u_viewCenter + (uv - 0.5) / u_viewZoom;

    vec4 color = texture(u_texture, sceneUV);

    
    if (crt) {
        
        
        
        
        
        float tubeDist = roundedTubeDist(uv);
        float tube = smoothstep(0.0, EDGE_BAND, -tubeDist);

        color.rgb *= tube;
    }

    
    
    
    
    
    
    
    
    
    
    if (u_bloomEnabled > 0.5) {
        
        vec3 bloom = texture(u_bloomTex, sceneUV).rgb;
        
        
        float fade = crt ? smoothstep(0.0, u_bloomEdgeFade, -roundedTubeDist(uv)) : 1.0;
        color.rgb += bloom * u_bloomIntensity * fade;
    }

    
    if(crt) {
        
        
        
        vec2 vc = (uv - 0.5) * 2.0;        
        float r = length(vc);
        float vig = 1.0
            - VIGNETTE_DARKNESS * smoothstep(VIGNETTE_START, VIGNETTE_END, r)
            - CORNER_DARKNESS   * smoothstep(CORNER_START, CORNER_END, r)
            + CENTER_BRIGHTNESS * (1.0 - smoothstep(0.0, CENTER_RADIUS, r));  
        vig = max(vig, 0.0);              

        
        color.rgb *= vig;
    }

    fragColor = vec4(color.rgb, 1.0);
}`, ai = `#version 300 es

precision highp float;

uniform sampler2D u_texture;

uniform bool u_useColorCycle;

uniform float u_cycleHue;

uniform float u_cycleHueSmooth;
uniform vec3 u_staticColor1;
uniform vec3 u_staticColor2;
uniform vec3 u_staticColor3;
uniform vec3 u_blankColorMult;

const float SOLID_CYCLE_ALPHA_MAX = 0.375;
const float SOLID_FLAT_ALPHA_MAX = 0.75;
const float LOOP_COORD_ALPHA_MAX = 0.9375;
const float BG_ALPHA_MAX = 0.98;

const vec3 BRIGHT_BG_MULT = vec3(0.65);

in vec2 v_texCoord;
out vec4 fragColor;

vec3 rotateHue(vec3 color, float angle) {
    float cosA = cos(angle * 6.28318);
    float sinA = sin(angle * 6.28318);
    vec3 k = vec3(0.57735); 
    return color * cosA + cross(k, color) * sinA + k * dot(k, color) * (1.0 - cosA);
}

float chroma(vec3 c) {
    return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
}

const float CHROMA_LO = 0.25; 
const float CHROMA_HI = 0.5;  

vec3 threeWayGradient(vec3 c1, vec3 c2, vec3 c3, float t) {
    float s = fract(t) * 3.0;
    if (s < 1.0) return mix(c1, c2, s);
    if (s < 2.0) return mix(c2, c3, s - 1.0);
    return mix(c3, c1, s - 2.0);
}
vec2 encodeTurn16Units(float v) {
    float hi = floor(v / 256.0);
    return vec2(hi, v - hi * 256.0) / 255.0;
}

vec2 encodeTurn16(float t) {
    return encodeTurn16Units(floor(fract(t) * 65535.0 + 0.5));
}

float turn16Units(vec2 hiLo) {
    return dot(floor(hiLo * 255.0 + 0.5), vec2(256.0, 1.0));
}

float decodeTurn16(vec2 hiLo) {
    return turn16Units(hiLo) / 65535.0;
}

vec3 paletteLoop(float t) {
    return threeWayGradient(u_staticColor1, u_staticColor2, u_staticColor3, t);
}

void main() {
    vec4 texel = texture(u_texture, v_texCoord);
    vec3 rgb;

    if (texel.a < SOLID_CYCLE_ALPHA_MAX) {
        
        
        
        
        rgb = paletteLoop(u_cycleHueSmooth - decodeTurn16(texel.rg));
    } else if (texel.a < SOLID_FLAT_ALPHA_MAX) {
        
        rgb = texel.rgb;
    } else if (texel.a < LOOP_COORD_ALPHA_MAX) {
        
        rgb = paletteLoop(decodeTurn16(texel.rg) + u_cycleHue);
    } else if (texel.a < BG_ALPHA_MAX) {
        
        
        
        
        float t = decodeTurn16(texel.rg);
        rgb = (u_useColorCycle ? rotateHue(paletteLoop(t), u_cycleHue) : paletteLoop(t + u_cycleHue))
            * (texel.b >= 0.5 ? BRIGHT_BG_MULT : u_blankColorMult);
    } else {
        
        float cycleAmt = smoothstep(CHROMA_LO, CHROMA_HI, chroma(texel.rgb));
        
        rgb = cycleAmt > 0.0 ? mix(texel.rgb, rotateHue(texel.rgb, u_cycleHue), cycleAmt) : texel.rgb;
    }

    fragColor = vec4(rgb, 1.0);
}`, ii = `#version 300 es

precision highp float;

uniform sampler2D u_texture;
uniform vec2  u_texelSize;  
uniform float u_prefilter;  
uniform float u_threshold;  
uniform float u_lumaWeight; 

in vec2 v_texCoord;
out vec4 fragColor;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float chroma(vec3 c) { return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)); }

vec3 brightPass(vec3 c) {
    const float KNEE = 0.3;
    float b = max(luma(c) * u_lumaWeight, chroma(c));
    float soft = clamp((b - u_threshold + KNEE) / (2.0 * KNEE), 0.0, 1.0);
    float w = max(soft * soft, step(u_threshold, b));
    return c * w;
}

vec3 tap(vec2 offset) {
    return texture(u_texture, v_texCoord + u_texelSize * offset).rgb;
}

void main() {
    vec3 a = tap(vec2(-2.0,  2.0));
    vec3 b = tap(vec2( 0.0,  2.0));
    vec3 c = tap(vec2( 2.0,  2.0));
    vec3 d = tap(vec2(-2.0,  0.0));
    vec3 e = tap(vec2( 0.0,  0.0));
    vec3 f = tap(vec2( 2.0,  0.0));
    vec3 g = tap(vec2(-2.0, -2.0));
    vec3 h = tap(vec2( 0.0, -2.0));
    vec3 i = tap(vec2( 2.0, -2.0));
    vec3 j = tap(vec2(-1.0,  1.0));
    vec3 k = tap(vec2( 1.0,  1.0));
    vec3 l = tap(vec2(-1.0, -1.0));
    vec3 m = tap(vec2( 1.0, -1.0));

    vec3 col = e * 0.125;
    col += (a + c + g + i) * 0.03125;
    col += (b + d + f + h) * 0.0625;
    col += (j + k + l + m) * 0.125;

    if (u_prefilter > 0.5) {
        col = brightPass(col);
    }
    fragColor = vec4(col, 1.0);
}`, li = `#version 300 es

precision highp float;

uniform sampler2D u_texture;  
uniform vec2  u_texelSize;    
uniform float u_radius;       

in vec2 v_texCoord;
out vec4 fragColor;

void main() {
    vec2 t = u_texelSize * u_radius;
    vec3 col = texture(u_texture, v_texCoord).rgb * 4.0;
    col += texture(u_texture, v_texCoord + vec2(-t.x,  0.0)).rgb * 2.0;
    col += texture(u_texture, v_texCoord + vec2( t.x,  0.0)).rgb * 2.0;
    col += texture(u_texture, v_texCoord + vec2( 0.0, -t.y)).rgb * 2.0;
    col += texture(u_texture, v_texCoord + vec2( 0.0,  t.y)).rgb * 2.0;
    col += texture(u_texture, v_texCoord + vec2(-t.x, -t.y)).rgb;
    col += texture(u_texture, v_texCoord + vec2( t.x, -t.y)).rgb;
    col += texture(u_texture, v_texCoord + vec2(-t.x,  t.y)).rgb;
    col += texture(u_texture, v_texCoord + vec2( t.x,  t.y)).rgb;
    col *= (1.0 / 16.0);
    fragColor = vec4(col, 1.0);
}`, si = `#version 300 es

precision highp float;

uniform sampler2D u_texture;  
uniform sampler2D u_held;     
uniform float u_weight;       

in vec2 v_texCoord;
out vec4 fragColor;

float bayer8(uvec2 p) {
    uint x = p.x & 7u, y = p.y & 7u, xy = x ^ y;
    uint v = ((xy & 1u) << 5) | ((x & 1u) << 4) | ((xy & 2u) << 2)
           | ((x & 2u) << 1) | ((xy & 4u) >> 1) | ((x & 4u) >> 2);
    return (float(v) + 0.5) / 64.0;
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    vec4 live = texelFetch(u_texture, p, 0);
    vec4 held = texelFetch(u_held, p, 0);
    float light = dot(0.5 * (live.rgb + held.rgb), vec3(0.2126, 0.7152, 0.0722));
    
    
    float h = fract(bayer8(uvec2(p)) + light);
    fragColor = h < u_weight ? held : live;
}`;
function _r(e, n, o) {
  const a = e.createShader(n);
  return a ? (e.shaderSource(a, o), e.compileShader(a), e.getShaderParameter(a, e.COMPILE_STATUS) ? a : (console.error("Shader compile error:", e.getShaderInfoLog(a)), e.deleteShader(a), null)) : null;
}
function gn(e, n, o) {
  const a = _r(e, e.VERTEX_SHADER, n), i = _r(e, e.FRAGMENT_SHADER, o);
  if (!a || !i) return null;
  const t = e.createProgram();
  return e.attachShader(t, a), e.attachShader(t, i), e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? (e.deleteShader(a), e.deleteShader(i), t) : (console.error("Program link error:", e.getProgramInfoLog(t)), e.deleteProgram(t), null);
}
const xr = 1e-6;
function fr(e, n) {
  return e.length === 0 ? n : Math.max(e[0], Math.min(e[e.length - 1], n));
}
function yr(e, n, o) {
  const a = e.length - 1;
  if (o > 0) {
    for (let i = 0; i <= a; i++)
      if (e[i] > n + xr) return { size: e[i], index: i };
    return { size: e[a], index: a };
  }
  for (let i = a; i >= 0; i--)
    if (e[i] < n - xr) return { size: e[i], index: i };
  return { size: e[0], index: 0 };
}
function Er(e, n) {
  let o = 0, a = 1 / 0;
  for (let i = 0; i < e.length; i++) {
    const t = Math.abs(e[i] - n);
    t < a && (a = t, o = i);
  }
  return o;
}
function ci(e, n) {
  const o = e.length - 1;
  if (o <= 0) return 0;
  const a = fr(e, n);
  let i = 0;
  for (; i < o - 1 && a >= e[i + 1]; ) i++;
  const t = e[i + 1] - e[i];
  return (t > 0 ? i + (a - e[i]) / t : i) / o;
}
function dr(e) {
  return e === "shuffle" || e === "move" || e === "trickle" || e === "waterfall";
}
function Bt(e) {
  return e === "shuffle" || e === "move" ? "horizontal" : "vertical";
}
function da(e, n) {
  return e.mode !== n.mode ? !1 : !("direction" in e) || !("direction" in n) ? !0 : e.direction === n.direction && e.waterfallVariant === n.waterfallVariant;
}
function ui(e) {
  return e === "waterfall" || e === "move" || e === "trickle" || e === "shuffle" || e === "flow" || e === "freeze" || e === "erase";
}
function fi(e) {
  return e === "static" || e === "gem" || e === "empty" || e === "bright" || e === "solid1" || e === "solid2" || e === "solid3" || e === "solidCycle" || e === "live";
}
const di = 0.625, Sr = 128, Tr = 127, pi = [0, 0];
function nr(e, n, o, a = pi) {
  if (e === "erase") return [0, 0, 0];
  if (e === "flow")
    return [
      (Sr + Math.round(a[0] * Tr)) / 255,
      (Sr + Math.round(a[1] * Tr)) / 255,
      di
    ];
  let i = 0, t = 0, c = 0;
  return e === "shuffle" ? i = 0.375 : e === "move" && (n === "left" ? i = o ? 0.96875 : 0.875 : i = o ? 0.71875 : 0.625), e === "trickle" ? t = 0.325 : e === "waterfall" && (n === "down" ? t = o ? 0.625 : 0.475 : t = o ? 0.925 : 0.775), e === "freeze" && (c = 0.375), [i, t, c];
}
function hi(e) {
  return "direction" in e ? nr(e.mode, e.direction, e.waterfallVariant) : nr(e.mode, "down", !0);
}
function pa(e) {
  switch (e) {
    case "empty":
      return [0.5, 0, 0];
    case "bright":
      return [144 / 255, 0, 0];
    case "static":
      return [0, 0, 0];
    case "gem":
      return [1, 0, 0];
    case "solid1":
      return [0.65625, 0, 0];
    case "solid2":
      return [0.71875, 0, 0];
    case "solid3":
      return [0.78125, 0, 0];
    case "solidCycle":
      return [0.84375, 0, 0];
    case "live":
      return [48 / 255, 0, 0];
    default:
      return [0.25, 0, 0];
  }
}
function mi(e) {
  const n = gn(e, ni, oi);
  return n ? {
    program: n,
    attribLocations: {
      position: e.getAttribLocation(n, "a_position")
    },
    uniformLocations: {
      resolution: e.getUniformLocation(n, "u_resolution"),
      center: e.getUniformLocation(n, "u_center"),
      radius: e.getUniformLocation(n, "u_radius"),
      color: e.getUniformLocation(n, "u_color"),
      alpha: e.getUniformLocation(n, "u_alpha"),
      squareMode: e.getUniformLocation(n, "u_squareMode"),
      fuzzyEdge: e.getUniformLocation(n, "u_fuzzyEdge"),
      segDelta: e.getUniformLocation(n, "u_segDelta"),
      phase: e.getUniformLocation(n, "u_phase"),
      phaseWrite: e.getUniformLocation(n, "u_phaseWrite"),
      gradStart: e.getUniformLocation(n, "u_gradStart"),
      gradStep: e.getUniformLocation(n, "u_gradStep"),
      liveWrite: e.getUniformLocation(n, "u_liveWrite"),
      liveOrigin: e.getUniformLocation(n, "u_liveOrigin"),
      liveSize: e.getUniformLocation(n, "u_liveSize"),
      liveCorner: e.getUniformLocation(n, "u_liveCorner"),
      liveRestore: e.getUniformLocation(n, "u_liveRestore"),
      liveMask: e.getUniformLocation(n, "u_liveMask"),
      paintPrev: e.getUniformLocation(n, "u_paintPrev")
    }
  } : null;
}
function po(e, n, o) {
  const a = e.createTexture();
  e.bindTexture(e.TEXTURE_2D, a), e.texImage2D(
    e.TEXTURE_2D,
    0,
    e.RGBA,
    n,
    o,
    0,
    e.RGBA,
    e.UNSIGNED_BYTE,
    null
  ), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
  const i = e.createFramebuffer();
  return e.bindFramebuffer(e.FRAMEBUFFER, i), e.framebufferTexture2D(
    e.FRAMEBUFFER,
    e.COLOR_ATTACHMENT0,
    e.TEXTURE_2D,
    a,
    0
  ), { texture: a, fbo: i };
}
const Xo = 7, ki = 0.5;
function gi(e, n, o) {
  const a = mi(e);
  if (!a) throw new Error("Failed to create drawing program");
  const i = a;
  e.useProgram(i.program), e.uniform1i(i.uniformLocations.paintPrev, Xo);
  const t = e.createBuffer(), c = new Float32Array(8);
  let d, u, g, p, f, v, x = n, T = o, C = [], O = 0, y = 0, L = 1, F = Ja, I = tr, G = fa;
  function j(P, z) {
    d && e.deleteTexture(d), u && e.deleteFramebuffer(u), g && e.deleteTexture(g), p && e.deleteFramebuffer(p), f && e.deleteTexture(f), v && e.deleteFramebuffer(v), { texture: d, fbo: u } = po(e, P, z), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), { texture: g, fbo: p } = po(e, P, z), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), { texture: f, fbo: v } = po(e, P, z), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindTexture(e.TEXTURE_2D, null);
  }
  function $() {
    const P = Math.min(x, T);
    C = [];
    const Q = P / 2 / 20;
    C.push(ki);
    for (let w = 32; w >= 2; w /= 2)
      C.push(Math.max(1, Q / w));
    for (let w = 1; w <= 20; w++)
      C.push(w * Q);
    C = [...new Set(C)], O = Er(C, P / 20), y = C[O];
  }
  j(n, o), $();
  function h() {
    e.uniform3f(i.uniformLocations.color, 0, 0, 0), e.uniform1f(i.uniformLocations.alpha, 1), e.uniform1f(i.uniformLocations.phaseWrite, 0), e.uniform1f(i.uniformLocations.liveWrite, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, u), e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
  }
  function V() {
    const P = Math.floor(c[0]), z = Math.floor(c[1]), Q = Math.ceil(c[2]), w = Math.ceil(c[5]);
    e.bindFramebuffer(e.READ_FRAMEBUFFER, p), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, v), e.blitFramebuffer(P, z, Q, w, P, z, Q, w, e.COLOR_BUFFER_BIT, e.NEAREST), e.bindFramebuffer(e.FRAMEBUFFER, null), e.activeTexture(e.TEXTURE0 + Xo), e.bindTexture(e.TEXTURE_2D, f);
  }
  function M() {
    e.activeTexture(e.TEXTURE0 + Xo), e.bindTexture(e.TEXTURE_2D, null), e.activeTexture(e.TEXTURE0);
  }
  function ee(P) {
    V(), e.uniform1f(i.uniformLocations.liveRestore, 1), e.uniform2f(i.uniformLocations.phase, P, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, p), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), e.uniform1f(i.uniformLocations.liveRestore, 0), M();
  }
  function le(P, z, Q, w, q, X, D, W, J, ce = 0, oe = 0, re) {
    const ve = ui(D), Le = fi(D), Y = Math.max(0, Math.min(P, P + ce) - Q), ue = Math.min(x, Math.max(P, P + ce) + Q), se = Math.max(0, Math.min(z, z + oe) - w), ge = Math.min(T, Math.max(z, z + oe) + w);
    c[0] = Y, c[1] = se, c[2] = ue, c[3] = se, c[4] = Y, c[5] = ge, c[6] = ue, c[7] = ge, e.useProgram(i.program), e.viewport(0, 0, x, T), e.bindBuffer(e.ARRAY_BUFFER, t), e.bufferData(e.ARRAY_BUFFER, c, e.DYNAMIC_DRAW), e.enableVertexAttribArray(i.attribLocations.position), e.vertexAttribPointer(
      i.attribLocations.position,
      2,
      e.FLOAT,
      !1,
      0,
      0
    ), e.uniform2f(i.uniformLocations.resolution, x, T), e.uniform2f(i.uniformLocations.center, P, z), e.uniform2f(i.uniformLocations.radius, Q, w), e.uniform1f(i.uniformLocations.squareMode, q), e.uniform1f(i.uniformLocations.fuzzyEdge, X), e.uniform2f(i.uniformLocations.segDelta, ce, oe), e.uniform1f(i.uniformLocations.phaseWrite, 0), e.uniform2f(i.uniformLocations.gradStep, 0, 0), e.uniform1f(i.uniformLocations.liveWrite, 0), e.uniform1f(i.uniformLocations.liveRestore, 0), e.uniform1f(i.uniformLocations.liveMask, 0);
    const Ne = J.waterfallVariant ?? !0;
    if (D === "erase")
      h(), ee(J.cyclePhase ?? 0);
    else if (ve) {
      const Te = nr(D, W, Ne, J.flowDir), Pe = D === "freeze", xe = J.pairedMovement;
      if (xe && dr(D) && Bt(xe.mode) !== Bt(D)) {
        const He = Bt(xe.mode) === "horizontal" ? 0 : 1;
        Te[He] = hi(xe)[He];
      }
      e.uniform3f(i.uniformLocations.color, Te[0], Te[1], Te[2]), e.bindFramebuffer(e.FRAMEBUFFER, u), Pe && (e.colorMask(!0, !0, !1, !1), e.enable(e.BLEND), e.blendFunc(e.ZERO, e.DST_ALPHA), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), e.disable(e.BLEND)), e.uniform1f(i.uniformLocations.alpha, D === "flow" ? 0 : 1), e.colorMask(!Pe, !Pe, !0, !0), e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
    } else if (Le) {
      const Te = pa(D);
      e.uniform3f(i.uniformLocations.color, Te[0], Te[1], Te[2]), e.uniform1f(i.uniformLocations.alpha, 1);
      const Pe = D === "solidCycle" || D === "live";
      e.colorMask(!0, Pe, Pe, !0);
      const xe = D === "live" ? J.liveSrc : void 0;
      if (xe && (V(), e.uniform1f(i.uniformLocations.liveWrite, 1), e.uniform1f(i.uniformLocations.liveMask, xe.shape === "ellipse" ? 2 : 1), e.uniform2f(i.uniformLocations.liveOrigin, xe.x, xe.y), e.uniform2f(i.uniformLocations.liveSize, xe.w, xe.h), e.uniform2f(i.uniformLocations.liveCorner, P - Q, z - w)), D === "solidCycle" && re)
        e.uniform2f(i.uniformLocations.phase, J.cyclePhase ?? 0, 1), e.uniform2f(i.uniformLocations.gradStart, re[0], re[1]), e.uniform2f(i.uniformLocations.gradStep, re[2], re[3]), e.uniform1f(i.uniformLocations.phaseWrite, 1);
      else if (D === "solidCycle") {
        const He = J.cyclePhase ?? 0, Me = ce !== 0 || oe !== 0 ? J.cyclePhaseFrom ?? He : He, tt = He - Me - Math.floor(He - Me);
        e.uniform2f(i.uniformLocations.phase, Me, tt), e.uniform1f(i.uniformLocations.phaseWrite, 1);
      }
      e.bindFramebuffer(e.FRAMEBUFFER, p), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), xe && M(), h();
    }
    e.uniform1f(i.uniformLocations.liveMask, 0), e.uniform2f(i.uniformLocations.gradStep, 0, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function Z(P, z, Q, w, q) {
    U(P, z, Q, w, q);
  }
  function U(P, z, Q, w, q, X = 0, D = 0) {
    const W = F === "circle" ? 0 : 1;
    if (Q === "live") {
      const re = q.liveSrc;
      if (!re) return;
      const ve = Math.round(P - re.w / 2), Le = Math.round(z - re.h / 2);
      le(
        ve + re.w / 2,
        Le + re.h / 2,
        re.w / 2,
        re.h / 2,
        re.shape === "ellipse" ? 0 : 1,
        re.fuzzy ? 1 : 0,
        Q,
        w,
        q
      );
      return;
    }
    const J = F !== "rect" && I ? 1 : 0, ce = y, oe = y * L;
    if (Math.min(ce, oe) < 1) {
      const re = Math.floor(P + X) + 0.5, ve = Math.floor(z + D) + 0.5;
      P = Math.floor(P) + 0.5, z = Math.floor(z) + 0.5, X = re - P, D = ve - z;
    }
    le(P, z, ce, oe, W, J, Q, w, q, X, D);
  }
  function Ce(P, z, Q, w, q, X, D = {}) {
    let W = Math.min(P, Q), J = Math.max(P, Q), ce = Math.min(z, w), oe = Math.max(z, w);
    G || (W = Math.max(0, W), J = Math.min(x, J), ce = Math.max(0, ce), oe = Math.min(T, oe));
    const re = (W + J) / 2, ve = (ce + oe) / 2, Le = (J - W) / 2, Y = (oe - ce) / 2;
    let ue;
    if (q === "solidCycle" && D.flowDir) {
      const [se, ge] = D.flowDir, Ne = G ? Math.hypot(Le * se, Y * ge) : Math.abs(Le * se) + Math.abs(Y * ge);
      Ne > 0 && (ue = [re - Ne * se, ve - Ne * ge, se / (2 * Ne), ge / (2 * Ne)]);
    }
    le(re, ve, Le, Y, G ? 0 : 1, 0, q, X, D, 0, 0, ue);
  }
  function Se(P, z, Q, w, q, X, D) {
    if (q === "live") {
      U(Q, w, q, X, D);
      return;
    }
    U(P, z, q, X, D, Q - P, w - z);
  }
  return {
    drawAt: Z,
    drawLine: Se,
    fillRect: Ce,
    clearAll() {
      e.bindFramebuffer(e.FRAMEBUFFER, u), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.bindFramebuffer(e.FRAMEBUFFER, p), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.bindFramebuffer(e.FRAMEBUFFER, null);
    },
    getMovementTexture: () => d,
    getPaintTexture: () => g,
    getMovementFbo: () => u,
    getPaintFbo: () => p,
    setBrushSize(P) {
      y = fr(C, P), O = Er(C, y);
    },
    getBrushSize: () => y,
    getBrushSizeIndex: () => O,
    setBrushSizeIndex(P) {
      O = Math.max(0, Math.min(P, C.length - 1)), y = C[O];
    },
    getBrushSizeOptions: () => C,
    generateBrushSizeOptions: $,
    setBrushShape(P) {
      F = P;
    },
    getBrushShape: () => F,
    setFuzzyEdges(P) {
      I = P;
    },
    getFuzzyEdges: () => I,
    setRectOval(P) {
      G = P;
    },
    getRectOval: () => G,
    increaseBrushSize() {
      ({ size: y, index: O } = yr(C, y, 1));
    },
    decreaseBrushSize() {
      ({ size: y, index: O } = yr(C, y, -1));
    },
    resize(P, z) {
      x = P, T = z, j(P, z), $();
    },
    setDisplayAspectCompensation(P) {
      L = P > 0 ? P : 1;
    },
    destroy() {
      e.deleteTexture(d), e.deleteFramebuffer(u), e.deleteTexture(g), e.deleteFramebuffer(p), e.deleteTexture(f), e.deleteFramebuffer(v), e.deleteBuffer(t), e.deleteProgram(i.program);
    }
  };
}
const Mr = 1e3 / 60, vi = 100;
function bi(e, n, o) {
  const a = Math.round(e.x0), i = Math.round(e.y0);
  return {
    x: a,
    y: i,
    w: Math.max(1, Math.min(n, Math.round(e.x1)) - a),
    h: Math.max(1, Math.min(o, Math.round(e.y1)) - i)
  };
}
function wi(e, n, o, a, i) {
  const t = Math.max(1, Math.round(o * 2)), c = Math.round(e - t / 2), d = Math.round(n - t / 2), u = Math.max(0, Math.min(a - 1, c)), g = Math.max(0, Math.min(i - 1, d));
  return {
    x: u,
    y: g,
    w: Math.max(1, Math.min(a, c + t) - u),
    h: Math.max(1, Math.min(i, d + t) - g)
  };
}
function _i(e, n, o) {
  return { shape: (e === "rect" ? o : e === "circle") ? "ellipse" : "box", fuzzy: e !== "rect" && n };
}
function xi(e, n, o) {
  return n === "rect" && !(e === "live" && o !== null);
}
function ha(e, n, o, a) {
  return !e && o !== "rect" && !(n === "live" && a !== null);
}
function yi(e) {
  let n = null, o = null, a = 0;
  function i(c, d, u) {
    o = { x: c, y: d, t: u }, a = u;
  }
  function t(c) {
    return c === n ? !1 : (n = c, e(), !0);
  }
  return {
    getSource: () => n,
    setSource: t,
    stampDown: i,
    stampMove(c, d, u) {
      const g = o;
      if (!g)
        return i(c, d, u), [];
      const p = u - g.t;
      if (p <= 0)
        return o = { x: c, y: d, t: g.t }, [];
      if (p > vi)
        return i(c, d, u), [{ x: c, y: d }];
      o = { x: c, y: d, t: u };
      const f = [];
      for (let v = a + Mr; v <= u; v += Mr) {
        const x = (v - g.t) / p;
        f.push({ x: g.x + (c - g.x) * x, y: g.y + (d - g.y) * x }), a = v;
      }
      return f;
    }
  };
}
const Xn = (e) => [e & 255], Re = (e) => [e >>> 8 & 255, e & 255], B = (e) => [e >>> 24 & 255, e >>> 16 & 255, e >>> 8 & 255, e & 255], vn = (e) => [e.charCodeAt(0), e.charCodeAt(1), e.charCodeAt(2), e.charCodeAt(3)];
function Ao(e) {
  let n = 0;
  for (const i of e) n += i.length;
  const o = new Uint8Array(n);
  let a = 0;
  for (const i of e)
    o.set(i, a), a += i.length;
  return o;
}
function ft(e, ...n) {
  const o = Ao(n);
  return Ao([B(8 + o.length), vn(e), o]);
}
function et(e, n, o, ...a) {
  return ft(e, [n & 255, o >>> 16 & 255, o >>> 8 & 255, o & 255], ...a);
}
const ma = [
  ...B(65536),
  ...B(0),
  ...B(0),
  ...B(0),
  ...B(65536),
  ...B(0),
  ...B(0),
  ...B(0),
  ...B(1073741824)
];
function Ei() {
  return ft(
    "ftyp",
    vn("isom"),
    B(512),
    vn("isom"),
    vn("iso2"),
    vn("avc1"),
    vn("mp41")
  );
}
function Si(e, n) {
  return et(
    "mvhd",
    0,
    0,
    B(0),
    B(0),
    B(e),
    B(n),
    B(65536),
    Re(256),
    Re(0),
    B(0),
    B(0),
    ma,
    B(0),
    B(0),
    B(0),
    B(0),
    B(0),
    B(0),
    B(2)
    // next_track_ID
  );
}
function Ti(e, n, o) {
  return et(
    "tkhd",
    0,
    7,
    B(0),
    B(0),
    B(1),
    B(0),
    B(e),
    B(0),
    B(0),
    Re(0),
    Re(0),
    Re(0),
    Re(0),
    ma,
    B(n * 65536),
    B(o * 65536)
  );
}
function Mi(e, n) {
  return et(
    "mdhd",
    0,
    0,
    B(0),
    B(0),
    B(e),
    B(n),
    Re(21956),
    Re(0)
    // language 'und', pre_defined
  );
}
function Ri() {
  return et(
    "hdlr",
    0,
    0,
    B(0),
    vn("vide"),
    B(0),
    B(0),
    B(0),
    [...Array.from(new TextEncoder().encode("VideoHandler")), 0]
  );
}
function Ci() {
  return et("vmhd", 0, 1, Re(0), Re(0), Re(0), Re(0));
}
function Ai() {
  const e = et("url ", 0, 1), n = et("dref", 0, 0, B(1), e);
  return ft("dinf", n);
}
function Fi(e, n, o) {
  const a = ft("avcC", o);
  return ft(
    "avc1",
    Xn(0),
    Xn(0),
    Xn(0),
    Xn(0),
    Xn(0),
    Xn(0),
    Re(1),
    // data_reference_index
    Re(0),
    Re(0),
    // pre_defined, reserved
    B(0),
    B(0),
    B(0),
    // pre_defined[3]
    Re(e),
    Re(n),
    B(4718592),
    B(4718592),
    // 72dpi h/v resolution
    B(0),
    Re(1),
    // frame_count
    new Uint8Array(32),
    // compressorname
    Re(24),
    // depth
    Re(65535),
    // pre_defined -1
    a
  );
}
function Li(e, n) {
  const o = e.samples.length, a = et("stsd", 0, 0, B(1), Fi(e.width, e.height, e.avccDescription)), i = et("stts", 0, 0, B(1), B(o), B(1)), t = et("stsc", 0, 0, B(1), B(1), B(o), B(1)), c = et("stsz", 0, 0, B(0), B(o), e.samples.flatMap((p) => B(p.data.length))), d = et("stco", 0, 0, B(1), B(n)), u = [];
  e.samples.forEach((p, f) => {
    p.isKey && u.push(...B(f + 1));
  });
  const g = et("stss", 0, 0, B(u.length / 4), u);
  return ft("stbl", a, i, t, c, d, g);
}
function Pi(e, n, o, a) {
  const i = ft("minf", Ci(), Ai(), Li(e, n)), t = ft("mdia", Mi(o, a), Ri(), i), c = ft("trak", Ti(a, e.width, e.height), t);
  return ft("moov", Si(o, a), c);
}
function Di(e) {
  const n = e.fps, o = e.samples.length, a = Ei(), i = a.length + 8, t = ft("mdat", Ao(e.samples.map((d) => d.data))), c = Pi(e, i, n, o);
  return Ao([a, t, c]);
}
const ka = 51, Rr = 30, Bi = 6, or = 6, Ii = 6, Ui = 12, zi = 1, Cr = 2, Ro = (e, n) => Math.max(n, Math.min(ka, e));
function Oi(e) {
  return e.measuredBytes <= 0 ? e.qpFloor : Ro(Math.round(e.probeQp + or * Math.log2(e.measuredBytes / e.targetBytes)), e.qpFloor);
}
function Ni(e) {
  let n = Ro(e.initialQp ?? e.qpFloor, e.qpFloor);
  const o = e.loopClose, a = Ro(n - (o?.keyframeQpOffset ?? 0), e.qpFloor), i = Math.min(e.totalFrames - 1, o?.frames ?? 0), t = e.totalFrames - i;
  let c = !1, d = 0, u = 0, g = 0, p = 0;
  const f = [];
  function v(T) {
    return T === 0 ? a : T < t ? n : Math.round(n + (a - n) * ((T - t + 1) / i));
  }
  function x(T) {
    let C = 0;
    for (let O = Math.max(t, u); O < e.totalFrames; O++)
      C += T * (2 ** ((n - v(O)) / or) - 1);
    return C;
  }
  return {
    onChunk(T) {
      if (d += T, u++, (!o || u > 1) && (f.push(T), f.length > Rr && f.shift()), g++, g < Bi) return;
      g = 0;
      const C = Math.max(1, e.totalFrames - u), O = f.reduce((h, V) => h + V, 0) / f.length;
      c = d + O * C > e.hardCapBytes;
      let y;
      const L = e.softCapBytes - d - x(O);
      if (L > 0)
        y = L / C;
      else {
        const h = e.hardCapBytes - d;
        if (h > 0)
          y = h / C;
        else {
          n = ka;
          return;
        }
      }
      const F = O === 0 ? -Cr : or * Math.log2(O / y);
      if (Math.abs(F) < Cr) return;
      const I = Math.round(n + F), G = c ? Ui : u < p ? 0 : Ii, j = Math.max(n - zi, Math.min(n + G, I)), $ = Ro(j, e.qpFloor);
      $ > n && (p = u + Rr), n = $;
    },
    nextQp: (T) => o && T !== void 0 && !c ? v(T) : n
  };
}
function Hi(e, n) {
  return Math.max(0, Math.min(Math.floor(e), Math.floor(n / 2)));
}
function rr(e, n, o) {
  if (e < n) return { action: "probe", outputIndex: e };
  const a = e - n;
  if (a < o) return { action: "skip", snapshot: a === 0 };
  if (a < n) return { action: "encode", outputIndex: a - o };
  const i = a - n;
  return i < o ? { action: "blend", outputIndex: a - o, weight: (i + 1) / o } : { action: "done" };
}
const Dt = Io, pr = 2 * Dt, ga = Math.round(1.5 * Dt), so = 18, Ar = 30, Fr = 9e7, Xi = 1e8, Gi = 6, Vi = Math.round(0.5 * Dt), Wi = 0.15;
function va(e, n) {
  return Math.max(1, Math.floor(Na().height / Math.min(e, n)));
}
function Yi(e) {
  return typeof e != "number" || !Number.isFinite(e) || e < 1 ? pr : Math.round(e);
}
let Lr = null;
function Pr(e, n, o) {
  const a = new OffscreenCanvas(e, n), i = a.getContext("2d"), t = i.createImageData(e, n), c = t.data;
  for (let d = 0; d < c.length; d += 4)
    c[d] = Math.random() * 256 | 0, c[d + 1] = Math.random() * 256 | 0, c[d + 2] = Math.random() * 256 | 0, c[d + 3] = 255;
  return i.putImageData(t, 0, 0), new VideoFrame(a, { timestamp: o });
}
function qi() {
  return Lr ??= (async () => {
    const e = [];
    let n = null, o = null, a = null;
    try {
      return n = new VideoEncoder({
        output: (i) => e.push(i.byteLength),
        error: () => {
        }
      }), n.configure({
        codec: "avc1.42001f",
        // Baseline 3.1 — adequate for the 320×180 probe
        width: 320,
        height: 180,
        framerate: 30,
        bitrateMode: "quantizer"
      }), o = Pr(320, 180, 0), a = Pr(320, 180, 33333), n.encode(o, { keyFrame: !0, avc: { quantizer: 10 } }), n.encode(a, { keyFrame: !0, avc: { quantizer: 51 } }), await n.flush(), e.length === 2 && e[0] > e[1] * 2;
    } catch {
      return !1;
    } finally {
      try {
        o?.close();
      } catch {
      }
      try {
        a?.close();
      } catch {
      }
      try {
        n?.close();
      } catch {
      }
    }
  })(), Lr;
}
const $i = 8, Ki = ["avc1.640034", "avc1.4D4034", "avc1.42E034"];
function Zi(e, n, o, a = Dt) {
  switch (rr(e, n, o).action) {
    case "probe":
      return { seconds: Math.ceil(n / a), pulse: !0 };
    case "skip":
    case "encode":
      return { seconds: Math.ceil((2 * n - e) / a), pulse: !1 };
    default:
      return { seconds: 0, pulse: !0 };
  }
}
function ji(e) {
  return ArrayBuffer.isView(e) ? new Uint8Array(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength)) : new Uint8Array(e);
}
async function ba(e, n) {
  if (typeof VideoEncoder > "u") return null;
  for (const o of Ki)
    try {
      if ((await VideoEncoder.isConfigSupported({
        codec: o,
        width: e,
        height: n,
        framerate: Dt,
        bitrateMode: "quantizer"
      })).supported) return o;
    } catch {
    }
  return null;
}
async function Qi(e, n) {
  const o = va(e, n), [a, i] = await Promise.all([
    ba(e * o, n * o),
    qi()
  ]);
  return a !== null && i;
}
function wa(e) {
  return e.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function _a(e, n, o, a) {
  e.viewport(0, 0, n.width, n.height);
  let i = n.width, t = n.height, c = new Uint8Array(i * t * 4);
  if (e.bindFramebuffer(e.FRAMEBUFFER, null), e.readPixels(0, 0, i, t, e.RGBA, e.UNSIGNED_BYTE, c), !c.some((v) => v !== 0) && o) {
    i = a.width, t = a.height, c = new Uint8Array(i * t * 4);
    const v = e.createFramebuffer();
    e.bindFramebuffer(e.FRAMEBUFFER, v), e.framebufferTexture2D(
      e.FRAMEBUFFER,
      e.COLOR_ATTACHMENT0,
      e.TEXTURE_2D,
      o,
      0
    ), e.readPixels(0, 0, i, t, e.RGBA, e.UNSIGNED_BYTE, c), e.bindFramebuffer(e.FRAMEBUFFER, null), e.deleteFramebuffer(v);
    for (let x = 3; x < c.length; x += 4) c[x] = 255;
  }
  const d = document.createElement("canvas");
  d.width = i, d.height = t;
  const u = d.getContext("2d");
  if (!u) return null;
  const g = u.createImageData(i, t);
  for (let v = 0; v < t; v++) {
    const x = v * i * 4, T = (t - 1 - v) * i * 4;
    g.data.set(c.subarray(x, x + i * 4), T);
  }
  if (u.putImageData(g, 0, 0), i === n.width && t === n.height) return d;
  const p = document.createElement("canvas");
  p.width = n.width, p.height = n.height;
  const f = p.getContext("2d");
  return f ? (f.imageSmoothingEnabled = !1, f.drawImage(d, 0, 0, p.width, p.height), p) : null;
}
function Ji(e, n, o, a, i) {
  const t = _a(e, n, o, a);
  if (!t) {
    console.error("Failed to get 2D context for screenshot");
    return;
  }
  t.toBlob((c) => {
    if (!c) {
      console.error("Failed to create screenshot blob");
      return;
    }
    const d = URL.createObjectURL(c), u = document.createElement("a");
    u.href = d, u.download = i ? `${wa(i)}.png` : "screenshot.png", u.click(), URL.revokeObjectURL(d);
  }, "image/png");
}
function el(e, n, o, a, i, t) {
  let c = "idle", d = null, u = null, g = [], p = null, f = 0, v = pr, x = 0, T = null, C = 0, O = 0, y = 0, L = 0, F = null, I = null, G = 0, j = !1, $ = !1, h = null, V = so, M = 0;
  function ee(X) {
    X !== c && (c = X, o?.(X));
  }
  function le(X) {
    return {
      codec: X,
      // Record dims, not canvas dims — the composite path pads if they differ.
      width: C,
      height: O,
      framerate: Dt,
      bitrateMode: "quantizer",
      // per-frame QP via encode options; no bitrate target
      latencyMode: "realtime",
      // suppress B-frames → monotonic timestamps (muxer requires this)
      avc: { format: "avc" }
      // AVCC length-prefixed output + avcC description
    };
  }
  function Z() {
    M++;
    try {
      d?.close();
    } catch {
    }
    d = null, u = null, g = [], p = null, f = 0, G = 0, j = !1, $ = !1, h = null, V = so, F = null, I = null;
  }
  function U() {
    Z(), ee("idle");
  }
  function Ce(X) {
    if (n) {
      n(X, "mp4");
      return;
    }
    const D = URL.createObjectURL(X), W = document.createElement("a");
    W.href = D, W.download = T ? `${wa(T)}.mp4` : "recording.mp4", W.style.display = "none", document.body.appendChild(W), W.click(), setTimeout(() => {
      document.body.removeChild(W), URL.revokeObjectURL(D);
    }, 1e3);
  }
  async function Se() {
    if (!d) {
      U();
      return;
    }
    ee("finishing");
    const X = M;
    try {
      if (await d.flush(), X !== M) return;
      if (!p) throw new Error("No avcC description from encoder");
      const D = Di({
        // Record dims, not canvas dims — the composite path pads if they differ.
        width: C,
        height: O,
        fps: Dt,
        avccDescription: p,
        samples: g
      });
      Ce(new Blob([D], { type: "video/mp4" }));
    } catch (D) {
      console.error("Recording finalize failed", D);
    } finally {
      X === M && (Z(), ee("idle"));
    }
  }
  async function P() {
    if (!d || !u) {
      U();
      return;
    }
    const X = M;
    try {
      if (await d.flush(), X !== M) return;
      d.close(), d = null, V = Oi({
        measuredBytes: G,
        probeQp: Ar,
        targetBytes: Fr * v / (v + Wi * x),
        qpFloor: so
      }), h = Ni({
        totalFrames: v,
        softCapBytes: Fr,
        hardCapBytes: Xi,
        qpFloor: so,
        initialQp: V,
        loopClose: { frames: Vi, keyframeQpOffset: Gi }
      }), d = new VideoEncoder({
        output: (D, W) => {
          !p && W?.decoderConfig?.description && (p = ji(W.decoderConfig.description));
          const J = new Uint8Array(D.byteLength);
          D.copyTo(J), g.push({ data: J, isKey: D.type === "key" }), h?.onChunk(D.byteLength);
        },
        error: (D) => {
          console.error("VideoEncoder error (pass B)", D), U();
        }
      }), d.configure(le(u)), j = !1, $ = !1;
    } catch (D) {
      console.error("Recording pass transition failed", D), U();
    }
  }
  async function z() {
    if (c !== "idle") return;
    const X = va(e.width, e.height);
    y = e.width * X, L = e.height * X;
    const D = t?.() ?? { width: e.width, height: e.height };
    if (C = Math.max(Math.round(D.width), y), O = Math.max(Math.round(D.height), L), u = await ba(C, O), !u) {
      console.warn("Recording unsupported: no compatible H.264 encoder");
      return;
    }
    if (C !== e.width || O !== e.height) {
      if (F = new OffscreenCanvas(C, O), I = F.getContext("2d", { alpha: !1 }), !I) {
        console.warn("Recording unsupported: no 2D context for letterbox compositing"), F = null, u = null;
        return;
      }
      I.imageSmoothingEnabled = !1, I.fillStyle = "#000", I.fillRect(0, 0, C, O);
    } else
      F = null, I = null;
    v = Yi(a?.()), x = Hi(ga, v), T = i?.() ?? null, g = [], p = null, f = 0, G = 0, j = !0, $ = !1, h = null, V = so;
    try {
      d = new VideoEncoder({
        output: (W) => {
          G += W.byteLength;
        },
        error: (W) => {
          console.error("VideoEncoder error (pass A)", W), U();
        }
      }), d.configure(le(u));
    } catch (W) {
      console.error("Recording unavailable: VideoEncoder setup failed at runtime", W);
      try {
        d?.close();
      } catch {
      }
      d = null, u = null, F = null, I = null;
      return;
    }
    ee("recording");
  }
  function Q() {
    if (c !== "recording" || !d || $) return null;
    const X = rr(f, v, x);
    return X.action === "done" ? null : X;
  }
  function w() {
    const X = Q();
    if (!X || !d) return;
    if (X.action === "skip") {
      f++;
      return;
    }
    const D = X.outputIndex, W = Math.round(D * 1e6 / Dt), J = Math.round(1e6 / Dt);
    let ce = e;
    F && I && (I.drawImage(
      e,
      Math.round((C - y) / 2),
      Math.round((O - L) / 2),
      y,
      L
    ), ce = F);
    const oe = new VideoFrame(ce, { timestamp: W, duration: J });
    d.encode(oe, {
      keyFrame: D === 0,
      avc: { quantizer: j ? Ar : h?.nextQp(D) ?? V }
    }), oe.close(), f++, j ? f >= v && ($ = !0, P()) : rr(f, v, x).action === "done" && Se();
  }
  function q() {
    c === "recording" && U();
  }
  return {
    isRecording: () => c !== "idle",
    getStatus: () => c,
    isBackpressured: () => c === "recording" && !!d && d.encodeQueueSize > $i,
    start: () => {
      z();
    },
    stop: q,
    tick: w,
    getFrameStep: Q,
    // Finishing is past the schedule's end: the tail's pulsing 0.
    getCountdown: () => c === "idle" ? null : Zi(f, v, x),
    destroy() {
      c !== "idle" && q(), Z();
    }
  };
}
const xa = [137, 80, 78, 71, 13, 10, 26, 10], bn = 4;
function Ue(e) {
  throw new Error(`[sketch-engine] png: ${e}`);
}
const tl = (() => {
  const e = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let o = n;
    for (let a = 0; a < 8; a++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
    e[n] = o >>> 0;
  }
  return e;
})();
function ya(e) {
  let n = 4294967295;
  for (let o = 0; o < e.length; o++) n = tl[(n ^ e[o]) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function So(e, n) {
  return (e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]) >>> 0;
}
function Fo(e, n, o) {
  e[n] = o >>> 24 & 255, e[n + 1] = o >>> 16 & 255, e[n + 2] = o >>> 8 & 255, e[n + 3] = o & 255;
}
function Ea(e) {
  const n = new Uint8Array(e.reduce((a, i) => a + i.length, 0));
  let o = 0;
  for (const a of e)
    n.set(a, o), o += a.length;
  return n;
}
function Go(e, n) {
  const o = new Uint8Array(12 + n.length);
  Fo(o, 0, n.length);
  for (let a = 0; a < 4; a++) o[4 + a] = e.charCodeAt(a);
  return o.set(n, 8), Fo(o, 8 + n.length, ya(o.subarray(4, 8 + n.length))), o;
}
async function nl(e, n) {
  const o = new Blob([e]).stream().pipeThrough(n);
  return new Uint8Array(await new Response(o).arrayBuffer());
}
async function ol(e, n) {
  const o = new Blob(e).stream().pipeThrough(new DecompressionStream("deflate")).getReader(), a = [];
  let i = 0;
  for (; ; ) {
    let t;
    try {
      t = await o.read();
    } catch {
      await o.cancel().catch(() => {
      }), Ue("corrupt image data");
    }
    if (t.done) break;
    i += t.value.byteLength, i > n && (await o.cancel().catch(() => {
    }), Ue("image data is larger than its IHDR size allows")), a.push(t.value);
  }
  return Ea(a);
}
async function Vo(e, n, o) {
  const a = n * bn;
  e.length !== a * o && Ue(`expected ${a * o} bytes for ${n}x${o}, got ${e.length}`);
  const i = new Uint8Array(o * (a + 1));
  for (let c = 0; c < o; c++) i.set(e.subarray(c * a, (c + 1) * a), c * (a + 1) + 1);
  const t = new Uint8Array(13);
  return Fo(t, 0, n), Fo(t, 4, o), t[8] = 8, t[9] = 6, Ea([
    new Uint8Array(xa),
    Go("IHDR", t),
    Go("IDAT", await nl(i, new CompressionStream("deflate"))),
    Go("IEND", new Uint8Array(0))
  ]);
}
class Sa extends Error {
  width;
  height;
  constructor(n, o, a) {
    super(`[sketch-engine] png: image is ${n}x${o}, expected ${a.width}x${a.height}`), this.name = "PngSizeMismatchError", this.width = n, this.height = o;
  }
}
async function rl(e, n) {
  (e.length < 8 || xa.some((v, x) => e[x] !== v)) && Ue("bad signature");
  let o = 0, a = 0, i = !1, t = !1;
  const c = [];
  let d = 8;
  for (; d < e.length && !t; ) {
    d + 12 > e.length && Ue("truncated chunk");
    const v = So(e, d);
    d + 12 + v > e.length && Ue("truncated chunk");
    const x = e.subarray(d + 4, d + 8 + v), T = String.fromCharCode(x[0], x[1], x[2], x[3]);
    ya(x) !== So(e, d + 8 + v) && Ue(`bad CRC on ${T}`);
    const C = x.subarray(4);
    if (i)
      T === "IDAT" ? c.push(C) : T === "IEND" && (t = !0);
    else {
      if ((T !== "IHDR" || v !== 13) && Ue("missing IHDR"), o = So(C, 0), a = So(C, 4), (o === 0 || a === 0) && Ue(`bad size ${o}x${a}`), C[8] !== 8 && Ue(`unsupported bit depth ${C[8]}`), C[9] !== 6 && Ue(`unsupported color type ${C[9]}`), (C[10] !== 0 || C[11] !== 0) && Ue("unsupported compression/filter method"), C[12] !== 0 && Ue("interlaced images are unsupported"), n && (o !== n.width || a !== n.height))
        throw new Sa(o, a, n);
      i = !0;
    }
    d += 12 + v;
  }
  i || Ue("missing IHDR"), c.length || Ue("missing IDAT");
  const u = o * bn, g = a * (u + 1), p = await ol(c, g);
  p.length !== g && Ue("image data has the wrong length");
  const f = new Uint8Array(a * u);
  for (let v = 0; v < a; v++) {
    const x = p[v * (u + 1)], T = v * (u + 1) + 1, C = v * u;
    if (x === 0) {
      f.set(p.subarray(T, T + u), C);
      continue;
    }
    const O = C - u;
    for (let y = 0; y < u; y++) {
      const L = y >= bn ? f[C + y - bn] : 0, F = v > 0 ? f[O + y] : 0;
      let I;
      switch (x) {
        case 0:
          I = 0;
          break;
        case 1:
          I = L;
          break;
        case 2:
          I = F;
          break;
        case 3:
          I = L + F >> 1;
          break;
        case 4: {
          const G = y >= bn && v > 0 ? f[O + y - bn] : 0, j = L + F - G, $ = Math.abs(j - L), h = Math.abs(j - F), V = Math.abs(j - G);
          I = $ <= h && $ <= V ? L : h <= V ? F : G;
          break;
        }
        default:
          Ue(`unknown filter type ${x}`);
      }
      f[C + y] = p[T + y] + I & 255;
    }
  }
  return { width: o, height: a, data: f };
}
function Wn(e, n, o) {
  const a = n * bn, i = new Uint8Array(e.length);
  for (let t = 0; t < o; t++) i.set(e.subarray(t * a, (t + 1) * a), (o - 1 - t) * a);
  return i;
}
function To(e) {
  throw new Error(`[sketch-engine] state: ${e}`);
}
function Wo(e, n, o, a) {
  const i = new Uint8Array(o * a * 4);
  return e.bindFramebuffer(e.FRAMEBUFFER, n), e.readPixels(0, 0, o, a, e.RGBA, e.UNSIGNED_BYTE, i), e.bindFramebuffer(e.FRAMEBUFFER, null), i;
}
function Yo(e, n, o, a, i) {
  const t = [
    [e.UNPACK_ALIGNMENT, 1],
    [e.UNPACK_FLIP_Y_WEBGL, !1],
    [e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1],
    [e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE]
  ], c = t.map(([d]) => e.getParameter(d));
  e.bindTexture(e.TEXTURE_2D, n);
  for (const [d, u] of t) e.pixelStorei(d, u);
  e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, o, a, e.RGBA, e.UNSIGNED_BYTE, i), t.forEach(([d, u], g) => {
    c[g] !== u && e.pixelStorei(d, c[g]);
  }), e.bindTexture(e.TEXTURE_2D, null);
}
async function al(e) {
  const { gl: n } = e, o = e.getSeed(), a = e.getFrame(), { width: i, height: t } = e.getSimSize(), c = Wn(Wo(n, e.getPaint().fbo, i, t), i, t), d = Wn(Wo(n, e.getMovement().fbo, i, t), i, t), u = Wn(Wo(n, e.getFeedback().fbo, i, t), i, t), [g, p, f] = await Promise.all([
    Vo(c, i, t),
    Vo(d, i, t),
    Vo(u, i, t)
  ]);
  return { seed: o, simWidth: i, simHeight: t, frame: a, paint: g, movement: p, state: f };
}
async function il(e, n) {
  const { frame: o } = n;
  (!Number.isSafeInteger(o) || o < 0) && To(`frame must be a non-negative safe integer, got ${String(o)}`), e.isRecording() && To("cannot restore while recording");
  const { width: a, height: i } = Wa(n.seed), t = async (x) => {
    try {
      return await rl(n[x], { width: a, height: i });
    } catch (T) {
      throw T instanceof Sa && To(`${x} PNG is ${T.width}x${T.height}, seed "${n.seed}" needs ${a}x${i}`), T;
    }
  }, c = await t("paint"), d = await t("movement"), u = await t("state");
  e.isRecording() && To("cannot restore while recording");
  const g = Wn(c.data, a, i), p = Wn(d.data, a, i), f = Wn(u.data, a, i), { gl: v } = e;
  e.setSeed(n.seed), Yo(v, e.getPaint().texture, a, i, g), Yo(v, e.getMovement().texture, a, i, p), Yo(v, e.getFeedback().texture, a, i, f), e.setFrame(o), e.present();
}
function ll(e, n, o) {
  return `${n ? `${e}_${n}` : e}_f${o}`;
}
function sl(e, n, o, a, i = !1) {
  const t = o.getBoundingClientRect(), { width: c, height: d } = a;
  return i ? {
    x: c * ((n - t.top) / t.height),
    y: d * ((e - t.left) / t.width)
  } : {
    x: (e - t.left) * (c / t.width),
    y: d - (n - t.top) * (d / t.height)
  };
}
const Ta = 4;
function cl(e, n, o, a, i = !1) {
  if (Math.hypot(n.x - e.x, n.y - e.y) < Ta) return null;
  i && (n = ul(e, n));
  const t = n.x - e.x, c = n.y - e.y, d = Math.hypot(t, c), u = (C) => Math.min(Math.max(C, 0), o), g = (C) => Math.min(Math.max(C, 0), a), p = {
    x0: Math.min(e.x, n.x),
    y0: Math.min(e.y, n.y),
    x1: Math.max(e.x, n.x),
    y1: Math.max(e.y, n.y)
  }, f = u(p.x0), v = u(p.x1), x = g(p.y0), T = g(p.y1);
  return v - f < 1 || T - x < 1 ? null : { x0: f, y0: x, x1: v, y1: T, flowDir: [t / d, c / d], unclamped: p };
}
function ul(e, n) {
  const o = n.x - e.x, a = n.y - e.y, i = Math.max(Math.abs(o), Math.abs(a));
  return { x: e.x + (o < 0 ? -i : i), y: e.y + (a > 0 ? i : -i) };
}
function fl(e, n = 2) {
  const o = 1e3 / e;
  let a = -1 / 0;
  return {
    shouldRender(i) {
      return i < a - n ? !1 : (a = i - a > o ? i + o : a + o, !0);
    },
    reset() {
      a = -1 / 0;
    }
  };
}
function dl() {
  const e = globalThis.navigator?.deviceMemory;
  return typeof e == "number" ? e >= 8 : typeof globalThis.matchMedia != "function" ? !1 : !globalThis.matchMedia("(any-pointer: coarse)").matches;
}
function pl() {
  return dl() ? 3 : 1;
}
function hl(e, n) {
  const { gl: o } = e, a = [], i = [], t = [];
  let c = null, d = 0, u = 0, g = !1;
  const p = () => n;
  function f() {
    let F = !1;
    for (let I = 0; I < 8; I++) {
      const G = o.getError();
      if (G === o.OUT_OF_MEMORY) F = !0;
      else if (G === o.NO_ERROR) break;
    }
    return F;
  }
  function v() {
    const F = t.pop();
    if (F) return F;
    const { width: I, height: G } = e.getSimSize();
    d = I, u = G;
    const j = { paint: po(o, I, G), movement: po(o, I, G) };
    return o.bindFramebuffer(o.FRAMEBUFFER, null), o.bindTexture(o.TEXTURE_2D, null), f() ? (t.push(j), T(), g = !0, e.onOutOfMemory(), null) : j;
  }
  function x() {
    for (const F of t.splice(0))
      for (const I of [F.paint, F.movement])
        o.deleteTexture(I.texture), o.deleteFramebuffer(I.fbo);
  }
  function T() {
    t.push(...a.splice(0), ...i.splice(0)), x();
  }
  function C(F, I) {
    o.bindFramebuffer(o.READ_FRAMEBUFFER, F), o.bindFramebuffer(o.DRAW_FRAMEBUFFER, I), o.blitFramebuffer(0, 0, d, u, 0, 0, d, u, o.COLOR_BUFFER_BIT, o.NEAREST);
  }
  function O(F) {
    C(e.getPaintFbo(), F.paint.fbo), C(e.getMovementFbo(), F.movement.fbo), o.bindFramebuffer(o.FRAMEBUFFER, null);
  }
  function y(F) {
    C(F.paint.fbo, e.getPaintFbo()), C(F.movement.fbo, e.getMovementFbo()), o.bindFramebuffer(o.FRAMEBUFFER, null);
  }
  function L(F, I) {
    if (c || F.length === 0) return !1;
    const G = v();
    if (!G) return !1;
    const j = F.pop();
    return O(G), y(j), I.push(G), t.push(j), !0;
  }
  return {
    beforeWrite() {
      c || g || (c = v(), c && O(c));
    },
    commit() {
      if (!c) return !1;
      a.push(c), c = null, t.push(...i.splice(0));
      const F = p();
      for (; a.length > F; ) t.push(a.shift());
      return !0;
    },
    revert() {
      c && (y(c), t.push(c), c = null);
    },
    undo: () => L(a, i),
    redo: () => L(i, a),
    canUndo: () => a.length > 0,
    canRedo: () => i.length > 0,
    limit: p,
    release: T,
    clear() {
      g = !1, t.push(...a.splice(0), ...i.splice(0)), c && t.push(c), c = null;
      const { width: F, height: I } = e.getSimSize();
      (F !== d || I !== u) && x();
    },
    destroy() {
      this.clear(), x();
    }
  };
}
const ml = 1, co = 60 / Io, Dr = 1.1, kl = 1, gl = 30 * Io, vl = 10.123, bl = 1, wl = 0.33, _l = 3, xl = 0.99, yl = 3.3, El = 0.2, Sl = 0.2, Tl = 1;
function ar(e, n, o) {
  const a = e.createTexture();
  return e.bindTexture(e.TEXTURE_2D, a), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, n, o, 0, e.RGBA, e.UNSIGNED_BYTE, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), a;
}
function _t(e, n, o) {
  const a = ar(e, n, o), i = e.createFramebuffer();
  return e.bindFramebuffer(e.FRAMEBUFFER, i), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, a, 0), { texture: a, fbo: i };
}
function Ml(e, n) {
  const o = new Uint8Array(n * n * 4), a = Math.round(pa(e)[0] * 255);
  for (let i = 0; i < n; i++) {
    const t = n - 1 - i, c = e === "solidCycle" ? Math.floor(t / n * 65535 + 0.5) : 0;
    for (let d = 0; d < n; d++) {
      const u = (i * n + d) * 4;
      o[u] = a, o[u + 1] = c >> 8, o[u + 2] = c & 255, o[u + 3] = 255;
    }
  }
  return o;
}
function Gn() {
  const e = /* @__PURE__ */ new Set();
  return {
    add(n) {
      return e.add(n), () => {
        e.delete(n);
      };
    },
    emit(...n) {
      for (const o of [...e]) o(...n);
    }
  };
}
function ac(e) {
  const { canvas: n, onFpsUpdate: o, onRecordingStop: a } = e, i = n.getContext("webgl2", {
    // Not preserved: on tile GPUs a preserved buffer costs an output-sized copy
    // per present. Everything that reads the canvas does it in the task that
    // drew it: the recorder's tick() right after render()'s present, and
    // captureThumbnail/captureScreenshot present first.
    preserveDrawingBuffer: !1,
    antialias: !1,
    // Nothing depth-tests; skip the output-sized depth buffer.
    depth: !1
  });
  if (!i) throw new Error("WebGL2 not supported");
  const t = i, c = [t.COLOR_ATTACHMENT0], d = [t.COLOR];
  let u = !1;
  const g = (l) => {
    l.preventDefault(), u = !0, gt = !1, cancelAnimationFrame(Mt), be.clear(), Ge.emit(), e.onContextLost?.();
  };
  n.addEventListener("webglcontextlost", g);
  let p = e.seed ?? ca(), f = er(p), v = f.canvasScale, x = e.disableWarpFx ?? !0, T = 1440, C = 1080, O = !0;
  const y = () => fo(T * v), L = () => fo(C * v), F = () => ({ width: y(), height: L() }), I = () => n.width, G = () => n.height, j = () => ({ width: I(), height: G() }), $ = () => O ? Oa(v, !x) : 1;
  n.width = y() * $(), n.height = L() * $(), t.viewport(0, 0, y(), L()), n.style.imageRendering = "-moz-crisp-edges", n.style.imageRendering = "pixelated", n.style.touchAction = "none", n.style.display = "block";
  const h = gn(t, ei, ti);
  if (!h) throw new Error("Failed to create main shader program");
  const V = {
    position: t.getAttribLocation(h, "a_position"),
    texCoord: t.getAttribLocation(h, "a_texCoord")
  }, M = {
    targetFps: t.getUniformLocation(h, "u_targetFps"),
    brushFrameCount: t.getUniformLocation(h, "u_brushFrameCount"),
    brushTime: t.getUniformLocation(h, "u_brushTime"),
    brushLoopFrames: t.getUniformLocation(h, "u_brushLoopFrames"),
    brushBlockTime: t.getUniformLocation(h, "u_brushBlockTime"),
    texture: t.getUniformLocation(h, "u_texture"),
    resolution: t.getUniformLocation(h, "u_resolution"),
    staticLoopPhase: t.getUniformLocation(h, "u_staticLoopPhase"),
    steppedHuePhase: t.getUniformLocation(h, "u_steppedHuePhase"),
    staticCyclesBlank: t.getUniformLocation(h, "u_staticCyclesBlank"),
    staticCyclesBlock: t.getUniformLocation(h, "u_staticCyclesBlock"),
    staticCyclesEdge: t.getUniformLocation(h, "u_staticCyclesEdge"),
    pixelRatio: t.getUniformLocation(h, "u_pixelDensity"),
    chunkType: t.getUniformLocation(h, "u_chunkType"),
    checkerScale: t.getUniformLocation(h, "u_checkerScale"),
    moveSpeed: t.getUniformLocation(h, "u_moveSpeed"),
    resetEdgeThreshold: t.getUniformLocation(h, "u_resetEdgeThreshold"),
    staticResetThreshold: t.getUniformLocation(h, "u_staticResetThreshold"),
    extraMoveStutterScale: t.getUniformLocation(h, "u_extraMoveStutterScale"),
    extraMoveStutterThreshold: t.getUniformLocation(h, "u_extraMoveStutterThreshold"),
    extraFallStutterScale: t.getUniformLocation(h, "u_extraFallStutterScale"),
    extraFallStutterThreshold: t.getUniformLocation(h, "u_extraFallStutterThreshold"),
    fallWaterfallMult: t.getUniformLocation(h, "u_fallWaterfallMult"),
    seedOffset: t.getUniformLocation(h, "u_seedOffset"),
    ribbonDirtThreshold: t.getUniformLocation(h, "u_ribbonDirtThreshold"),
    dirtNoiseScale: t.getUniformLocation(h, "u_dirtNoiseScale"),
    useColorCycle: t.getUniformLocation(h, "u_useColorCycle"),
    blankStaticScale: t.getUniformLocation(h, "u_blankStaticScale"),
    blankStaticThreshold: t.getUniformLocation(h, "u_blankStaticThreshold"),
    blankStaticTimeMult: t.getUniformLocation(h, "u_blankStaticTimeMult"),
    gradientBlockPattern: t.getUniformLocation(h, "u_gradientBlockPattern"),
    noiseMultiplier: t.getUniformLocation(h, "u_noiseMultiplier"),
    bgStyle: t.getUniformLocation(h, "u_bgStyle"),
    staticColor1: t.getUniformLocation(h, "u_staticColor1"),
    staticColor2: t.getUniformLocation(h, "u_staticColor2"),
    staticColor3: t.getUniformLocation(h, "u_staticColor3"),
    globalFreeze: t.getUniformLocation(h, "u_globalFreeze"),
    noiseFreeze: t.getUniformLocation(h, "u_noiseFreeze"),
    resolvedTexture: t.getUniformLocation(h, "u_resolvedTexture"),
    movementTexture: t.getUniformLocation(h, "u_movementTexture"),
    paintTexture: t.getUniformLocation(h, "u_paintTexture")
  }, ee = gn(t, lo, ai);
  if (!ee) throw new Error("Failed to create resolve program");
  const le = {
    position: t.getAttribLocation(ee, "a_position"),
    texCoord: t.getAttribLocation(ee, "a_texCoord")
  }, Z = {
    texture: t.getUniformLocation(ee, "u_texture"),
    useColorCycle: t.getUniformLocation(ee, "u_useColorCycle"),
    cycleHue: t.getUniformLocation(ee, "u_cycleHue"),
    cycleHueSmooth: t.getUniformLocation(ee, "u_cycleHueSmooth"),
    staticColor1: t.getUniformLocation(ee, "u_staticColor1"),
    staticColor2: t.getUniformLocation(ee, "u_staticColor2"),
    staticColor3: t.getUniformLocation(ee, "u_staticColor3"),
    blankColorMult: t.getUniformLocation(ee, "u_blankColorMult")
  }, U = gn(t, lo, ri);
  if (!U) throw new Error("Failed to create display program");
  const Ce = {
    position: t.getAttribLocation(U, "a_position"),
    texCoord: t.getAttribLocation(U, "a_texCoord")
  }, Se = {
    texture: t.getUniformLocation(U, "u_texture"),
    crtEnabled: t.getUniformLocation(U, "u_crtEnabled"),
    bloomEnabled: t.getUniformLocation(U, "u_bloomEnabled"),
    bloomTex: t.getUniformLocation(U, "u_bloomTex"),
    bloomIntensity: t.getUniformLocation(U, "u_bloomIntensity"),
    bloomEdgeFade: t.getUniformLocation(U, "u_bloomEdgeFade"),
    viewZoom: t.getUniformLocation(U, "u_viewZoom"),
    viewCenter: t.getUniformLocation(U, "u_viewCenter")
  };
  let P = !e.disableBloom;
  const z = 0.25, Q = 0.225, w = 1.25, q = 4, X = 0.015;
  let D = null, W = !1;
  const J = () => ll(p, D, mt), ce = 32, oe = 10, re = 100, ve = 100, Le = 1e-4;
  let Y = 1, ue = 0.5, se = 0.5, ge = -1;
  const Ne = Gn();
  function Te() {
    const l = 0.5 / Y, _ = oe / y(), b = oe / L();
    ue = Math.min(1 - _ + l, Math.max(_ - l, ue)), se = Math.min(1 - b + l, Math.max(b - l, se));
  }
  function Pe() {
    Te(), Rn(), Ne.emit();
  }
  function xe(l) {
    const _ = ge < 0 ? 0 : Math.min(ve, l - ge);
    if (ge = l, Y !== 1 || Ee !== null || ue === 0.5 && se === 0.5) return;
    const b = 1 - Math.exp(-_ / re);
    ue += (0.5 - ue) * b, se += (0.5 - se) * b, Math.abs(ue - 0.5) < Le && (ue = 0.5), Math.abs(se - 0.5) < Le && (se = 0.5), Pe();
  }
  const He = 5.5;
  function Me(l, _) {
    if (x) return [l / y(), _ / L()];
    const b = l / y() * 2 - 1, R = _ / L() * 2 - 1, H = R / He, K = b / He;
    return [(b + b * H * H) * 0.5 + 0.5, (R + R * K * K) * 0.5 + 0.5];
  }
  function tt(l, _) {
    const [b, R] = Me(l, _);
    return [
      (ue + (b - 0.5) / Y) * y(),
      (se + (R - 0.5) / Y) * L()
    ];
  }
  const Ae = gn(t, lo, ii);
  if (!Ae) throw new Error("Failed to create bloom downsample program");
  const It = {
    position: t.getAttribLocation(Ae, "a_position"),
    texCoord: t.getAttribLocation(Ae, "a_texCoord")
  }, Ye = {
    texture: t.getUniformLocation(Ae, "u_texture"),
    texelSize: t.getUniformLocation(Ae, "u_texelSize"),
    prefilter: t.getUniformLocation(Ae, "u_prefilter"),
    threshold: t.getUniformLocation(Ae, "u_threshold"),
    lumaWeight: t.getUniformLocation(Ae, "u_lumaWeight")
  }, Ke = gn(t, lo, li);
  if (!Ke) throw new Error("Failed to create bloom upsample program");
  const wn = {
    position: t.getAttribLocation(Ke, "a_position"),
    texCoord: t.getAttribLocation(Ke, "a_texCoord")
  }, _n = {
    texture: t.getUniformLocation(Ke, "u_texture"),
    texelSize: t.getUniformLocation(Ke, "u_texelSize"),
    radius: t.getUniformLocation(Ke, "u_radius")
  }, Fe = gn(t, lo, si);
  if (!Fe) throw new Error("Failed to create crossfade program");
  const rt = {
    position: t.getAttribLocation(Fe, "a_position"),
    texCoord: t.getAttribLocation(Fe, "a_texCoord")
  }, Ut = {
    texture: t.getUniformLocation(Fe, "u_texture"),
    held: t.getUniformLocation(Fe, "u_held"),
    weight: t.getUniformLocation(Fe, "u_weight")
  };
  t.useProgram(h), t.uniform1i(M.texture, 0), t.uniform1i(M.movementTexture, 1), t.uniform1i(M.paintTexture, 4), t.uniform1i(M.resolvedTexture, 5), t.useProgram(ee), t.uniform1i(Z.texture, 0), t.useProgram(U), t.uniform1i(Se.texture, 0), t.uniform1i(Se.bloomTex, 2), t.useProgram(Ae), t.uniform1i(Ye.texture, 0), t.useProgram(Ke), t.uniform1i(_n.texture, 0), t.useProgram(Fe), t.uniform1i(Ut.texture, 0), t.uniform1i(Ut.held, 3);
  const xn = t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER, xn), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
    -1,
    -1,
    1,
    -1,
    -1,
    1,
    1,
    1
  ]), t.STATIC_DRAW);
  const Qt = t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER, Qt), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
    0,
    0,
    1,
    0,
    0,
    1,
    1,
    1
  ]), t.STATIC_DRAW);
  const dt = [null, null], nt = [null, null];
  for (let l = 0; l < 2; l++) {
    const { texture: _, fbo: b } = _t(t, y(), L());
    dt[l] = _, nt[l] = b;
  }
  let xt = 0, qe = _t(t, y(), L()), ot = [], yt = 0, pt = null, Et = null;
  function Yn() {
    ht(), !(ga <= 0) && (ot = [_t(t, y(), L()), _t(t, y(), L())], yt = 0, pt = _t(t, y(), L()), Et = _t(t, y(), L()));
  }
  function ht() {
    const l = [...ot, pt, Et];
    for (const _ of l)
      _ && (t.deleteTexture(_.texture), t.deleteFramebuffer(_.fbo));
    ot = [], pt = null, Et = null;
  }
  const ho = 7;
  let De = [];
  function qn(l, _) {
    const b = t.createTexture();
    t.bindTexture(t.TEXTURE_2D, b), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, l, _, 0, t.RGBA, t.UNSIGNED_BYTE, null), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const R = t.createFramebuffer();
    return t.bindFramebuffer(t.FRAMEBUFFER, R), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, b, 0), { texture: b, fbo: R, w: l, h: _ };
  }
  function yn() {
    for (const R of De)
      t.deleteTexture(R.texture), t.deleteFramebuffer(R.fbo);
    De = [];
    let l = Math.max(1, y() >> 2), _ = Math.max(1, L() >> 2);
    const b = Math.min(ho, q);
    for (let R = 0; R < b && (De.push(qn(l, _)), !(l === 1 && _ === 1)); R++)
      l = Math.max(1, l >> 1), _ = Math.max(1, _ >> 1);
  }
  yn();
  const te = gi(t, y(), L()), zo = Math.max(0, Math.floor(e.historyLimit ?? pl())) || 0, be = hl({
    gl: t,
    getSimSize: () => F(),
    getPaintFbo: () => te.getPaintFbo(),
    getMovementFbo: () => te.getMovementFbo(),
    onOutOfMemory: () => Ge.emit()
  }, zo), Jt = typeof document < "u" && typeof document.addEventListener == "function" ? document : null, En = () => {
    Jt?.visibilityState === "hidden" && (be.release(), Ge.emit());
  };
  Jt?.addEventListener("visibilitychange", En);
  const St = () => !u && !Ft;
  function en() {
    _e.isRecording() && _e.stop(), zt();
    for (let l = 0; l < 2; l++) {
      t.deleteTexture(dt[l]), t.deleteFramebuffer(nt[l]);
      const { texture: _, fbo: b } = _t(t, y(), L());
      dt[l] = _, nt[l] = b;
    }
    t.deleteTexture(qe.texture), t.deleteFramebuffer(qe.fbo), qe = _t(t, y(), L()), yn(), te.resize(y(), L());
  }
  function zt() {
    n.width = y() * $(), n.height = L() * $(), Ht = !0, t.viewport(0, 0, y(), L());
  }
  function Ot(l) {
    l !== v && (v = l, en());
  }
  let mt = 0, tn = 0, nn = 0, Nt = 0, Sn = 0, Tn = 0, on = !1, we = !1, Tt = !1;
  const kt = () => on || we;
  let Ht = !0, rn = !0, Mn = !0, gt = !1, Mt = 0, an = -1;
  const Rt = Io, $n = fl(Rt), Ct = 2;
  let ln = 0;
  const Rn = () => {
    ln = 0;
  };
  let ye = "flow", At = "down", Cn = f.defaultWaterfallMode, An = null;
  function Kn(l) {
    return dr(ye) && Bt(ye) !== Bt(l.mode);
  }
  let Ft = !1, Xe = 0, sn = 0;
  const mo = Ta, Fn = 0.35;
  let at = 0, Be = 0, Ee = null, Ln = null, cn = !1;
  const vt = yi(() => eo());
  function Lt(l) {
    vt.setSource(l);
  }
  function Zn() {
    return xi(ye, te.getBrushShape(), vt.getSource());
  }
  function un() {
    return !Ee || !Ln || kt() ? null : cl(Ee, Ln, y(), L(), cn);
  }
  let Pn = 0;
  function Dn(l) {
    const _ = bo(), b = Pn;
    return Pn = _, {
      waterfallVariant: Cn,
      flowDir: l,
      cyclePhase: _,
      cyclePhaseFrom: b,
      liveSrc: vt.getSource() ?? void 0,
      pairedMovement: An ?? void 0
    };
  }
  function jn(l) {
    Lt({ ...l, ..._i(te.getBrushShape(), te.getFuzzyEdges(), te.getRectOval()) });
  }
  const Bn = () => f.cycleColorHueBaseSpeed === ur;
  function Qn() {
    const l = f.cycleColorHueBaseSpeed;
    return Bn() ? l : l * co;
  }
  function Jn() {
    const l = Qn(), _ = Math.max(1, Math.round(1 / (Jo * co)));
    if (l > 0)
      for (let b = _; b <= gl; b++) {
        const R = b * l;
        if (Math.abs(R - Math.round(R)) < 1e-3) return b;
      }
    return pr;
  }
  function Xt() {
    return Jn() * kl;
  }
  function ze(l, _) {
    return Math.max(1, Math.round(l * _ / Rt));
  }
  function ko() {
    const l = Jn(), _ = (b) => ze(l, b);
    return {
      blank: _(vl),
      block: _(Dr),
      edge: _(bl)
    };
  }
  const Gt = Gn(), eo = () => Gt.emit({ globalFreeze: on, liveArmed: vt.getSource() !== null }), to = Gn(), it = () => to.emit(), Ge = Gn(), In = Gn(), no = Gn();
  let oo = null;
  const _e = el(
    n,
    a,
    (l) => {
      l === "recording" ? Yn() : l === "idle" && ht(), Rn(), In.emit(l);
    },
    Xt,
    J,
    j
  );
  te.generateBrushSizeOptions();
  function go(l) {
    p = l, f = er(p), Ot(f.canvasScale), Ht = !0, rn = !0, Mn = !0, te.generateBrushSizeOptions();
  }
  function vo() {
    for (let l = 0; l < 2; l++)
      t.bindFramebuffer(t.FRAMEBUFFER, nt[l]), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT);
    t.bindFramebuffer(t.FRAMEBUFFER, null);
  }
  function lt(l) {
    mt = nn = Nt = l, tn = l / Rt;
  }
  function Oo() {
    te.clearAll(), Cn = f.defaultWaterfallMode, lt(0), Ft = !1, Ee = null, Lt(null);
  }
  function ro() {
    vo(), Oo(), be.clear(), Ge.emit(), it();
  }
  function fn() {
    const l = f.palette;
    t.uniform1f(M.targetFps, Rt), t.uniform2f(M.resolution, y(), L()), t.uniform1f(M.pixelRatio, ml), t.uniform3f(M.seedOffset, f.shaderOffset[0], f.shaderOffset[1], f.shaderOffset[2]), t.uniform1i(M.chunkType, Qa.indexOf(f.chunkType)), t.uniform1f(M.checkerScale, f.checkerScale), t.uniform1f(M.moveSpeed, f.moveSpeed * f.moveSpeedMult * co), t.uniform1f(M.resetEdgeThreshold, 1 - Math.pow(1 - f.resetEdgeThreshold, co)), t.uniform1f(M.staticResetThreshold, wl), t.uniform1f(M.ribbonDirtThreshold, xl), t.uniform1i(M.useColorCycle, l.useColorCycle ? 1 : 0), t.uniform1f(M.blankStaticThreshold, f.blankStaticThreshold), t.uniform1i(M.gradientBlockPattern, f.gradientBlockPattern), t.uniform1ui(M.noiseMultiplier, f.noiseMultiplier), t.uniform1f(M.blankStaticTimeMult, yl);
    const _ = ko();
    t.uniform1f(M.staticCyclesBlank, _.blank), t.uniform1f(M.staticCyclesBlock, _.block), t.uniform1f(M.staticCyclesEdge, _.edge);
    const b = Xt();
    t.uniform1f(M.brushLoopFrames, b), t.uniform1i(M.bgStyle, ja.indexOf(f.backgroundStyle)), t.uniform3f(M.staticColor1, l.colors[0][0], l.colors[0][1], l.colors[0][2]), t.uniform3f(M.staticColor2, l.colors[1][0], l.colors[1][1], l.colors[1][2]), t.uniform3f(M.staticColor3, l.colors[2][0], l.colors[2][1], l.colors[2][2]), t.uniform2f(M.extraFallStutterScale, f.extraFallStutterScale[0], f.extraFallStutterScale[1]), t.uniform2f(M.extraMoveStutterScale, f.extraMoveStutterScale[0], f.extraMoveStutterScale[1]), t.uniform1f(M.extraFallStutterThreshold, El), t.uniform1f(M.extraMoveStutterThreshold, Sl), t.uniform1f(M.fallWaterfallMult, Tl), t.uniform2f(M.dirtNoiseScale, f.dirtNoiseScale[0], f.dirtNoiseScale[1]), t.uniform2f(M.blankStaticScale, f.blankStaticScale[0], f.blankStaticScale[1]);
  }
  function dn() {
    const l = Jn(), _ = Nt % l / l, b = nn % l, R = b / l, H = Bn() ? 1 : Math.max(1, Math.round(_l / co)), K = Math.max(1, Math.round(l / H)), de = Math.floor(b * K / l) / K;
    return { loopFrames: l, rawPhase: _, hueRawPhase: R, steppedHuePhase: de };
  }
  function Pt(l, _) {
    const b = Qn(), R = Math.max(1, Math.round(b * l));
    return _ * R;
  }
  function Un(l) {
    return { stepped: Pt(l.loopFrames, l.steppedHuePhase), smooth: Pt(l.loopFrames, l.hueRawPhase) };
  }
  function bo() {
    const l = Un(dn()).smooth;
    return l - Math.floor(l);
  }
  function bt(l) {
    t.bindBuffer(t.ARRAY_BUFFER, xn), t.enableVertexAttribArray(l.position), t.vertexAttribPointer(l.position, 2, t.FLOAT, !1, 0, 0), t.bindBuffer(t.ARRAY_BUFFER, Qt), t.enableVertexAttribArray(l.texCoord), t.vertexAttribPointer(l.texCoord, 2, t.FLOAT, !1, 0, 0);
  }
  function wo() {
    const l = f.palette;
    t.uniform1i(Z.useColorCycle, l.useColorCycle ? 1 : 0), t.uniform3f(Z.staticColor1, l.colors[0][0], l.colors[0][1], l.colors[0][2]), t.uniform3f(Z.staticColor2, l.colors[1][0], l.colors[1][1], l.colors[1][2]), t.uniform3f(Z.staticColor3, l.colors[2][0], l.colors[2][1], l.colors[2][2]), t.uniform3f(Z.blankColorMult, No[0], No[1], No[2]), Mn = !1;
  }
  function ao(l, _, b) {
    t.bindFramebuffer(t.FRAMEBUFFER, _), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, y(), L()), t.useProgram(ee), Mn && wo(), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, l), t.uniform1f(Z.cycleHue, b.stepped), t.uniform1f(Z.cycleHueSmooth, b.smooth), bt(le), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  }
  function _o(l) {
    const _ = Math.min(Math.max(1, q), De.length);
    t.disable(t.BLEND), t.useProgram(Ae), bt(It);
    const b = f.globalBloomMult === 1 ? 0.2 : 0.4;
    t.uniform1f(Ye.threshold, z), t.uniform1f(Ye.lumaWeight, b);
    for (let R = 0; R < _; R++) {
      const H = De[R], K = R === 0 ? l : De[R - 1].texture, de = R === 0 ? y() : De[R - 1].w, ae = R === 0 ? L() : De[R - 1].h;
      t.bindFramebuffer(t.FRAMEBUFFER, H.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, H.w, H.h), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, K), t.uniform2f(Ye.texelSize, 1 / de, 1 / ae), t.uniform1f(Ye.prefilter, R === 0 ? 1 : 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    }
    t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE), t.useProgram(Ke), bt(wn), t.uniform1f(_n.radius, w);
    for (let R = _ - 1; R > 0; R--) {
      const H = De[R], K = De[R - 1];
      t.bindFramebuffer(t.FRAMEBUFFER, K.fbo), t.viewport(0, 0, K.w, K.h), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, H.texture), t.uniform2f(_n.texelSize, 1 / H.w, 1 / H.h), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    }
    t.disable(t.BLEND), t.viewport(0, 0, I(), G());
  }
  function xo(l) {
    t.bindFramebuffer(t.FRAMEBUFFER, null), t.invalidateFramebuffer(t.FRAMEBUFFER, d), t.viewport(0, 0, I(), G()), t.useProgram(U), rn && (t.uniform1f(Se.crtEnabled, x ? 0 : 1), t.uniform1f(Se.bloomEnabled, P ? 1 : 0), t.uniform1f(Se.bloomIntensity, Q * f.globalBloomMult), t.uniform1f(Se.bloomEdgeFade, X), rn = !1), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, l), P && De.length > 0 && (t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, De[0].texture)), t.uniform1f(Se.viewZoom, Y), t.uniform2f(Se.viewCenter, ue, se), bt(Ce), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  }
  function pn(l, _) {
    return l?.action !== "blend" || !Et || !pt ? qe.texture : (ao(ot[yt].texture, pt.fbo, _), t.bindFramebuffer(t.FRAMEBUFFER, Et.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, y(), L()), t.disable(t.BLEND), t.useProgram(Fe), t.uniform1f(Ut.weight, l.weight), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, qe.texture), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, pt.texture), bt(rt), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), Et.texture);
  }
  function zn(l, _, b = null) {
    ao(dt[l], qe.fbo, _);
    const R = pn(b, _);
    P && _o(R), xo(R);
  }
  function Vt() {
    zn(xt, Un(dn()));
  }
  function yo(l, _) {
    if (_e.isRecording() || u) return null;
    if (l.length === 0) return [];
    const b = Math.min(y(), L(), Math.max(1, Math.round(_) || 1)), R = t.getParameter(t.FRAMEBUFFER_BINDING), H = t.getParameter(t.VIEWPORT), K = t.getParameter(t.ACTIVE_TEXTURE), de = t.getParameter(t.CURRENT_PROGRAM), ae = Math.floor((y() - b) / 2), he = Math.floor((L() - b) / 2);
    t.activeTexture(t.TEXTURE0);
    const Ze = ar(t, 1, 1), Ve = ar(t, y(), L()), Oe = _t(t, ae + b, he + b), ct = l.length * b, Hn = _t(t, ct, b), r = new Uint8Array(ct * b * 4), s = [];
    try {
      t.useProgram(ee), wo(), t.useProgram(h), fn(), Ht = !1, t.uniform1f(M.staticLoopPhase, 0), t.uniform1f(M.steppedHuePhase, 0), t.uniform1f(M.globalFreeze, 0), t.uniform1f(M.noiseFreeze, 0), t.enable(t.SCISSOR_TEST);
      for (let k = 0; k < l.length; k++)
        t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, Ve), t.texSubImage2D(t.TEXTURE_2D, 0, ae, he, b, b, t.RGBA, t.UNSIGNED_BYTE, Ml(l[k], b)), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, Ze), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, Ze), t.bindFramebuffer(t.FRAMEBUFFER, Oe.fbo), t.viewport(0, 0, y(), L()), t.scissor(ae, he, b, b), t.useProgram(h), bt(V), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), t.bindFramebuffer(t.FRAMEBUFFER, Hn.fbo), t.viewport(k * b - ae, -he, ae + b, he + b), t.scissor(k * b, 0, b, b), t.useProgram(ee), t.bindTexture(t.TEXTURE_2D, Oe.texture), t.uniform1f(Z.cycleHue, 0), t.uniform1f(Z.cycleHueSmooth, 0), bt(le), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
      t.readPixels(0, 0, ct, b, t.RGBA, t.UNSIGNED_BYTE, r);
      const m = b * 4;
      for (let k = 0; k < l.length; k++) {
        const A = new Uint8ClampedArray(b * m);
        for (let S = 0; S < b; S++) {
          const N = (S * ct + k * b) * 4;
          A.set(r.subarray(N, N + m), (b - 1 - S) * m);
        }
        s.push({ mode: l[k], width: b, height: b, data: A });
      }
    } finally {
      t.disable(t.SCISSOR_TEST);
      for (const m of [Ze, Ve, Oe.texture, Hn.texture]) t.deleteTexture(m);
      t.deleteFramebuffer(Oe.fbo), t.deleteFramebuffer(Hn.fbo), t.bindFramebuffer(t.FRAMEBUFFER, R), t.viewport(H[0], H[1], H[2], H[3]), t.useProgram(de), t.activeTexture(K);
    }
    return s;
  }
  function hn() {
    const l = (xt + 1) % 2, _ = _e.getFrameStep();
    _?.action === "skip" && _.snapshot && ot.length && (t.bindFramebuffer(t.FRAMEBUFFER, nt[xt]), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, ot[0].texture), t.copyTexSubImage2D(t.TEXTURE_2D, 0, 0, 0, 0, 0, y(), L()), yt = 0), t.bindFramebuffer(t.FRAMEBUFFER, nt[l]), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, y(), L()), t.useProgram(h), Ht && (fn(), Ht = !1);
    const b = dn(), { rawPhase: R, steppedHuePhase: H } = b;
    t.uniform1f(M.staticLoopPhase, R), t.uniform1f(M.steppedHuePhase, H);
    const K = Xt(), de = mt % K;
    t.uniform1f(M.brushFrameCount, de), t.uniform1f(M.brushTime, de / Rt);
    const ae = ze(K, Dr);
    t.uniform1f(M.brushBlockTime, Math.floor(de * ae / K)), t.uniform1f(M.globalFreeze, kt() ? 1 : 0), t.uniform1f(M.noiseFreeze, Tt ? 1 : 0);
    const he = Un(b);
    if (t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, te.getMovementTexture()), t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, te.getPaintTexture()), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, qe.texture), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, dt[xt]), bt(V), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), _?.action === "blend" && ot.length) {
      const Ve = yt ^ 1;
      t.bindFramebuffer(t.FRAMEBUFFER, ot[Ve].fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, ot[yt].texture), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), yt = Ve;
    }
    zn(l, he, _), W && (W = !1, io()), xt = l, _e.tick();
    const Ze = _e.getCountdown();
    (Ze?.seconds !== oo?.seconds || Ze?.pulse !== oo?.pulse) && (oo = Ze, no.emit());
  }
  function io() {
    Ji(t, n, qe.texture, F(), J());
  }
  function st(l) {
    if (!$n.shouldRender(l)) {
      Mt = requestAnimationFrame(st);
      return;
    }
    if (_e.isBackpressured()) {
      Mt = requestAnimationFrame(st);
      return;
    }
    kt() || (mt++, tn = mt / Rt), we || nn++, !we && !Tt && Nt++, xe(l), we && !_e.isRecording() && ln >= Ct || (hn(), ln = we ? ln + 1 : 0), Sn++, an < 0 && (an = l);
    const b = l - an;
    b >= 1e3 && (Tn = Math.round(Sn * 1e3 / b), Sn = 0, an = l, o?.(Tn)), Mt = requestAnimationFrame(st);
  }
  function Eo() {
    return {
      gl: t,
      getSeed: () => p,
      getSimSize: F,
      getPaint: () => ({ texture: te.getPaintTexture(), fbo: te.getPaintFbo() }),
      getMovement: () => ({ texture: te.getMovementTexture(), fbo: te.getMovementFbo() }),
      getFeedback: () => ({ texture: dt[xt], fbo: nt[xt] }),
      getFrame: () => nn,
      setFrame: lt,
      setSeed: (l) => mn.setSeed(l),
      present: Vt,
      isRecording: () => _e.isRecording()
    };
  }
  const On = Nn(te), mn = {
    start() {
      gt || (gt = !0, $n.reset(), an = -1, Mt = requestAnimationFrame(st));
    },
    stop() {
      gt = !1, cancelAnimationFrame(Mt);
    },
    destroy() {
      mn.stop(), _e.destroy(), te.destroy(), be.destroy(), t.deleteProgram(h), t.deleteProgram(ee), t.deleteProgram(U), t.deleteProgram(Ae), t.deleteProgram(Ke), t.deleteProgram(Fe), ht();
      for (const l of De)
        t.deleteTexture(l.texture), t.deleteFramebuffer(l.fbo);
      De = [];
      for (let l = 0; l < 2; l++)
        t.deleteTexture(dt[l]), t.deleteFramebuffer(nt[l]);
      t.deleteTexture(qe.texture), t.deleteFramebuffer(qe.fbo), t.deleteBuffer(xn), t.deleteBuffer(Qt), n.removeEventListener("webglcontextlost", g), Jt?.removeEventListener("visibilitychange", En);
    },
    setSeed(l) {
      go(l), ro();
    },
    getSeed() {
      return p;
    },
    setCanvasBase(l, _ = {}) {
      const b = _.warpUpscale ?? !0;
      l.width === T && l.height === C && b === O || (T = l.width, C = l.height, O = b, en(), ro());
    },
    getCanvasBase() {
      return { width: T, height: C, warpUpscale: O };
    },
    onSeedChange(l) {
      return to.add(l);
    },
    // Single coherent writer of the three freeze flags. 0 playing, 1 partial
    // (movement), 2 +static (movement+static, hue cycles), 3 total (dead frame).
    setFreezeLevel(l) {
      Lt(null), on = l >= 1, Tt = l >= 2, we = l >= 3, eo();
    },
    getFreezeLevel() {
      return we ? 3 : Tt ? 2 : on ? 1 : 0;
    },
    // Thin wrappers. Both route through setFreezeLevel so noiseFreezeFlag never
    // gets left in an inconsistent state.
    setGlobalFreeze(l) {
      this.setFreezeLevel(l ? 1 : 0);
    },
    isGlobalFrozen() {
      return on;
    },
    setTotalFreeze(l) {
      this.setFreezeLevel(l ? 3 : 0);
    },
    isTotalFrozen() {
      return we;
    },
    onModeStateChange(l) {
      return Gt.add(l);
    },
    getDrawingManager() {
      return On;
    },
    handlePointerDown(l, _, b = performance.now()) {
      if (kt()) return;
      const [R, H] = tt(l, _);
      if (ye === "live" && !vt.getSource() && !Zn()) {
        jn(wi(R, H, te.getBrushSize(), y(), L()));
        return;
      }
      if (Ft = !0, Zn()) {
        Ee = { x: R, y: H }, Ln = { x: R, y: H };
        return;
      }
      Xe = R, sn = H, at = 0, Be = 0, ye !== "flow" && (ye === "live" && vt.stampDown(R, H, b), be.beforeWrite(), te.drawAt(R, H, ye, At, Dn()));
    },
    handlePointerMove(l, _, b = performance.now()) {
      if (!Ft || kt()) return;
      const [R, H] = tt(l, _);
      if (Ee) {
        Ln = { x: R, y: H };
        return;
      }
      if (ye === "live") {
        const de = vt.stampMove(R, H, b);
        if (Xe = R, sn = H, de.length === 0) return;
        be.beforeWrite();
        const ae = Dn();
        for (const he of de) te.drawAt(he.x, he.y, ye, At, ae);
        return;
      }
      let K;
      if (ye === "flow") {
        const de = R - Xe, ae = H - sn, he = Math.hypot(de, ae);
        if (he < mo) return;
        const Ve = at === 0 && Be === 0 ? 1 : Fn;
        at += (de / he - at) * Ve, Be += (ae / he - Be) * Ve;
        const Oe = Math.hypot(at, Be) || 1;
        K = [at / Oe, Be / Oe];
      }
      be.beforeWrite(), te.drawLine(Xe, sn, R, H, ye, At, Dn(K)), Xe = R, sn = H;
    },
    handlePointerUp() {
      const l = un();
      if (l && ye === "live")
        jn(bi(l, y(), L()));
      else if (l) {
        const _ = te.getRectOval() ? l.unclamped : l;
        be.beforeWrite(), te.fillRect(_.x0, _.y0, _.x1, _.y1, ye, At, Dn(l.flowDir));
      }
      Ee = null, Ft = !1, be.commit() && Ge.emit();
    },
    handlePointerCancel(l) {
      Ee = null, l?.revert && be.revert(), this.handlePointerUp();
    },
    isRectDragging() {
      return Ee !== null;
    },
    cancelRectDrag() {
      return Ee === null ? !1 : (this.handlePointerCancel(), !0);
    },
    setRectConstrain(l) {
      cn = l;
    },
    getRectConstrain() {
      return cn;
    },
    getLiveSource() {
      return vt.getSource();
    },
    setLiveSource: Lt,
    usesRectDrag: Zn,
    setBrushShape(l) {
      Ee && this.handlePointerCancel(), te.setBrushShape(l), Lt(null);
    },
    getBrushShape() {
      return te.getBrushShape();
    },
    setFuzzyEdges(l) {
      te.setFuzzyEdges(l);
    },
    getFuzzyEdges() {
      return te.getFuzzyEdges();
    },
    setRectOval(l) {
      te.setRectOval(l);
    },
    getRectOval() {
      return te.getRectOval();
    },
    // Live stamp: any mode pick (the live button too, to pick again), shape or
    // pause change drops the captured area, returning live to the area picker.
    setDrawMode(l) {
      ye = l, An = null, Lt(null);
    },
    getDrawMode() {
      return ye;
    },
    setDirection(l) {
      At = l;
    },
    getDirection() {
      return At;
    },
    setWaterfallVariant(l) {
      Cn = l;
    },
    getWaterfallVariant() {
      return Cn;
    },
    setPairedMovement(l) {
      An = l && Kn(l) ? { ...l } : null;
    },
    getPairedMovement() {
      return An;
    },
    getParams() {
      return f;
    },
    getTime() {
      return tn;
    },
    getTotalFrameCount() {
      return mt;
    },
    isRunning() {
      return gt;
    },
    setWarpFx(l) {
      _e.isRecording() || l === !x || (x = !l, rn = !0, zt(), u || Vt());
    },
    getWarpFx() {
      return !x;
    },
    setBloomEnabled(l) {
      P = l, rn = !0;
    },
    getBloomEnabled() {
      return P;
    },
    getSimSize() {
      return F();
    },
    toSimCoords(l, _, b = !1) {
      return sl(l, _, n, F(), b);
    },
    zoomView(l, _, b) {
      if (Ee !== null) return;
      const R = _ ?? y() / 2, H = b ?? L() / 2, [K, de] = Me(R, H), ae = Math.min(ce, Math.max(1, Y * l));
      ue += (K - 0.5) / Y - (K - 0.5) / ae, se += (de - 0.5) / Y - (de - 0.5) / ae, Y = ae, Pe();
    },
    panView(l, _, b, R) {
      if (Ee !== null || Y === 1) return;
      const [H, K] = Me(l, _), [de, ae] = Me(b, R);
      ue -= (de - H) / Y, se -= (ae - K) / Y, Pe();
    },
    resetView() {
      Ee === null && (Y = 1, ue = 0.5, se = 0.5, Pe());
    },
    getViewZoom() {
      return Y;
    },
    getViewCenter() {
      return { x: ue, y: se };
    },
    setViewCenter(l, _) {
      Ee !== null || Y === 1 || (ue = l, se = _, Pe());
    },
    onViewChange(l) {
      return Ne.add(l);
    },
    setFilenameLabel(l) {
      D = l;
    },
    renderNow() {
      _e.isRecording() || hn();
    },
    renderPaintSamples: yo,
    async exportState() {
      const l = await al(Eo()), _ = (b) => new Blob([b], { type: "image/png" });
      return { ...l, paint: _(l.paint), movement: _(l.movement), state: _(l.state) };
    },
    async loadState(l) {
      const _ = async (K) => K instanceof Uint8Array ? K : new Uint8Array(await K.arrayBuffer()), [b, R, H] = await Promise.all([_(l.paint), _(l.movement), _(l.state)]);
      await il(Eo(), { seed: l.seed, frame: l.frame, paint: b, movement: R, state: H });
    },
    async captureThumbnail(l = {}) {
      const { mime: _ = "image/jpeg", quality: b = 0.92, maxEdge: R } = l;
      if (_e.isRecording()) throw new Error("[sketch-engine] thumbnail: cannot capture while recording");
      const H = Y, K = ue, de = se;
      Y = 1, ue = 0.5, se = 0.5;
      let ae;
      try {
        Vt(), ae = _a(t, n, qe.texture, F());
      } finally {
        Y = H, ue = K, se = de, Vt();
      }
      if (!ae) throw new Error("[sketch-engine] thumbnail: no 2D context");
      let he = ae;
      const Ze = Math.max(ae.width, ae.height);
      if (R !== void 0 && Ze > R) {
        const Ve = R / Ze;
        he = document.createElement("canvas"), he.width = Math.max(1, Math.round(ae.width * Ve)), he.height = Math.max(1, Math.round(ae.height * Ve));
        const Oe = he.getContext("2d");
        if (!Oe) throw new Error("[sketch-engine] thumbnail: no 2D context");
        Oe.imageSmoothingQuality = "high", Oe.drawImage(ae, 0, 0, he.width, he.height);
      }
      return new Promise((Ve, Oe) => {
        he.toBlob((ct) => {
          ct ? Ve(ct) : Oe(new Error("[sketch-engine] thumbnail: encoding failed"));
        }, _, b);
      });
    },
    captureScreenshot() {
      if (!u) {
        if (_e.isRecording()) {
          W = !0;
          return;
        }
        Vt(), io();
      }
    },
    startRecording() {
      _e.start();
    },
    stopRecording() {
      _e.stop();
    },
    isRecording() {
      return _e.isRecording();
    },
    getRecordingStatus() {
      return _e.getStatus();
    },
    onRecordingStateChange(l) {
      return In.add(l);
    },
    getRecordingCountdown() {
      return _e.getCountdown();
    },
    onRecordingCountdownChange(l) {
      return no.add(l);
    },
    undo() {
      return !St() || !be.undo() ? !1 : (Ge.emit(), !0);
    },
    redo() {
      return !St() || !be.redo() ? !1 : (Ge.emit(), !0);
    },
    canUndo() {
      return St() && be.canUndo();
    },
    canRedo() {
      return St() && be.canRedo();
    },
    getHistoryLimit() {
      return be.limit();
    },
    onHistoryChange(l) {
      return Ge.add(l);
    },
    getCanvasDisplayRect() {
      const l = n.getBoundingClientRect();
      return { left: l.left, top: l.top, width: l.width, height: l.height };
    },
    getCanvas() {
      return n;
    }
  };
  return Nn(mn);
  function Nn(l) {
    const _ = { ...l };
    for (const [b, R] of Object.entries(l))
      typeof R == "function" && (_[b] = function(...H) {
        return Rn(), R.apply(this, H);
      });
    return _;
  }
}
const Rl = 150, Br = 36, Ir = 20, Cl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>';
function Ur(e) {
  const n = e.touches[0];
  if (!n) return null;
  const o = e.touches[1];
  return o ? { x: (n.clientX + o.clientX) / 2, y: (n.clientY + o.clientY) / 2 } : { x: n.clientX, y: n.clientY };
}
function Al(e, n, o = document.body) {
  const a = document.createElement("div");
  a.className = "sk-brush-ring", a.innerHTML = Cl, o.appendChild(a);
  const i = document.createElement("div");
  i.className = "sk-rect-preview", o.appendChild(i);
  let t = null, c = !1, d = null, u, g = !1, p, f = 0, v = !1, x = !1, T = !1, C = !1;
  function O(w, q, X, D) {
    if (!C) return { x: q, y: X };
    const W = n.getSimSize(), J = v ? D.width / W.height : D.width / W.width, ce = v ? D.height / W.width : D.height / W.height, oe = q - w.x, re = X - w.y, ve = Math.max(Math.abs(oe) / J, Math.abs(re) / ce);
    return { x: w.x + (oe < 0 ? -ve : ve) * J, y: w.y + (re < 0 ? -ve : ve) * ce };
  }
  function y(w, q, X) {
    d = { x: w, y: q };
    const D = X ?? e.getBoundingClientRect(), W = o.getBoundingClientRect();
    a.style.left = w - W.left + "px", a.style.top = q - W.top + "px";
    const J = g || x || T;
    a.classList.toggle("sk-view-moving", J);
    const ce = n.getBrushShape(), oe = n.usesRectDrag();
    a.classList.toggle("sk-crosshair", oe && !J);
    const re = oe && t !== null && n.isRectDragging();
    if (re && !J) {
      const Me = t, tt = O(Me, w, q, D);
      i.style.left = Math.min(Me.x, tt.x) - W.left + "px", i.style.top = Math.min(Me.y, tt.y) - W.top + "px", i.style.width = Math.abs(tt.x - Me.x) + "px", i.style.height = Math.abs(tt.y - Me.y) + "px", i.style.borderRadius = n.getRectOval() ? "50%" : "0", i.style.display = "block";
    } else
      i.style.display = "none";
    if (J) {
      a.style.width = Br + "px", a.style.height = Br + "px", a.style.borderRadius = "0", a.style.opacity = "1", c = !0;
      return;
    }
    if (oe) {
      a.style.width = Ir + "px", a.style.height = Ir + "px", a.style.borderRadius = "0", a.style.opacity = re ? "0" : "1", c = !0;
      return;
    }
    const ve = n.getDrawingManager().getBrushSize(), Le = n.getSimSize(), Y = n.getViewZoom(), ue = (v ? D.width / Le.height : D.width / Le.width) * Y, se = (v ? D.height / Le.width : D.height / Le.height) * Y, ge = n.getDrawMode() === "live" ? n.getLiveSource() : null, Ne = ge ? v ? ge.h : ge.w : ve * 2, Te = ge ? v ? ge.w : ge.h : ve * 2, Pe = Ne * ue, xe = Te * se;
    a.style.width = Pe + "px", a.style.height = xe + "px";
    const He = ge ? ge.shape === "ellipse" : ce === "circle";
    a.style.borderRadius = He ? "50%" : "0", a.style.opacity = "1", c = !0;
  }
  function L() {
    a.style.opacity = "0", i.style.display = "none", c = !1;
  }
  function F() {
    n.isRectDragging() || L();
  }
  function I() {
    if (c && d)
      y(d.x, d.y);
    else {
      const w = e.getBoundingClientRect();
      y(w.left + w.width / 2, w.top + w.height / 2, w), clearTimeout(u), u = setTimeout(L, 800);
    }
  }
  function G(w) {
    y(w.clientX, w.clientY);
  }
  function j(w) {
    y(w.clientX, w.clientY);
  }
  function $(w) {
    f = w.touches.length;
    const q = Ur(w);
    q && y(q.x, q.y);
  }
  function h(w) {
    f = w.touches.length;
    const q = Ur(w);
    q && y(q.x, q.y);
  }
  function V(w) {
    f = w.touches.length, f === 0 && (g = !1), L();
  }
  function M() {
    g = !1, c && d && y(d.x, d.y);
  }
  const ee = n.onViewChange(() => {
    const w = g && c;
    g = !0, w || I(), clearTimeout(p), f === 0 && (p = setTimeout(M, Rl));
  });
  function le(w) {
    w !== x && (x = w, c && d && y(d.x, d.y));
  }
  function Z(w) {
    w !== T && (T = w, c && d && y(d.x, d.y));
  }
  function U(w) {
    w !== C && (C = w, c && d && y(d.x, d.y));
  }
  function Ce(w) {
    le(w.ctrlKey), w.pointerType !== "touch" && y(w.clientX, w.clientY);
  }
  function Se(w) {
    w.isPrimary && (t = { x: w.clientX, y: w.clientY }), le(w.ctrlKey);
  }
  function P(w) {
    w.isPrimary && (t = null, i.style.display = "none", w.pointerType !== "touch" && c && y(w.clientX, w.clientY)), le(w.ctrlKey);
  }
  function z(w) {
    w.key === "Control" && le(w.type === "keydown");
  }
  function Q() {
    le(!1);
  }
  return e.addEventListener("mousemove", G), e.addEventListener("mouseenter", j), e.addEventListener("mouseleave", F), e.addEventListener("touchmove", $, { passive: !0 }), e.addEventListener("touchstart", h, { passive: !0 }), e.addEventListener("touchend", V), e.addEventListener("touchcancel", V), e.addEventListener("pointermove", Ce), e.addEventListener("pointerleave", F), e.addEventListener("pointerdown", Se), e.addEventListener("pointerup", P), e.addEventListener("pointercancel", P), window.addEventListener("keydown", z), window.addEventListener("keyup", z), window.addEventListener("blur", Q), {
    refresh: I,
    setRotated(w) {
      v = w, c && d && y(d.x, d.y);
    },
    setPanHint: le,
    setPanMode: Z,
    setRectConstrain: U,
    destroy() {
      clearTimeout(u), clearTimeout(p), ee(), e.removeEventListener("mousemove", G), e.removeEventListener("mouseenter", j), e.removeEventListener("mouseleave", F), e.removeEventListener("touchmove", $), e.removeEventListener("touchstart", h), e.removeEventListener("touchend", V), e.removeEventListener("touchcancel", V), e.removeEventListener("pointermove", Ce), e.removeEventListener("pointerleave", F), e.removeEventListener("pointerdown", Se), e.removeEventListener("pointerup", P), e.removeEventListener("pointercancel", P), window.removeEventListener("keydown", z), window.removeEventListener("keyup", z), window.removeEventListener("blur", Q), a.remove(), i.remove();
    }
  };
}
const Fl = 2e-3;
function Ll(e, n, o, a = !1) {
  if (n.ctrlKey || a) {
    const c = o(n.clientX, n.clientY);
    return e.zoomView(Math.exp(-n.deltaY * 0.01), c.x, c.y), "view";
  }
  if (n.deltaY === 0 || !ha(e.isGlobalFrozen(), e.getDrawMode(), e.getBrushShape(), e.getLiveSource())) return null;
  const i = n.deltaMode === 1 ? 16 : 1, t = e.getDrawingManager();
  return t.setBrushSize(t.getBrushSize() * Math.exp(-n.deltaY * i * Fl)), "size";
}
const Pl = 80, Dl = 250, Bl = 300, Il = 12;
function Ul(e, n, o = () => !1, a = { active: () => !1, onTap: () => {
} }, i = () => {
}) {
  const t = /* @__PURE__ */ new Map();
  let c = !1, d = null, u = 0, g = null, p = 0, f = null, v = null, x = null, T = null;
  function C() {
    T && (clearTimeout(T.timer), e.handlePointerDown(T.start.x, T.start.y, T.start.t), T.last && e.handlePointerMove(T.last.x, T.last.y, T.last.t), g = T.id, p = performance.now(), T = null);
  }
  function O() {
    T && clearTimeout(T.timer), T = null;
  }
  function y() {
    const h = t.values(), V = h.next().value, M = h.next().value;
    return { mid: { x: (V.x + M.x) / 2, y: (V.y + M.y) / 2 }, dist: Math.hypot(V.x - M.x, V.y - M.y) };
  }
  function L() {
    ({ mid: d, dist: u } = y());
  }
  function F(h) {
    x = { id: h.pointerId, prev: { x: h.clientX, y: h.clientY } };
  }
  function I() {
    if (!f || f.spoiled || performance.now() - f.firstDown > Bl) return null;
    const { peak: h } = f;
    return h === 2 || h === 3 ? h : null;
  }
  function G() {
    O(), v = null, x = null, g !== null && (performance.now() - p <= Dl ? e.handlePointerCancel({ revert: !0 }) : e.handlePointerCancel(), g = null), c = !0, L();
  }
  function j() {
    O(), g !== null && e.handlePointerCancel(), g = null, t.clear(), c = !1, d = null, u = 0, x = null, v = null, f = null;
  }
  function $(h, V) {
    if (t.delete(h.pointerId), f && V && (f.spoiled = !0), x && x.id === h.pointerId && (x = null), v === h.pointerId && (v = null, V || a.onTap()), T && T.id === h.pointerId && (V ? O() : C()), g === h.pointerId && (V ? e.handlePointerCancel() : e.handlePointerUp(), g = null), c)
      if (t.size === 0) {
        c = !1, d = null;
        const M = I();
        M && i(M);
      } else t.size >= 2 && L();
    t.size === 0 && (f = null);
  }
  return {
    down(h) {
      if (h.isPrimary && [...t.values()].some((ee) => ee.type === h.pointerType) && j(), t.set(h.pointerId, { x: h.clientX, y: h.clientY, type: h.pointerType }), h.pointerType === "touch" && (f ??= { landed: /* @__PURE__ */ new Map(), peak: 0, firstDown: performance.now(), spoiled: !1 }, f.landed.set(h.pointerId, { x: h.clientX, y: h.clientY }), f.peak = Math.max(f.peak, t.size)), c) {
        t.size >= 2 && L();
        return;
      }
      if (t.size >= 2) {
        h.pointerType === "touch" && G();
        return;
      }
      if (h.pointerType === "touch" ? o() : (h.ctrlKey || o()) && (h.button === 0 || h.button === 2)) {
        F(h);
        return;
      }
      if (a.active()) {
        v = h.pointerId;
        return;
      }
      const M = n(h.clientX, h.clientY);
      h.pointerType === "touch" ? T = { id: h.pointerId, start: { ...M, t: h.timeStamp }, last: null, timer: setTimeout(C, Pl) } : (g = h.pointerId, p = performance.now(), e.handlePointerDown(M.x, M.y, h.timeStamp));
    },
    move(h) {
      const V = t.get(h.pointerId);
      if (V && h.pointerType !== "touch" && h.buttons === 0) {
        $(h, !0);
        return;
      }
      V && t.set(h.pointerId, { ...V, x: h.clientX, y: h.clientY });
      const M = f?.landed.get(h.pointerId);
      if (f && M && Math.hypot(h.clientX - M.x, h.clientY - M.y) > Il && (f.spoiled = !0), x && x.id === h.pointerId) {
        const le = n(x.prev.x, x.prev.y), Z = n(h.clientX, h.clientY);
        e.panView(le.x, le.y, Z.x, Z.y), x.prev = { x: h.clientX, y: h.clientY };
        return;
      }
      if (c) {
        if (t.size < 2 || !d) return;
        const { mid: le, dist: Z } = y(), U = n(d.x, d.y), Ce = n(le.x, le.y);
        e.panView(U.x, U.y, Ce.x, Ce.y), u > 0 && Z > 0 && e.zoomView(Z / u, Ce.x, Ce.y), d = le, u = Z;
        return;
      }
      if (T && T.id === h.pointerId) {
        T.last = { ...n(h.clientX, h.clientY), t: h.timeStamp };
        return;
      }
      if (g !== h.pointerId && v !== h.pointerId) return;
      if (h.ctrlKey || o()) {
        g === h.pointerId && e.handlePointerCancel(), g = null, v = null, F(h);
        return;
      }
      if (v === h.pointerId) return;
      const ee = h.getCoalescedEvents?.() ?? [];
      for (const le of ee.length ? ee : [h]) {
        const Z = n(le.clientX, le.clientY);
        e.handlePointerMove(Z.x, Z.y, le.timeStamp);
      }
    },
    up(h) {
      $(h, h.type === "pointercancel");
    },
    reset: j,
    destroy() {
      O(), t.clear(), f = null, x = null, v = null;
    }
  };
}
const zl = '.sk-brush-ring{position:absolute;pointer-events:none;border:2px solid rgba(var(--tt-primary-rgb),.7);border-radius:50%;background:transparent;transform:translate(-50%,-50%);z-index:9999;opacity:0;transition:opacity .15s ease,border-radius 0s}.sk-brush-ring svg{display:none;width:100%;height:100%;color:rgba(var(--tt-primary-rgb),.9)}.sk-brush-ring.sk-view-moving{border-color:transparent}.sk-brush-ring.sk-view-moving svg{display:block}.sk-brush-ring.sk-crosshair{border-color:transparent}.sk-brush-ring.sk-crosshair:before,.sk-brush-ring.sk-crosshair:after{content:"";position:absolute;background:rgba(var(--tt-primary-rgb),.9)}.sk-brush-ring.sk-crosshair:before{left:50%;top:0;bottom:0;width:1px;transform:translate(-50%)}.sk-brush-ring.sk-crosshair:after{top:50%;left:0;right:0;height:1px;transform:translateY(-50%)}.sk-rect-preview{position:absolute;pointer-events:none;display:none;border:1px dashed rgba(var(--tt-primary-rgb),.9);background:rgba(var(--tt-primary-rgb),.08);z-index:9999}', Ol = '.p95-root{--p95-face: #c0c0c0;--p95-light: #dfdfdf;--p95-hilight: #ffffff;--p95-shadow: #808080;--p95-dark: #000000;--p95-text: #000000;--p95-text-disabled: #808080;--p95-title-bg: #000080;--p95-title-fg: #ffffff;--p95-select-bg: #000080;--p95-select-fg: #ffffff;--p95-workspace: #808080;--p95-desktop: #008080;--p95-full-bg: #000000;--p95-dither-ink: var(--p95-hilight);--p95-icon-ink: #000000;--p95-icon-shadow: #808080;--p95-icon-silver: #c0c0c0;--p95-icon-light: #ffffff;--p95-icon-blue: #000080;--p95-icon-cyan: #008080;--p95-icon-aqua: #00ffff;--p95-icon-yellow: #ffff00;--p95-icon-olive: #808000;--p95-icon-red: #ff0000;--p95-icon-maroon: #800000;--tt-primary-rgb: 255, 255, 255;--p95-font: "W95FA";--u: 1px;--p95-margin: calc(8 * var(--u));--p95-menu-pad: calc(3 * var(--u));--p95-menu-pad-b: calc(2 * var(--u));--p95-status-h: calc(26 * var(--u));--p95-chrome-w: calc(86 * var(--u));--p95-chrome-h: calc(136 * var(--u));--p95-art-min-h: calc(350 * var(--u));--p95-art-min-w: calc(372 * var(--u));--p95-aspect: calc(4 / 3);--p95-art-h: max(var(--p95-art-min-h), var(--p95-art-min-w) / var(--p95-aspect), min( 100cqh - 2 * var(--p95-margin) - var(--p95-chrome-h), (100cqw - 2 * var(--p95-margin) - var(--p95-chrome-w)) / var(--p95-aspect)));--p95-art-w: calc(var(--p95-art-h) * var(--p95-aspect));position:absolute;inset:0;overflow:hidden;container-type:size;background:var(--p95-full-bg);color:var(--p95-text);font-family:var(--p95-font),Tahoma,sans-serif;font-size:calc(11 * var(--u));line-height:1.2;-webkit-font-smoothing:none;user-select:none;-webkit-user-select:none;touch-action:none}.p95-root[data-p95-theme=gray]{--p95-face: #d8d8d8;--p95-light: #f2f2f2;--p95-shadow: #989898;--p95-text-disabled: #707070;--p95-title-bg: #2a2a2a;--p95-select-bg: #1a1a1a;--p95-workspace: #404040;--p95-desktop: #606060;--p95-icon-shadow: #505050;--p95-icon-silver: #a8a8a8;--p95-icon-blue: #1a1a1a;--p95-icon-cyan: #606060;--p95-icon-aqua: #d0d0d0;--p95-icon-yellow: #f2f2f2;--p95-icon-olive: #707070;--p95-icon-red: #404040;--p95-icon-maroon: #303030}.p95-root[data-p95-theme=bw]{--p95-face: #000000;--p95-light: #808080;--p95-hilight: #ffffff;--p95-shadow: #404040;--p95-dark: #ffffff;--p95-text: #ffffff;--p95-text-disabled: #606060;--p95-title-bg: #ffffff;--p95-title-fg: #000000;--p95-select-bg: #ffffff;--p95-select-fg: #000000;--p95-workspace: #000000;--p95-desktop: #808080;--p95-dither-ink: #606060;--p95-icon-ink: #ffffff;--p95-icon-shadow: #808080;--p95-icon-silver: #808080;--p95-icon-light: #000000;--p95-icon-blue: #ffffff;--p95-icon-cyan: #ffffff;--p95-icon-aqua: #808080;--p95-icon-yellow: #808080;--p95-icon-olive: #808080;--p95-icon-red: #ffffff;--p95-icon-maroon: #ffffff}:where(.p95-root) *,:where(.p95-root) *:before,:where(.p95-root) *:after{box-sizing:border-box}:where(.p95-root button){font:inherit;color:inherit;margin:0;padding:0;border:0;border-radius:0;background:none;cursor:default;-webkit-tap-highlight-color:transparent}.p95-root [hidden]{display:none}.p95-icon,.p95-glyph{display:block;width:calc(var(--w) * var(--u));height:calc(var(--h) * var(--u));flex:none;pointer-events:none}.p95-app-icon{--p95-icon-ink: #000000;--p95-icon-light: #ffffff;--p95-icon-red: #ff0000;--p95-icon-olive: #00ff00;--p95-icon-blue: #0000ff;--p95-icon-yellow: #ffff00;--p95-icon-aqua: #00ffff}.p95-raised{background:var(--p95-face);box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-dark),inset var(--u) var(--u) var(--p95-hilight),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-shadow),inset calc(2 * var(--u)) calc(2 * var(--u)) var(--p95-light)}.p95-sunken,.p95-raised[aria-pressed=true]{box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-hilight),inset var(--u) var(--u) var(--p95-shadow),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-light),inset calc(2 * var(--u)) calc(2 * var(--u)) color-mix(in srgb,var(--p95-dark) 35%,var(--p95-shadow))}.p95-dither,.p95-raised[aria-pressed=true]{background-color:var(--p95-face);background-image:conic-gradient(var(--p95-dither-ink) 25%,transparent 0 50%,var(--p95-dither-ink) 0 75%,transparent 0);background-size:calc(2 * var(--u)) calc(2 * var(--u))}.p95-screen{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:var(--p95-desktop);transition:background-color .28s}.p95-window{display:flex;flex-direction:column;width:calc(var(--p95-art-w) + var(--p95-chrome-w));padding:calc(4 * var(--u));background:var(--p95-face);box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-dark),inset var(--u) var(--u) var(--p95-light),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-shadow),inset calc(2 * var(--u)) calc(2 * var(--u)) var(--p95-hilight)}.p95-titlebar{display:flex;align-items:center;gap:calc(5 * var(--u));height:calc(22 * var(--u));padding:0 calc(2 * var(--u)) 0 calc(4 * var(--u));background:var(--p95-title-bg);color:var(--p95-title-fg);flex:none}.p95-title-text{flex:1;translate:0 var(--u);min-width:0;overflow:hidden;white-space:nowrap}.p95-title-btns{display:flex;align-items:center}.p95-title-btn{display:flex;align-items:center;justify-content:center;width:calc(18 * var(--u));height:calc(16 * var(--u));color:var(--p95-text)}.p95-title-btn.p95-gap{margin-left:calc(2 * var(--u))}.p95-title-btn:active:not([disabled]){padding:var(--u) 0 0 var(--u)}.p95-title-btn[disabled]{--p95-icon-ink: var(--p95-text-disabled)}.p95-menubar{position:relative;z-index:20;display:flex;align-items:stretch;height:calc(18 * var(--u) + var(--p95-menu-pad) + var(--p95-menu-pad-b));padding:var(--p95-menu-pad) 0 var(--p95-menu-pad-b);flex:none}.p95-menu{position:relative;display:flex}.p95-menu-item{display:flex;align-items:center;gap:calc(2 * var(--u));padding:0 calc(6 * var(--u));white-space:nowrap}.p95-menubar>.p95-menu-item>.p95-label:first-letter,.p95-menubar>.p95-menu>.p95-menu-item>.p95-label:first-letter{text-decoration:underline}.p95-menu-item.p95-primary{font-weight:700}.p95-menubar .p95-menu-item[data-shell=export-menu]{min-width:var(--p95-export-w, auto)}.p95-menubar .p95-menu-item[data-shell=export-menu][data-recording]{gap:var(--u);padding:0 calc(2 * var(--u))}.p95-rec-count{margin-left:auto}.p95-rec-count[data-pulse]{animation:p95-rec-pulse 1s steps(1) infinite}@keyframes p95-rec-pulse{50%{visibility:hidden}}.p95-menu-item:focus-visible,.p95-menu-item[aria-expanded=true]{background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg);outline:none}@media(hover:hover){.p95-menu-item:hover:not([aria-disabled=true]){background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg)}}.p95-menu-item[aria-disabled=true]{color:var(--p95-text-disabled);text-shadow:var(--u) var(--u) 0 var(--p95-hilight);--p95-icon-ink: var(--p95-text-disabled)}.p95-dropdown{position:absolute;top:calc(100% + var(--p95-menu-pad-b) - var(--u));left:0;display:flex;flex-direction:column;min-width:calc(150 * var(--u));padding:calc(3 * var(--u))}.p95-dropdown .p95-menu-item{height:calc(18 * var(--u));padding:0 calc(8 * var(--u)) 0 0}.p95-dropdown .p95-check{display:flex;align-items:center;justify-content:center;width:calc(18 * var(--u));visibility:hidden}.p95-dropdown [aria-checked=true] .p95-check{visibility:visible}.p95-dropdown .p95-label{flex:1;text-align:left}.p95-dropdown .p95-shortcut{padding-left:calc(16 * var(--u))}.p95-no-checks .p95-check{display:none}.p95-dropdown.p95-no-checks .p95-menu-item{padding-left:calc(8 * var(--u))}.p95-separator,.p95-body:before,.p95-body:after,.p95-statusbar:before{height:calc(2 * var(--u));margin:calc(3 * var(--u)) var(--u);border-style:solid;border-color:var(--p95-shadow) var(--p95-hilight) var(--p95-hilight) var(--p95-shadow);border-width:var(--u) 0}.p95-separator-v{width:calc(2 * var(--u));border-width:0 var(--u)}.p95-body{position:relative;display:flex;gap:calc(2 * var(--u));flex:none}.p95-body:before,.p95-body:after,.p95-statusbar:before{content:"";position:absolute;left:0;margin:0}.p95-body:before,.p95-body:after{width:calc(55 * var(--u))}.p95-body:before{top:0}.p95-body:after{bottom:0}.p95-toolbox{display:flex;flex-direction:column;align-items:center;gap:calc(6 * var(--u));width:calc(56 * var(--u));padding:calc(5 * var(--u)) calc(3 * var(--u)) calc(2 * var(--u));flex:none}.p95-tools{display:grid;grid-template-columns:repeat(2,calc(25 * var(--u)))}.p95-tools>.p95-tool{height:calc(25 * var(--u))}.p95-tools-divider{grid-column:1 / -1;margin:calc(3 * var(--u)) 0}.p95-tool{display:flex;align-items:center;justify-content:center}.p95-tool:active:not([aria-disabled=true])>*,.p95-tool[aria-pressed=true]>*{translate:var(--u) var(--u)}.p95-tool,.p95-scroll-btn,.p95-title-btn,.p95-btn{position:relative;--p95-dots: calc(2 * var(--u))}.p95-tool{--p95-dots: calc(3 * var(--u))}.p95-btn{--p95-dots: calc(4 * var(--u))}.p95-tool:after,.p95-scroll-btn:after,.p95-title-btn:after,.p95-btn:after{position:absolute;inset:var(--p95-dots);border:var(--u) dotted var(--p95-text);pointer-events:none}@media(hover:hover){.p95-tool:hover:not([aria-disabled=true]):after,.p95-scroll:not(.p95-inactive) .p95-scroll-btn:hover:after,.p95-corner .p95-scroll-btn:hover:after,.p95-title-btn:hover:not([disabled]):after,.p95-btn:hover:after{content:""}}.p95-swatch[aria-disabled=true]{opacity:.35}.p95-tool[aria-disabled=true]>*{--p95-icon-ink: var(--p95-text-disabled);--p95-icon-shadow: var(--p95-text-disabled);--p95-icon-blue: var(--p95-text-disabled);--p95-icon-cyan: var(--p95-text-disabled);--p95-icon-olive: var(--p95-text-disabled);--p95-icon-red: var(--p95-text-disabled);--p95-icon-maroon: var(--p95-text-disabled);--p95-icon-light: transparent;--p95-icon-silver: transparent;--p95-icon-aqua: transparent;--p95-icon-yellow: transparent;filter:drop-shadow(var(--u) var(--u) 0 var(--p95-hilight))}.p95-size{display:flex;flex-direction:column;align-items:center;justify-content:space-between;width:calc(42 * var(--u));height:calc(66 * var(--u));padding:calc(6 * var(--u)) 0;background:var(--p95-face);flex:none;cursor:ns-resize;touch-action:none}.p95-size[aria-disabled=true]{cursor:default}.p95-size[aria-disabled=true]>*{opacity:.35}.p95-size-preview{display:block;width:calc((2 + var(--p95-size-f, 0) * 18) * var(--u));height:calc((2 + var(--p95-size-f, 0) * 18) * var(--u));background:var(--p95-icon-ink)}.p95-size[data-shape=circle] .p95-size-preview{border-radius:50%}.p95-toolbox-head{display:flex;flex:none}.p95-toolbox-divider{width:calc(50 * var(--u));margin:calc(-3 * var(--u)) 0;flex:none}.p95-toolbox-head>.p95-tool{width:calc(25 * var(--u));height:calc(25 * var(--u));flex:none}.p95-frame{display:grid;grid-template-columns:var(--p95-art-w) calc(16 * var(--u));grid-template-rows:var(--p95-art-h) calc(16 * var(--u));padding:calc(2 * var(--u));flex:none}.p95-workspace{position:relative;width:var(--p95-art-w);height:var(--p95-art-h);overflow:hidden;background:var(--p95-workspace)}.p95-workspace>canvas{position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none}.p95-workspace.p95-zooming{overflow:visible;z-index:10}.p95-workspace.p95-zooming>canvas{transform-origin:0 0}.p95-corner{display:flex;background:var(--p95-face)}.p95-corner .p95-scroll-btn:active>*{translate:var(--u) var(--u)}.p95-scroll{display:flex}.p95-vscroll{flex-direction:column}.p95-scroll-btn{display:flex;align-items:center;justify-content:center;width:calc(16 * var(--u));height:calc(16 * var(--u));flex:none}.p95-scroll.p95-inactive .p95-scroll-btn{--p95-icon-ink: var(--p95-text-disabled)}.p95-track{position:relative;flex:1}.p95-thumb{--p95-thumb-len: max(calc(8 * var(--u)), calc(var(--p95-thumb-size, 1) * 100%));position:absolute}.p95-vscroll .p95-thumb{left:0;right:0;height:var(--p95-thumb-len);top:calc(var(--p95-thumb-pos, 0) * (100% - var(--p95-thumb-len)))}.p95-hscroll .p95-thumb{top:0;bottom:0;width:var(--p95-thumb-len);left:calc(var(--p95-thumb-pos, 0) * (100% - var(--p95-thumb-len)))}.p95-scroll.p95-inactive .p95-thumb{display:none}.p95-colorbox{display:flex;align-items:center;gap:var(--u);height:calc(37 * var(--u));padding:calc(5 * var(--u)) calc(2 * var(--u)) calc(2 * var(--u));flex:none}.p95-current{position:relative;width:calc(30 * var(--u));height:calc(30 * var(--u));margin:0 calc(14 * var(--u)) 0 calc(11 * var(--u));padding:calc(2 * var(--u));flex:none}.p95-current-fill{display:block;width:100%;height:100%;background:var(--p95-workspace)}.p95-current-tools{position:absolute;inset:calc(2 * var(--u));display:flex;align-items:center;justify-content:center;gap:var(--u)}.p95-current-slot{display:flex;translate:0 var(--u)}.p95-current-tools[data-count="2"] .p95-current-slot{position:absolute;width:calc(16 * var(--u));height:calc(16 * var(--u));align-items:center;justify-content:center}.p95-current-tools[data-count="2"] .p95-current-slot:first-child{top:0;left:calc(50% - 13 * var(--u))}.p95-current-tools[data-count="2"] .p95-current-slot:last-child{right:calc(50% - 13 * var(--u));bottom:0}.p95-swatch-sample,.p95-current-sample{display:block;width:100%;height:100%}.p95-swatch{position:relative;width:calc(30 * var(--u));height:calc(30 * var(--u));padding:calc(2 * var(--u))}.p95-swatch-fill{display:block;width:100%;height:100%;background:var(--p95-workspace)}.p95-swatch[aria-pressed=true]:after{content:"";position:absolute;inset:calc(2 * var(--u));outline:var(--u) dotted var(--p95-hilight);outline-offset:calc(-2 * var(--u));box-shadow:inset 0 0 0 var(--u) var(--p95-dark)}.p95-statusbar{position:relative;display:flex;gap:calc(2 * var(--u));height:var(--p95-status-h);padding-top:calc(4 * var(--u));flex:none}.p95-statusbar:before{top:0;width:100%}.p95-pane{display:flex;align-items:center;gap:calc(4 * var(--u));padding:calc(4 * var(--u)) calc(4 * var(--u)) 0;white-space:nowrap;overflow:hidden}.p95-pane-help{flex:1;min-width:0;margin-left:calc(3 * var(--u))}.p95-pane-glitch{flex:none;width:calc(216 * var(--u));white-space:pre}.p95-pane-coords{flex:none;width:calc(104 * var(--u))}.p95-pane-coords>.p95-glyph{margin-top:calc(-4 * var(--u))}.p95-grip{display:flex;align-self:flex-end;margin:0 var(--u) var(--u) 0;flex:none;touch-action:none}.p95-dialog-overlay{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center}.p95-dialog{display:flex;flex-direction:column;min-width:calc(280 * var(--u));max-width:calc(100% - 16 * var(--u));max-height:calc(100% - 16 * var(--u));padding:calc(3 * var(--u))}.p95-dialog-body{padding:calc(10 * var(--u)) calc(12 * var(--u));overflow:auto;touch-action:pan-y}.p95-dialog-body table{border-collapse:collapse}.p95-dialog-body td{padding:var(--u) calc(8 * var(--u)) var(--u) 0;vertical-align:top}.p95-help-heading th{padding:calc(8 * var(--u)) 0 calc(2 * var(--u));text-align:left;text-decoration:underline}.p95-help-heading:first-child th{padding-top:0}.p95-dialog-body td:first-child{font-weight:700;white-space:nowrap}.p95-dialog.p95-props{width:calc(328 * var(--u))}.p95-props table{width:100%;table-layout:fixed}.p95-props td{overflow-wrap:anywhere}.p95-props td:first-child{width:45%;white-space:normal}.p95-dialog-actions{display:flex;justify-content:flex-end;gap:calc(6 * var(--u));padding:0 calc(10 * var(--u)) calc(10 * var(--u))}.p95-dialog.p95-mint,.p95-dialog.p95-new-seed,.p95-dialog.p95-about{width:calc(300 * var(--u))}.p95-mint .p95-dialog-body{display:flex;flex-direction:column;align-items:center;gap:calc(8 * var(--u))}.p95-new-seed-text,.p95-about-text{margin:0}.p95-about .p95-dialog-body{display:flex;flex-direction:column;align-items:flex-start;gap:calc(8 * var(--u))}.p95-about-link{color:inherit;text-decoration:underline}.p95-mint-text,.p95-mint-url{margin:0;text-align:center;overflow-wrap:anywhere}.p95-mint-url{user-select:text;-webkit-user-select:text}.p95-mint-qr svg{display:block;width:calc(200 * var(--u));height:calc(200 * var(--u))}.p95-progress{box-sizing:border-box;width:100%;height:calc(20 * var(--u));padding:calc(3 * var(--u));background:var(--p95-face)}.p95-progress-fill{width:0;height:100%;background:repeating-linear-gradient(90deg,var(--p95-select-bg) 0 calc(8 * var(--u)),transparent calc(8 * var(--u)) calc(10 * var(--u)));animation:p95-progress 2.4s steps(24,end) infinite}@keyframes p95-progress{to{width:100%}}@media(prefers-reduced-motion:reduce){.p95-progress-fill{width:50%;animation:none}}.p95-btn{min-width:calc(75 * var(--u));height:calc(23 * var(--u));padding:0 calc(8 * var(--u))}.p95-btn:focus-visible{outline:none}.p95-btn:focus-visible:after{content:""}@media(hover:none){.p95-menu-item:active:not([aria-disabled=true]){background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg)}.p95-swatch:active:not([aria-disabled=true]),.p95-current:active{filter:brightness(.85)}}.p95-root[data-p95-layout=compact]{--p95-menu-pad: var(--u);--p95-menu-pad-b: var(--u);--p95-status-h: calc(22 * var(--u));--p95-chrome-h: calc(146 * var(--u));--p95-art-min-h: calc(167 * var(--u));--p95-art-min-w: calc((25 * (var(--p95-strip-tool-cols) + var(--p95-strip-paint-cols)) - 24) * var(--u))}.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu-item,.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu>.p95-menu-item{padding:0 calc(2 * var(--u))}.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu>.p95-menu-item[data-shell=export-menu][data-recording]{padding:0}.p95-root[data-p95-layout=compact] .p95-tools-divider{display:none}.p95-root[data-p95-layout=compact] .p95-colorbox{align-items:start;gap:0;height:calc(54 * var(--u));padding:calc(3 * var(--u)) calc(2 * var(--u)) var(--u)}.p95-strip-tools{display:grid;grid-template-columns:repeat(var(--p95-strip-tool-cols),calc(25 * var(--u)));grid-auto-rows:calc(25 * var(--u));flex:none}.p95-strip-divider{height:calc(50 * var(--u));margin:0 calc(3 * var(--u));flex:none}.p95-strip-paints{display:grid;grid-template-columns:auto repeat(var(--p95-strip-paint-cols),calc(25 * var(--u)));grid-template-rows:repeat(2,calc(25 * var(--u)));flex:none}.p95-strip-paints>.p95-current{grid-row:1 / span 2;grid-column:1;width:calc(38 * var(--u));height:auto;margin:0 calc(4 * var(--u)) 0 0}.p95-strip-paints .p95-current-sample{object-fit:cover}.p95-strip-paints>.p95-swatch{width:calc(25 * var(--u));height:calc(25 * var(--u))}.p95-root[data-p95-layout=compact] .p95-pane-glitch{display:none}.p95-root[data-p95-view=full]{--p95-art-w: min(100cqw, 100cqh * var(--p95-aspect));--p95-art-h: min(100cqh, 100cqw / var(--p95-aspect))}.p95-root[data-p95-view=full] .p95-screen{background:var(--p95-full-bg)}.p95-root[data-p95-view=full] .p95-window{width:auto;padding:0;box-shadow:none;background:transparent}.p95-root[data-p95-view=full] .p95-titlebar,.p95-root[data-p95-view=full] .p95-menubar,.p95-root[data-p95-view=full] .p95-toolbox,.p95-root[data-p95-view=full] .p95-body:before,.p95-root[data-p95-view=full] .p95-body:after,.p95-root[data-p95-view=full] .p95-colorbox,.p95-root[data-p95-view=full] .p95-statusbar,.p95-root[data-p95-view=full] .p95-scroll,.p95-root[data-p95-view=full] .p95-corner{display:none}.p95-root[data-p95-view=full] .p95-frame{display:block;padding:0;box-shadow:none}.p95-root[data-p95-view=full] .p95-workspace{background:var(--p95-full-bg)}.p95-root[data-p95-view=full] .sk-brush-ring,.p95-root[data-p95-view=full] .sk-rect-preview,.p95-root:has(.p95-dialog-overlay:not([hidden])) .sk-brush-ring,.p95-root:has(.p95-dialog-overlay:not([hidden])) .sk-rect-preview{visibility:hidden}.p95-root[data-p95-frame=host] .p95-window{position:absolute;inset:0;width:auto;padding:0;box-shadow:none}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-body{flex:1}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-frame{grid-template-columns:minmax(max(var(--p95-art-min-h) * var(--p95-aspect),var(--p95-art-min-w)),1fr) calc(16 * var(--u));grid-template-rows:minmax(max(var(--p95-art-min-h),var(--p95-art-min-w) / var(--p95-aspect)),1fr) calc(16 * var(--u));flex:1}.p95-root:is([data-p95-frame=host],[data-p95-shape=full])[data-p95-view=window] .p95-workspace{width:auto;height:auto;container-type:size}.p95-root:is([data-p95-frame=host],[data-p95-shape=full])[data-p95-view=window] .p95-workspace>canvas{width:min(100cqw,100cqh * var(--p95-aspect));height:min(100cqh,100cqw / var(--p95-aspect));margin:auto}.p95-root[data-p95-frame=host] .p95-grip{visibility:hidden}.p95-root[data-p95-frame=host][data-p95-view=full] .p95-window{display:grid;place-items:center}.p95-root[data-p95-shape=full][data-p95-view=window] .p95-window{position:absolute;inset:0;width:auto}.p95-root[data-p95-shape=full][data-p95-view=window] .p95-body{flex:1}.p95-root[data-p95-shape=full][data-p95-view=window] .p95-frame{grid-template-columns:minmax(var(--p95-art-min-w),1fr) calc(16 * var(--u));grid-template-rows:minmax(var(--p95-art-min-h),1fr) calc(16 * var(--u));flex:1}', zr = {
  shuffle: "shuffle",
  trickle: "trickle",
  flow: "flow",
  eraseMovement: "erase",
  freezeBrush: "freeze",
  drawSpace: "empty",
  drawBright: "bright",
  drawGem: "gem",
  drawStatic: "static",
  drawSolid1: "solid1",
  drawSolid2: "solid2",
  drawSolid3: "solid3",
  drawSolidCycle: "solidCycle",
  drawLive: "live"
};
function hr(e) {
  return Object.hasOwn(zr, e) ? zr[e] : void 0;
}
const jt = {
  circle: { name: "Round Brush", help: "Round brush, hard edges.", spec: { kind: "shape", shape: "circle", flag: !1 } },
  circleFuzzy: { name: "Fuzzy Round Brush", help: "Round brush, fuzzy edges.", spec: { kind: "shape", shape: "circle", flag: !0 } },
  square: { name: "Square Brush", help: "Square brush, hard edges.", spec: { kind: "shape", shape: "square", flag: !1 } },
  squareFuzzy: { name: "Fuzzy Square Brush", help: "Square brush, fuzzy edges.", spec: { kind: "shape", shape: "square", flag: !0 } },
  rect: { name: "Fill Box", help: "Drag a box, release to fill it.", spec: { kind: "shape", shape: "rect", flag: !1 } },
  oval: { name: "Fill Ellipse", help: "Drag a box, release to fill an ellipse.", spec: { kind: "shape", shape: "rect", flag: !0 } },
  live: { name: "Live Stamp", help: "Pick an area, then stamp copies of it. Pick again to change it.", spec: { kind: "mode", action: "drawLive" } },
  flow: { name: "Flow", help: "Pixels follow your drag.", spec: { kind: "mode", action: "flow" } },
  shuffle: { name: "Shuffle", help: "Pixels shuffle horizontally.", spec: { kind: "mode", action: "shuffle" } },
  trickle: { name: "Trickle", help: "Pixels trickle vertically.", spec: { kind: "mode", action: "trickle" } },
  erase: { name: "Erase Movement", help: "Stops movement where you paint.", spec: { kind: "mode", action: "eraseMovement" } },
  freeze: { name: "Freeze", help: "Freezes pixels where you paint.", spec: { kind: "mode", action: "freezeBrush" } },
  waterfallUp: { name: "Waterfall Up", help: "Pixels stream up at mixed speeds.", spec: { kind: "direction", direction: "up", waterfall: !0 } },
  straightUp: { name: "Straight Up", help: "Pixels move straight up.", spec: { kind: "direction", direction: "up", waterfall: !1 } },
  waterfallDown: { name: "Waterfall Down", help: "Pixels stream down at mixed speeds.", spec: { kind: "direction", direction: "down", waterfall: !0 } },
  straightDown: { name: "Straight Down", help: "Pixels move straight down.", spec: { kind: "direction", direction: "down", waterfall: !1 } },
  moveLeft: { name: "Waterfall Left", help: "Pixels stream left at mixed speeds.", spec: { kind: "direction", direction: "left", waterfall: !0 } },
  straightLeft: { name: "Straight Left", help: "Pixels move straight left.", spec: { kind: "direction", direction: "left", waterfall: !1 } },
  moveRight: { name: "Waterfall Right", help: "Pixels stream right at mixed speeds.", spec: { kind: "direction", direction: "right", waterfall: !0 } },
  straightRight: { name: "Straight Right", help: "Pixels move straight right.", spec: { kind: "direction", direction: "right", waterfall: !1 } },
  pause: { name: "Pause", help: "Pauses movement and static.", spec: { kind: "pause" } }
}, Lo = {
  empty: { name: "Background Space", help: "Dark background color.", action: "drawSpace" },
  bright: { name: "Bright Space", help: "Light background color.", action: "drawBright" },
  gem: { name: "Gem", help: 'The "gem" pattern.', action: "drawGem" },
  static: { name: "Static", help: "Static, the canvas starting state.", action: "drawStatic" },
  solid1: { name: "Solid 1", help: "Flat color 1.", action: "drawSolid1" },
  solid2: { name: "Solid 2", help: "Flat color 2.", action: "drawSolid2" },
  solid3: { name: "Solid 3", help: "Flat color 3.", action: "drawSolid3" },
  solidCycle: { name: "Color Cycle", help: "Moves through the full palette.", action: "drawSolidCycle" }
}, Uo = Object.keys(jt), ir = Object.fromEntries(
  Uo.map((e) => [e, { id: e, name: jt[e].name, help: jt[e].help }])
), Co = Object.keys(Lo), lr = Object.fromEntries(
  Co.map((e) => [e, { id: e, name: Lo[e].name, help: Lo[e].help }])
), qo = [
  "circle",
  "circleFuzzy",
  "square",
  "squareFuzzy",
  "rect",
  "oval",
  "live",
  "flow",
  "shuffle",
  "trickle",
  "waterfallUp",
  "straightUp",
  "waterfallDown",
  "straightDown",
  "moveLeft",
  "straightLeft",
  "moveRight",
  "straightRight",
  "freeze",
  "erase"
];
function mr(e) {
  return jt[e].spec;
}
function Nl(e) {
  return Lo[e].action;
}
function Ma(e) {
  return e === "up" || e === "down" ? "waterfall" : "move";
}
function Hl(e, n) {
  const o = Uo.find((a) => {
    const i = jt[a].spec;
    return i.kind === "direction" && i.direction === e && i.waterfall === n;
  });
  if (!o) throw new Error(`[sketch-engine] no directional tool for ${e}`);
  return o;
}
function Ra(e) {
  const n = jt[e].spec;
  if (n.kind === "direction")
    return { mode: Ma(n.direction), direction: n.direction, waterfallVariant: n.waterfall };
  if (n.kind !== "mode") return null;
  const o = hr(n.action);
  return o === "shuffle" || o === "trickle" ? { mode: o } : null;
}
function kr(e) {
  const n = e.getDrawMode();
  if (!dr(n)) return [];
  const o = n === "shuffle" || n === "trickle" ? { mode: n } : { mode: n, direction: e.getDirection(), waterfallVariant: e.getWaterfallVariant() }, a = e.getPairedMovement();
  return a ? [o, a] : [o];
}
function Xl(e, n) {
  return e.length === 2 && e.some((o) => da(o, n)) ? null : e.find((o) => Bt(o.mode) !== Bt(n.mode)) ?? null;
}
function gr(e, n) {
  const o = jt[n].spec;
  switch (o.kind) {
    case "pause":
      return e.getFreezeLevel() > 0;
    case "shape":
      return e.getBrushShape() !== o.shape ? !1 : o.flag === (o.shape === "rect" ? e.getRectOval() : e.getFuzzyEdges());
    case "mode":
    case "direction": {
      const a = Ra(n);
      return a ? kr(e).some((i) => da(i, a)) : o.kind === "mode" && e.getDrawMode() === hr(o.action);
    }
  }
}
const Gl = Uo.filter((e) => {
  const n = jt[e].spec.kind;
  return n === "mode" || n === "direction";
});
function Vl(e) {
  return Gl.filter((n) => gr(e, n));
}
function Or(e, n) {
  return e.getDrawMode() === n;
}
const Wl = {
  waterfallUp: ["waterfall", "up"],
  waterfallDown: ["waterfall", "down"],
  moveLeft: ["move", "left"],
  moveRight: ["move", "right"]
};
function Je(e, n, o = {}) {
  const a = hr(n);
  if (a) {
    e.setDrawMode(a);
    return;
  }
  const i = e.getDrawingManager();
  switch (n) {
    // Brush size
    case "increaseBrushSize":
      i.increaseBrushSize();
      break;
    case "decreaseBrushSize":
      i.decreaseBrushSize();
      break;
    // The edge flag comes from the picked tool (clean or fuzzy); the engine
    // follows it, falling back to the startup default.
    case "shapeCircle":
      e.setBrushShape("circle"), e.setFuzzyEdges(o.fuzzyEdges ?? tr);
      break;
    case "shapeSquare":
      e.setBrushShape("square"), e.setFuzzyEdges(o.fuzzyEdges ?? tr);
      break;
    // Rect fill or oval, from the picked tool.
    case "shapeRect":
      e.setBrushShape("rect"), e.setRectOval(o.rectOval ?? fa);
      break;
    // Movement modes
    case "waterfallUp":
    case "waterfallDown":
    case "moveLeft":
    case "moveRight": {
      const [t, c] = Wl[n];
      e.setDrawMode(t), e.setDirection(c), e.setWaterfallVariant(o.waterfallVariant ?? !0);
      break;
    }
    // Pause button and Space: toggle between playing (0) and level 2.
    case "toggleGlobalFreeze":
      e.setFreezeLevel(e.getFreezeLevel() === 0 ? 2 : 0);
      break;
    // Pause levels: 0 playing, 1 partial, 2 +static, 3 total. The UI reaches
    // only 0 and 2 (above); 1 and 3 stay for later features.
    case "freezeLevel0":
      e.setFreezeLevel(0);
      break;
    case "freezeLevel1":
      e.setFreezeLevel(1);
      break;
    case "freezeLevel2":
      e.setFreezeLevel(2);
      break;
    case "freezeLevel3":
      e.setFreezeLevel(3);
      break;
    // Global
    case "newSeed":
      e.setFreezeLevel(0), e.setSeed(ca());
      break;
    // Keyboard-only actions
    case "saveScreenshot":
      e.captureScreenshot();
      break;
    // EXPERIMENTAL view zoom — anchored at the canvas center.
    case "viewZoomIn":
      e.zoomView(2);
      break;
    case "viewZoomOut":
      e.zoomView(0.5);
      break;
    case "viewZoomReset":
      e.resetView();
      break;
    case "recordVideo":
      e.isRecording() ? e.stopRecording() : e.startRecording();
      break;
  }
}
const $o = {
  sizeUp: ["Larger Brush", "Larger brush."],
  sizeDown: ["Smaller Brush", "Smaller brush."],
  zoomIn: ["Zoom In", "Zooms in."],
  zoomOut: ["Zoom Out", "Zooms out."],
  zoomReset: ["Actual Size", "Zooms to 100%."],
  screenshot: ["Screenshot", "Saves a still image."],
  record: ["Record", "Starts or stops a video loop."],
  newSeed: ["New Seed", "Starts a new piece from a fresh seed."],
  newSeedPrompt: ["New Seed", "Asks, then starts a new piece from a fresh seed."],
  warp: ["Warp", "Warp on / off."],
  bloom: ["Glow", "Glow on / off."],
  escape: ["Show Controls", "Shows the controls, or closes a dialog."],
  help: ["Help", "Lists shortcuts and gestures."],
  properties: ["Properties", "Shows the piece's name and traits."],
  about: ["About", "About Sk3tch, with a link to its site."],
  undo: ["Undo", "Undoes the last stroke."],
  redo: ["Redo", "Redoes the last undone stroke."]
}, Zt = Object.fromEntries(
  Object.keys($o).map((e) => [e, { id: e, name: $o[e][0], help: $o[e][1] }])
), Yl = { circle: "shapeCircle", square: "shapeSquare", rect: "shapeRect" }, ql = { up: "waterfallUp", down: "waterfallDown", left: "moveLeft", right: "moveRight" }, $l = /* @__PURE__ */ new Set(["sizeUp", "sizeDown", "undo", "redo"]);
function Ca(e, n) {
  if (e.getFreezeLevel() === 0) return !1;
  switch (n.type) {
    case "tool":
      return n.id !== "pause";
    case "paint":
    case "direction":
      return !0;
    case "command":
      return $l.has(n.id);
  }
}
function Nr(e, n) {
  const o = mr(n), a = Ra(n), i = a && Xl(kr(e), a);
  switch (o.kind) {
    case "pause":
      return Je(e, "toggleGlobalFreeze"), {};
    case "shape":
      Je(e, Yl[o.shape], o.shape === "rect" ? { rectOval: o.flag } : { fuzzyEdges: o.flag });
      break;
    case "mode":
      Je(e, o.action);
      break;
    case "direction":
      Je(e, ql[o.direction], { waterfallVariant: o.waterfall });
      break;
  }
  return i && e.setPairedMovement(i), { panMode: !1 };
}
function Kl(e, n) {
  const o = Bt(Ma(n));
  for (const a of kr(e))
    if ("direction" in a && Bt(a.mode) === o) return a.waterfallVariant;
  return e.getWaterfallVariant();
}
function Aa(e, n) {
  return Hl(n, Kl(e, n));
}
function Zl(e, n, o) {
  switch (n) {
    case "sizeUp":
      return Je(e, "increaseBrushSize"), {};
    case "sizeDown":
      return Je(e, "decreaseBrushSize"), {};
    case "zoomIn":
      return Je(e, "viewZoomIn"), {};
    case "zoomOut":
      return Je(e, "viewZoomOut"), {};
    case "zoomReset":
      return Je(e, "viewZoomReset"), {};
    case "screenshot":
      return Je(e, "saveScreenshot"), {};
    case "record":
      return Je(e, "recordVideo"), {};
    case "newSeed":
      return Je(e, "newSeed"), {};
    case "newSeedPrompt":
      return { openDialog: "newSeed" };
    case "warp":
      return e.setWarpFx(!e.getWarpFx()), {};
    case "bloom":
      return e.setBloomEnabled(!e.getBloomEnabled()), {};
    case "escape":
      return o.openDialog ? { openDialog: null } : o.fullView ? { fullView: !1 } : {};
    case "help":
      return { openDialog: "help" };
    case "properties":
      return { openDialog: "properties" };
    case "about":
      return { openDialog: "about" };
    case "undo":
      return e.undo(), {};
    case "redo":
      return e.redo(), {};
  }
}
function jl(e, n, o) {
  if (Ca(e, n)) return {};
  switch (n.type) {
    case "tool":
      return Nr(e, n.id);
    case "paint":
      return Je(e, Nl(n.id)), { panMode: !1 };
    case "direction":
      return Nr(e, Aa(e, n.direction));
    case "command":
      return Zl(e, n.id, o);
  }
}
function Ql(e, n) {
  switch (n.type) {
    case "tool":
    case "paint":
      return n;
    case "direction":
      return { type: "tool", id: Aa(e, n.direction) };
    case "command":
      return null;
  }
}
function Ko(e, n) {
  if (Ca(e, n)) return !1;
  if (n.type !== "command") return !0;
  switch (n.id) {
    case "zoomOut":
    case "zoomReset":
      return e.getViewZoom() > 1;
    case "undo":
      return e.canUndo();
    case "redo":
      return e.canRedo();
    default:
      return !0;
  }
}
function Hr(e) {
  return ha(e.getFreezeLevel() > 0, e.getDrawMode(), e.getBrushShape(), e.getLiveSource());
}
const je = (e) => ({ type: "tool", id: e }), Wt = (e) => ({ type: "paint", id: e }), Yt = (e) => ({ type: "command", id: e }), vr = [
  // Brushes: the bottom row, in toolbox order.
  { key: "z", label: "Z", action: je("circle") },
  { key: "x", label: "X", action: je("circleFuzzy") },
  { key: "c", label: "C", action: je("square") },
  { key: "v", label: "V", action: je("squareFuzzy") },
  { key: "b", label: "B", action: je("rect") },
  { key: "n", label: "N", action: je("oval") },
  { key: "[", label: "[", action: Yt("sizeDown"), repeat: !0 },
  { key: "]", label: "]", action: Yt("sizeUp"), repeat: !0 },
  // Movement: the home row, in toolbox order. Arrows keep the current
  // waterfall / straight variant.
  { key: " ", label: "Space", action: je("pause"), preventDefault: !0 },
  { key: "a", label: "A", action: je("live") },
  { key: "s", label: "S", action: je("flow") },
  { key: "d", label: "D", action: je("shuffle") },
  { key: "f", label: "F", action: je("trickle") },
  { key: "arrowup", label: "Up", action: { type: "direction", direction: "up" }, preventDefault: !0 },
  { key: "arrowdown", label: "Down", action: { type: "direction", direction: "down" }, preventDefault: !0 },
  { key: "arrowleft", label: "Left", action: { type: "direction", direction: "left" }, preventDefault: !0 },
  { key: "arrowright", label: "Right", action: { type: "direction", direction: "right" }, preventDefault: !0 },
  { key: "g", label: "G", action: je("freeze") },
  { key: "h", label: "H", action: je("erase") },
  // Paints: in color-box order, the first four on the number row and the
  // last four on the top row.
  { key: "1", label: "1", action: Wt("empty") },
  { key: "2", label: "2", action: Wt("bright") },
  { key: "3", label: "3", action: Wt("gem") },
  { key: "4", label: "4", action: Wt("static") },
  { key: "q", label: "Q", action: Wt("solid1") },
  { key: "w", label: "W", action: Wt("solid2") },
  { key: "e", label: "E", action: Wt("solid3") },
  { key: "r", label: "R", action: Wt("solidCycle") },
  // System: mnemonics. Glow, warp, record and screenshot are menu-only.
  { key: "=", label: "+", action: Yt("zoomIn"), repeat: !0 },
  { key: "+", label: "+", action: Yt("zoomIn"), repeat: !0 },
  { key: "-", label: "-", action: Yt("zoomOut"), repeat: !0 },
  { key: "0", label: "0", action: Yt("zoomReset"), repeat: !0 },
  { key: "escape", label: "Esc", action: Yt("escape") },
  { key: "m", label: "M", action: Yt("newSeed"), adminOnly: !0 }
], Jl = ["\\", "k", "i"];
function es(e, n) {
  return e.type === n.type && "id" in e && e.id === n.id;
}
function ts(e, n) {
  if (e.metaKey || e.ctrlKey || e.altKey) return null;
  const o = e.key.toLowerCase(), a = vr.find((i) => i.key === o);
  return !a || n.dialogOpen && !(a.action.type === "command" && a.action.id === "escape") || e.repeat && !a.repeat || a.adminOnly && !n.isAdmin ? null : a;
}
function ns(e) {
  switch (e.type) {
    case "tool":
      return ir[e.id].name;
    case "paint":
      return lr[e.id].name;
    case "command":
      return Zt[e.id].name;
  }
}
function Fa(e) {
  return vr.find((n) => es(n.action, e))?.label ?? "";
}
function uo(e) {
  const n = Fa(e), o = ns(e);
  return n ? `${o} (${n})` : o;
}
function Po(e, n) {
  return `${n ? "Cmd" : "Ctrl"}+${e === "redo" ? "Shift+" : ""}Z`;
}
function Qe({ keys: e, text: n, label: o }) {
  const a = e.map((i) => {
    const t = vr.find((c) => c.key === i);
    if (!t) throw new Error(`[sketch-engine] help names unbound key ${JSON.stringify(i)}`);
    return t;
  });
  return {
    keys: e,
    label: o ?? [...new Set(a.map((i) => i.label))].join(", "),
    text: n,
    adminOnly: a.every((i) => i.adminOnly === !0)
  };
}
const Mo = (e, n) => ({ keys: [], label: e, text: n, adminOnly: !1 });
function Vn(e, n) {
  return { title: e, rows: n, adminOnly: n.every((o) => o.adminOnly) };
}
function os(e) {
  return [
    Vn("Brushes", [
      Qe({ keys: ["z", "x"], text: "Round, fuzzy round" }),
      Qe({ keys: ["c", "v"], text: "Square, fuzzy square" }),
      Qe({ keys: ["b", "n"], text: "Fill box, fill ellipse" }),
      Qe({ keys: ["[", "]"], text: "Smaller, larger (or scroll)" })
    ]),
    Vn("Movement", [
      Qe({ keys: [" "], text: "Pause / play" }),
      Qe({ keys: ["a", "s", "d", "f"], text: "Live stamp, flow, shuffle, trickle" }),
      Qe({ keys: ["arrowup", "arrowdown", "arrowleft", "arrowright"], label: "Arrows", text: "Up, down, left, right" }),
      Qe({ keys: ["g", "h"], text: "Freeze, erase movement" })
    ]),
    Vn("Paints", [
      Qe({ keys: ["1", "2", "3", "4"], text: "Dark background, light background, gem, static" }),
      Qe({ keys: ["q", "w", "e", "r"], text: "Solid 1-3, color cycle" })
    ]),
    Vn("Edit", [
      Mo(Po("undo", e), "Undo (two-finger tap)"),
      Mo(Po("redo", e), "Redo (three-finger tap)")
    ]),
    Vn("View", [
      Qe({ keys: ["=", "+", "-", "0"], text: "Zoom in, out, actual size" }),
      Mo("Ctrl+drag", "Pan (two-finger drag)"),
      Mo("Ctrl+scroll", "Zoom at pointer (pinch)"),
      Qe({ keys: ["escape"], text: "Exit fullscreen, close dialogs" })
    ]),
    Vn("Admin", [
      Qe({ keys: ["m"], text: "New seed" })
    ])
  ];
}
[...Uo];
function Xr(e, n) {
  return n === "live" && e.getLiveSource() !== null ? "liveArmed" : n === "pause" && e.getFreezeLevel() > 0 ? "paused" : n;
}
const rs = {
  k: "--p95-icon-ink",
  g: "--p95-icon-shadow",
  s: "--p95-icon-silver",
  w: "--p95-icon-light",
  b: "--p95-icon-blue",
  c: "--p95-icon-cyan",
  a: "--p95-icon-aqua",
  y: "--p95-icon-yellow",
  o: "--p95-icon-olive",
  r: "--p95-icon-red",
  m: "--p95-icon-maroon"
};
function La(e, n) {
  let o = [...e];
  for (let a = 0; a < n; a++)
    o = o.map((i, t) => o.map((c) => c[t]).reverse().join(""));
  return o;
}
const as = [
  "................",
  ".......kk.......",
  "......kkkk......",
  ".....kkkkkk.....",
  "....kkkkkkkk....",
  "...kkkkkkkkkk...",
  "..kkkkkkkkkkkk..",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "......kkkk......",
  "................"
], is = [
  ".......bb.......",
  "......bbbb......",
  ".....bbbbbb.....",
  "..bb...bb.......",
  ".bbbb..bb.......",
  "bbbbbb.bb...bb..",
  "..bb...bb..bbbb.",
  "..bb...bb.bbbbbb",
  "..bb...bb...bb..",
  "..bb...bb...bb..",
  "..bb...bb...bb..",
  "..bb...bb...bb..",
  "..bb...bb...bb..",
  "..bb........bb..",
  "..bb........bb..",
  "............bb.."
], Gr = [
  "................",
  "................",
  "...........k....",
  "...........kk...",
  "kk.kk.kk.kkkkk..",
  "kk.kk.kk.kkkkk..",
  "...........kk...",
  "...........k....",
  "....k...........",
  "...kk...........",
  "..kkkkk.kk.kk.kk",
  "..kkkkk.kk.kk.kk",
  "...kk...........",
  "....k...........",
  "................",
  "................"
], ls = { up: 0, right: 1, down: 2, left: 3 };
function qt(e) {
  const n = mr(e);
  if (n.kind !== "direction") throw new Error(`[sketch-engine] ${e} is not a direction`);
  return La(n.waterfall ? is : as, ls[n.direction]);
}
const ss = {
  circle: [
    "................",
    "................",
    "................",
    ".....kkkkkk.....",
    "....kkkkkkkk....",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "....kkkkkkkk....",
    ".....kkkkkk.....",
    "................",
    "................",
    "................"
  ],
  // Fuzzy edges: an airbrush-style stipple around a solid core.
  circleFuzzy: [
    "................",
    "................",
    "......k.k.k.....",
    ".....k.k.k.k....",
    "....k.kkk.k.k...",
    "...k.kkkkkkk.k..",
    "..k.kkkkkkk.k...",
    "...kkkkkkkkk.k..",
    "..k.kkkkkkkkk...",
    "...k.kkkkkkk.k..",
    "..k.kkkkkkk.k...",
    "...k.k.kkk.k....",
    "....k.k.k.k.....",
    ".....k.k.k......",
    "................",
    "................"
  ],
  square: [
    "................",
    "................",
    "................",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "...kkkkkkkkkk...",
    "................",
    "................",
    "................"
  ],
  squareFuzzy: [
    "................",
    "................",
    "...k.k.k.k.k.k..",
    "..k.k.k.k.k.k...",
    "...kkkkkkkkk.k..",
    "..k.kkkkkkkkk...",
    "...kkkkkkkkk.k..",
    "..k.kkkkkkkkk...",
    "...kkkkkkkkk.k..",
    "..k.kkkkkkkkk...",
    "...kkkkkkkkk.k..",
    "..k.kkkkkkkkk...",
    "...k.k.k.k.k.k..",
    "..k.k.k.k.k.k...",
    "................",
    "................"
  ],
  // Paint's filled-shape style: an outline round a gray fill.
  rect: [
    "................",
    "................",
    "................",
    ".kkkkkkkkkkkkkk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
    "................"
  ],
  oval: [
    "................",
    "................",
    "................",
    ".....kkkkkk.....",
    "...kkggggggkk...",
    "..kggggggggggk..",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    ".kggggggggggggk.",
    "..kggggggggggk..",
    "...kkggggggkk...",
    ".....kkkkkk.....",
    "................",
    "................",
    "................"
  ],
  // A wavy arrow: pixels go the way you drag.
  flow: [
    "................",
    "................",
    "................",
    "...........b....",
    "...........bb...",
    "..bb.......bbb..",
    ".bbbb......bbbb.",
    "bb..bb....bbbbbb",
    "b....bb..bbbbbbb",
    "......bbbb.bbbb.",
    ".......bb..bbb..",
    "...........bb...",
    "...........b....",
    "................",
    "................",
    "................"
  ],
  shuffle: Gr,
  trickle: La(Gr, 1),
  // An eraser rubbing out an arrow (movement).
  erase: [
    "................",
    "......k.........",
    "......kk........",
    "k.k.kkkkk.......",
    "......kk........",
    "......k.........",
    ".......kkkkkkkkk",
    "......kwwwwwwwkk",
    ".....kwwwwwwwkok",
    "....kkkkkkkkkook",
    "....kyyyyyyykook",
    "....kyyyyyyykok.",
    "....kyyyyyyykk..",
    "....kkkkkkkkk...",
    "................",
    "................"
  ],
  freeze: [
    "................",
    ".....b.b.b......",
    "......bbb.......",
    "...b...b...b....",
    "....b..b..b.....",
    ".b...b.b.b...b..",
    "..b...bbb...b...",
    ".bbbbbbabbbbbb..",
    "..b...bbb...b...",
    ".b...b.b.b...b..",
    "....b..b..b.....",
    "...b...b...b....",
    "......bbb.......",
    ".....b.b.b......",
    "................",
    "................"
  ],
  waterfallUp: qt("waterfallUp"),
  straightUp: qt("straightUp"),
  waterfallDown: qt("waterfallDown"),
  straightDown: qt("straightDown"),
  moveLeft: qt("moveLeft"),
  straightLeft: qt("straightLeft"),
  moveRight: qt("moveRight"),
  straightRight: qt("straightRight"),
  // The pause button: pause while playing, play while paused.
  pause: [
    "................",
    "................",
    "................",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "....kkk..kkk....",
    "................",
    "................",
    "................"
  ],
  paused: [
    "................",
    "................",
    "................",
    ".....k..........",
    ".....kk.........",
    ".....kkk........",
    ".....kkkk.......",
    ".....kkkkk......",
    ".....kkkkk......",
    ".....kkkk.......",
    ".....kkk........",
    ".....kk.........",
    ".....k..........",
    "................",
    "................",
    "................"
  ]
}, cs = {
  // Four arrows: drag the view any way.
  pan: [
    ".......kk.......",
    "......kkkk......",
    ".....kkkkkk.....",
    ".......kk.......",
    ".......kk.......",
    "..k....kk....k..",
    ".kk....kk....kk.",
    "kkkkkkkkkkkkkkkk",
    "kkkkkkkkkkkkkkkk",
    ".kk....kk....kk.",
    "..k....kk....k..",
    ".......kk.......",
    ".......kk.......",
    ".....kkkkkk.....",
    "......kkkk......",
    ".......kk......."
  ],
  // A magnifier, zoomed out.
  zoomFit: [
    "..kkk......",
    ".kwwwk.....",
    "kwwwwwk....",
    "kwkkkwk....",
    "kwwwwwk....",
    ".kwwwkk....",
    "..kkkkkk...",
    "......kkk..",
    ".......kkk.",
    "........kkk",
    ".........kk"
  ]
}, us = {
  // Title bar app icon (and the favicon): a paint palette, glitched with an
  // RGB split. Spots counterclockwise from the top right: blue, green, red,
  // yellow, cyan. Its colors are fixed in every theme (.p95-app-icon), where
  // `o` is pure green and `b` pure blue.
  app: [
    "................",
    "....aaaaaa......",
    "..aaakkkkkka....",
    ".aakkwwwwwwkk...",
    "aakwwwoowbbwwk..",
    "akwwwwoowbbwwwk.",
    "akwrrwwwwwwwwwkr",
    "akwrrwwwwwkkkkrr",
    "akwwwwwwwkrrrrr.",
    "akwwyywwwkraa...",
    ".kwwyywaawkkkk..",
    "..kwwwwaawwwwwk.",
    "...kkwwwwwwwkkrr",
    "....rkkkkkkkrrr.",
    "......rrrrrrr...",
    "................"
  ],
  minimize: ["........", "........", "........", "........", "........", ".kkkkkk.", ".kkkkkk."],
  maximize: ["kkkkkkkkk", "kkkkkkkkk", "k.......k", "k.......k", "k.......k", "k.......k", "k.......k", "kkkkkkkkk"],
  close: ["kk....kk", ".kk..kk.", "..kkkk..", "...kk...", "..kkkk..", ".kk..kk.", "kk....kk"],
  up: ["...k...", "..kkk..", ".kkkkk.", "kkkkkkk"],
  down: ["kkkkkkk", ".kkkkk.", "..kkk..", "...k..."],
  left: ["...k", "..kk", ".kkk", "kkkk", ".kkk", "..kk", "...k"],
  right: ["k...", "kk..", "kkk.", "kkkk", "kkk.", "kk..", "k..."],
  check: ["......k", ".....kk", "k...kkk", "kk.kkk.", "kkkkk..", ".kkk...", "..k...."],
  // Win95 Paint's status-bar extent icon: a dotted box, its width and height
  // arrowed between stops.
  coords: [
    "......k....k..k",
    "......k.....k.k",
    "......k.kkkkkkk",
    "......k.....k.k",
    "......k....k..k",
    "...............",
    "kkkkk.k.k.k.k.k",
    "...............",
    "..k...k.......k",
    "..k............",
    "..k...k.......k",
    "k.k.k..........",
    ".kkk..k.......k",
    "..k............",
    "kkkkk.k.k.k.k.k"
  ],
  // Win95's size grip: three embossed diagonal ridges.
  grip: [
    ".................w",
    "................wg",
    "...............wgg",
    "..............wgg.",
    ".............wgg.w",
    "............wgg.wg",
    "...........wgg.wgg",
    "..........wgg.wgg.",
    ".........wgg.wgg.w",
    "........wgg.wgg.wg",
    ".......wgg.wgg.wgg",
    "......wgg.wgg.wgg.",
    ".....wgg.wgg.wgg.w",
    "....wgg.wgg.wgg.wg",
    "...wgg.wgg.wgg.wgg",
    "..wgg.wgg.wgg.wgg.",
    ".wgg.wgg.wgg.wgg.w",
    "wgg.wgg.wgg.wgg.wg"
  ]
}, Vr = [
  "...kkkk...",
  "..kwrrrk..",
  "..krrrmk..",
  "...kmmk...",
  "...kook...",
  "...kook...",
  "kkkkkkkkkk",
  "kwwwwwwwsk",
  "kwssssssgk",
  "kkkkkkkkkk",
  ".mmmmmmmm."
], fs = ["circle", "circleFuzzy", "square", "squareFuzzy", "rect", "oval"], ds = {
  circle: [
    "...kkk...",
    ".kkkkkkk.",
    ".kkkkkkk.",
    "kkkkkkkkk",
    "kkkkkkkkk",
    "kkkkkkkkk",
    ".kkkkkkk.",
    ".kkkkkkk.",
    "...kkk..."
  ],
  circleFuzzy: [
    "..k.k.k..",
    ".k.k.k.k.",
    "k.kkkkk.k",
    ".kkkkkkk.",
    "k.kkkkk.k",
    ".kkkkkkk.",
    "k.kkkkk.k",
    ".k.k.k.k.",
    "..k.k.k.."
  ],
  square: [
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk",
    "kkkkkkkk"
  ],
  squareFuzzy: [
    ".k.k.k.k.",
    "k.k.k.k.k",
    ".kkkkkkk.",
    "k.kkkkk.k",
    ".kkkkkkk.",
    "k.kkkkk.k",
    ".kkkkkkk.",
    "k.k.k.k.k",
    ".k.k.k.k."
  ],
  rect: [
    "kkkkkkkkk",
    "kgggggggk",
    "kgggggggk",
    "kgggggggk",
    "kgggggggk",
    "kgggggggk",
    "kkkkkkkkk"
  ],
  oval: [
    "..kkkkk..",
    ".kgggggk.",
    "kgggggggk",
    "kgggggggk",
    "kgggggggk",
    ".kgggggk.",
    "..kkkkk.."
  ]
};
function ps(e, n) {
  const o = Array.from({ length: 16 }, () => Array(16).fill(".")), a = ds[e], i = { rows: Vr, x: 16 - Vr[0].length, y: 0 }, t = { rows: a, x: 0, y: 16 - a.length }, [c, d] = n ? [t, i] : [i, t], u = (g, p) => g.rows.forEach((f, v) => [...f].forEach((x, T) => {
    x !== "." && p(g.x + T, g.y + v, x);
  }));
  return u(c, (g, p, f) => {
    o[p][g] = f;
  }), u(d, (g, p) => {
    for (let f = -1; f <= 1; f++) for (let v = -1; v <= 1; v++)
      o[p + f]?.[g + v] !== void 0 && (o[p + f][g + v] = ".");
  }), u(d, (g, p, f) => {
    o[p][g] = f;
  }), o.map((g) => g.join(""));
}
function hs(e) {
  return fs.find((n) => gr(e, n)) ?? "circle";
}
const ms = 0.012, ks = 10;
function gs(e, n, o) {
  return fr(e, n * Math.exp(o * ms));
}
function Wr(e) {
  return e < ks;
}
function vs(e, n, o) {
  return e < n + o / 2 ? 1 : -1;
}
const bs = 0.1, ws = 0.9, _s = (e) => Math.min(1, Math.max(0, e)), br = (e) => 0.5 / e;
function Pa(e, n, o) {
  return Math.min(Math.max(e, Math.min(n, o)), Math.max(n, 1 - o));
}
function xs(e, n, o) {
  if (n <= 1) return { pos: 0, size: 1 };
  const a = br(n), i = (o - a) / (1 - 2 * a);
  return { pos: _s(e === "x" ? i : 1 - i), size: Math.min(1, 1 / n) };
}
function ys(e, n, o, a, i) {
  if (i <= 0) return o;
  const t = br(n), c = a / i * (1 - 2 * t);
  return Pa(e === "x" ? o + c : o - c, o, t);
}
function Es(e, n, o, a, i) {
  const t = a * (i ? ws : bs) / n;
  return Pa(e === "x" ? o + t : o - t, o, br(n));
}
function Ss(e) {
  return e.slice(0, 8).toLowerCase().replace(/[^a-z0-9]/g, "") || "x";
}
function Yr(e) {
  return `${Ss(e)} · Sk3tch`;
}
const Ts = [
  { mode: "fullScaled", label: "Full Screen (Scaled)" },
  { mode: "fullNative", label: "Full Screen (Native)" },
  { mode: "4:3", label: "4:3" },
  { mode: "3:4", label: "3:4" },
  { mode: "16:9", label: "16:9" },
  { mode: "9:16", label: "9:16" }
], qr = { width: 1440, height: 1080 };
function $r(e) {
  return e === "fullScaled" || e === "fullNative";
}
function Zo(e) {
  return e !== "fullNative";
}
const Ms = 1440 * 1080, Rs = [720, 768, 900, 1080, 1200, 1440], Kr = 3840 * 2160, Cs = 21 / 9, Do = 1e-6;
function As(e, n) {
  const o = Rs;
  if (n) {
    for (let a = o.length - 1; a >= 0; a--) if (o[a] <= e + Do) return o[a];
    return o[0];
  }
  for (const a of o) if (a >= e - Do) return a;
  return o[o.length - 1];
}
function Fs(e, n) {
  switch (e) {
    case "4:3":
      return { ...qr };
    case "3:4":
      return { width: 1080, height: 1440 };
    case "16:9":
      return n.coarse ? { width: 1600, height: 900 } : { width: 1920, height: 1080 };
    case "9:16":
      return n.coarse ? { width: 900, height: 1600 } : { width: 1080, height: 1920 };
  }
  const { artW: o, artH: a } = n;
  if (!(o > 0 && a > 0)) return { ...qr };
  const i = o >= a, t = i ? o : a, c = i ? a : o, d = Math.min(t / c, Cs), u = (v, x) => i ? { width: v, height: x } : { width: x, height: v };
  if (e === "fullScaled") {
    const v = As(Math.sqrt(Ms / d), n.coarse);
    return u(fo(v * d + Do), v);
  }
  const g = n.dpr > 0 ? n.dpr : 1;
  let p = Math.round(c * g), f = Math.min(Math.round(t * g), Math.floor(p * d + Do));
  if (f * p > Kr) {
    const v = Math.sqrt(Kr / (f * p));
    f = Math.floor(f * v), p = Math.floor(p * v);
  }
  return u(fo(f), fo(p));
}
function Ls() {
  const e = [];
  return {
    listen(n, o, a, i) {
      const t = a;
      n.addEventListener(o, t, i), e.push(() => n.removeEventListener(o, t, i));
    },
    add(n) {
      e.push(n);
    },
    run() {
      for (const n of e.splice(0).reverse()) n();
    }
  };
}
function Ps(e, n) {
  let o = e, a = null;
  function i() {
    a === null && (a = requestAnimationFrame(() => {
      a = null, n();
    }));
  }
  return {
    get: () => o,
    set(t) {
      o = { ...o, ...t }, i();
    },
    schedule: i,
    cancel() {
      a !== null && cancelAnimationFrame(a), a = null;
    }
  };
}
const Ds = 8, Da = 86, Ba = 136, Bs = 146, Zr = 8, Is = 22, sr = 350, cr = 372, Us = 251, zs = 167;
function Os(e, n) {
  if (n) return { w: cr, h: sr };
  const { width: o, height: a } = e && e.width > 0 && e.height > 0 ? e : { width: 4, height: 3 }, i = Math.max(sr, cr * a / o);
  return { w: i * o / a, h: i };
}
function Ia(e, n) {
  const o = e === "host";
  return {
    w: Da - (o ? Zr : 0),
    h: (n ? Bs : Ba) - (o ? Zr + Is : 0)
  };
}
function Ua({ width: e, height: n, frame: o, aspect: a, full: i }) {
  if (!(e > 0) || !(n > 0)) return { compact: !1 };
  const t = Os(a, i);
  if (o === "host") {
    const d = Ia("host", !1);
    return { compact: e < t.w + d.w || n < t.h + d.h };
  }
  const c = i ? 0 : 2 * Ds;
  return { compact: e < t.w + Da + c || n < t.h + Ba + c };
}
function Ns(e, n, o = "window") {
  if (!(e > 0) || !(n > 0)) return { width: 0, height: 0 };
  const { compact: a } = Ua({ width: e, height: n, frame: o, full: !0 }), i = a ? Us : cr, t = a ? zs : sr, c = Ia(o, a);
  return { width: Math.max(i, e - c.w), height: Math.max(t, n - c.h) };
}
function Bo(e, n) {
  const o = Math.max(...e.map((t) => t.length)), a = e.length;
  let i = "";
  return e.forEach((t, c) => {
    let d = 0;
    for (; d < t.length; ) {
      const u = t[d];
      let g = d + 1;
      for (; g < t.length && t[g] === u; ) g++;
      const p = rs[u];
      p && (i += `<rect x="${d}" y="${c}" width="${g - d}" height="1" style="fill:var(${p})"/>`), d = g;
    }
  }), `<svg class="${n}" style="--w:${o};--h:${a}" viewBox="0 0 ${o} ${a}" shape-rendering="crispEdges" aria-hidden="true">${i}</svg>`;
}
const za = (e) => e === "live" || e === "liveArmed";
function Hs(e, n) {
  return za(e) ? `${e}:${n}` : e;
}
function Xs(e, n) {
  return za(e) ? Bo(ps(n, e === "liveArmed"), "p95-icon") : Bo(ss[e], "p95-icon");
}
function Gs(e) {
  return Bo(cs[e], "p95-icon");
}
const jr = "p95-paint-styles", Vs = [
  { theme: "gray", label: "Standard" },
  { theme: "win95", label: "Classic" },
  { theme: "bw", label: "1-Bit" }
], Ws = "For Help, click Help Topics on the Help Menu.", Qr = "Hides the controls. Esc brings them back.", Jr = "Only available on Chrome", Ys = "Drag to pan, scroll to zoom. Hold Ctrl to do both with any tool.", ea = "Closes Collect.", ta = "Minting limit reached", qs = "You won't be able to get this QR code back. Close it?", $s = "Are you sure? This will clear everything and start a new Sk3tch.", Ks = "Are you sure? This will clear the canvas.", Zs = 280, js = 0.1;
function Qs(e = document) {
  if (e.getElementById(jr)) return;
  const n = e.createElement("style");
  n.id = jr, n.textContent = [zl, Ol].join(`
`), e.head.appendChild(n);
}
function Js(e) {
  const n = e;
  return n ? n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.tagName === "SELECT" || n.isContentEditable === !0 : !1;
}
function E(e, n = "", o = {}) {
  const a = document.createElement(e);
  n && (a.className = n);
  for (const [i, t] of Object.entries(o)) a.setAttribute(i, t);
  return a;
}
function pe(e, ...n) {
  for (const o of n) e.appendChild(o);
}
function na(e, n) {
  const o = E("tr"), a = E("td");
  a.textContent = e;
  const i = E("td");
  return i.textContent = n, pe(o, a, i), o;
}
function ut(e) {
  return Bo(us[e], "p95-glyph");
}
function ec(e, n = 38) {
  if (e.length <= n) return e;
  const o = Math.floor((n - 3) / 2);
  return `${e.slice(0, o)}...${e.slice(e.length - o)}`;
}
const jo = "http://www.w3.org/2000/svg";
function tc(e) {
  const n = document.createElementNS(jo, "svg");
  n.setAttribute("viewBox", `0 0 ${e.size} ${e.size}`), n.setAttribute("shape-rendering", "crispEdges"), n.setAttribute("role", "img"), n.setAttribute("aria-label", "QR code");
  const o = document.createElementNS(jo, "rect");
  o.setAttribute("width", String(e.size)), o.setAttribute("height", String(e.size)), o.setAttribute("fill", "#fff");
  const a = document.createElementNS(jo, "path");
  return a.setAttribute("d", e.d), a.setAttribute("fill", "#000"), n.append(o, a), n;
}
function ie(e, n, o) {
  e.getAttribute(n) !== o && (o === null ? e.removeAttribute(n) : e.setAttribute(n, o));
}
function $t(e, n) {
  e.textContent !== n && (e.textContent = n);
}
function ke(e, n) {
  e.hidden !== n && (e.hidden = n);
}
function nc(e) {
  for (let n = e; n; n = n.parentElement) if (n.hidden) return !0;
  return !1;
}
function oc(e, n, o) {
  e.classList.contains(n) !== o && e.classList.toggle(n, o);
}
function oa(e) {
  const n = document.createElement("canvas"), o = typeof n.getContext == "function" ? n.getContext("2d") : null;
  return o ? (n.className = e, { canvas: n, ctx: o }) : null;
}
function ra({ canvas: e, ctx: n }, o) {
  e.width !== o.width && (e.width = o.width), e.height !== o.height && (e.height = o.height), n.putImageData(o, 0, 0);
}
const aa = /* @__PURE__ */ new WeakMap();
function Kt(e, n, o) {
  let a = aa.get(e);
  a || aa.set(e, a = /* @__PURE__ */ new Map()), a.get(n) !== o && (a.set(n, o), e.style.setProperty(n, o));
}
function ic(e, n, o = {}) {
  Qs();
  const a = e.getDrawingManager(), i = e.getCanvas(), t = o.mode === "kiosk", c = o.frame === "host", d = window.self !== window.top || window.origin === "null", u = Ls();
  let g = !1;
  const p = Ps({
    panMode: !1,
    openDialog: null,
    // Host frame: the host shows the window, so it boots in window view.
    fullView: !c,
    theme: o.theme ?? "gray",
    isAdmin: o.isAdmin ?? !1,
    openMenu: null,
    recordingSupported: !0,
    ctrlHeld: !1
  }, Hn), f = E("div", "p95-root", c ? { "data-p95-frame": "host" } : {}), v = E("div", "p95-screen"), x = E("div", "p95-window");
  c ? f.appendChild(x) : (f.appendChild(v), v.appendChild(x));
  const T = E("div", "p95-titlebar"), C = E("span", "p95-app-icon");
  C.innerHTML = ut("app");
  const O = E("div", "p95-title-text"), y = E("div", "p95-title-btns"), L = E("button", "p95-title-btn p95-raised", { disabled: "", tabindex: "-1", "aria-hidden": "true" });
  L.innerHTML = ut("minimize");
  const F = E("button", "p95-title-btn p95-raised", { "data-shell": "maximize", "data-help": Qr });
  F.title = "Full View", F.innerHTML = ut("maximize");
  const I = E("button", "p95-title-btn p95-raised p95-gap", { disabled: "", tabindex: "-1", "aria-hidden": "true" });
  I.innerHTML = ut("close"), pe(y, L, F, I), pe(T, C, O, y), c || x.appendChild(T);
  const G = E("div", "p95-menubar", { role: "menubar" });
  x.appendChild(G);
  function j(r, s, m = "p95-menu-item") {
    const k = E("button", m, s), A = E("span", "p95-label");
    return A.textContent = r, k.appendChild(A), { btn: k, label: A };
  }
  const $ = /* @__PURE__ */ new Map();
  function h(r, s = "p95-menu-item") {
    const m = j(Zt[r].name, { "data-cmd": r }, s);
    return m.btn.title = uo({ type: "command", id: r }), $.set(r, m), m.btn;
  }
  function V(r, s, m = !1) {
    const k = E("div", "p95-menu"), A = j(s, { "data-shell": `${r}-menu`, "aria-haspopup": "true", "aria-expanded": "false" }), S = E("div", m ? "p95-dropdown p95-raised" : "p95-dropdown p95-raised p95-no-checks", { role: "menu" });
    return S.hidden = !0, pe(k, A.btn, S), { wrapper: k, btn: A.btn, label: A.label, panel: S };
  }
  const M = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform ?? ""), ee = Po("undo", M), le = Po("redo", M), Z = j("Collect", { "data-shell": "mint" }, "p95-menu-item p95-primary").btn, U = {
    export: V("export", "Export"),
    // With the shapes, Edit keeps the check column: the current one is checked.
    edit: V("edit", "Edit", o.shape !== void 0),
    view: V("view", "View", !0)
  }, Ce = E("span", "p95-rec-count");
  pe(U.export.btn, Ce);
  let Se = "";
  pe(G, Z, U.export.wrapper, U.edit.wrapper, h("properties")), pe(G, U.view.wrapper, h("help")), o.about && G.appendChild(h("about"));
  function P(r, s, m, k) {
    const A = E("button", "p95-menu-item", { role: "menuitem", ...k }), S = E("span", "p95-check");
    S.innerHTML = ut("check");
    const N = E("span", "p95-label");
    N.textContent = s;
    const fe = E("span", "p95-shortcut");
    return fe.textContent = m, pe(A, S, N, fe), r.appendChild(A), { btn: A, label: N };
  }
  function z(r, s, m = Fa({ type: "command", id: s })) {
    const k = P(r, Zt[s].name, m, { "data-cmd": s, "data-help": Zt[s].help });
    $.set(s, k);
  }
  z(U.export.panel, "record"), z(U.export.panel, "screenshot"), z(U.edit.panel, "undo", ee), z(U.edit.panel, "redo", le);
  const Q = o.shape === void 0 ? [] : (U.edit.panel.appendChild(E("div", "p95-separator")), Ts.map(({ mode: r, label: s }) => ({
    mode: r,
    btn: P(U.edit.panel, s, "", {
      "data-shell": `shape-${r}`,
      "data-help": $r(r) ? `Sizes the canvas to fill the window${r === "fullNative" ? " at screen pixels" : ""}. Clears the canvas.` : `Makes the canvas ${s}. Clears the canvas.`
    }).btn
  })));
  o.newSeed && (U.edit.panel.appendChild(E("div", "p95-separator")), z(U.edit.panel, "newSeedPrompt"));
  const w = U.view.panel, q = () => {
    w.appendChild(E("div", "p95-separator"));
  };
  z(w, "zoomIn"), z(w, "zoomOut"), z(w, "zoomReset"), q(), z(w, "bloom"), z(w, "warp"), q();
  const X = Vs.map(({ theme: r, label: s }) => ({
    theme: r,
    btn: P(w, s, "", { "data-shell": `theme-${r}`, "data-help": `${s} theme.` }).btn
  }));
  q();
  const D = P(w, "Full View", "", { "data-shell": "full-view", "data-help": Qr }).btn, W = E("div", "p95-body"), J = E("div", "p95-toolbox"), ce = E("div", "p95-tools"), oe = /* @__PURE__ */ new Map();
  function re(r, s) {
    const m = E("button", s, { "data-tool": r, "aria-label": ir[r].name, "data-help": ir[r].help });
    return m.title = uo({ type: "tool", id: r }), oe.set(r, m), m;
  }
  const ve = (r) => mr(r).kind === "shape";
  qo.forEach((r, s) => {
    s > 0 && ve(qo[s - 1]) && !ve(r) && ce.appendChild(E("div", "p95-separator p95-tools-divider")), ce.appendChild(re(r, "p95-tool p95-raised"));
  });
  const Le = Array.from(ce.children), Y = E("div", "p95-size p95-sunken", {
    role: "slider",
    "aria-label": "Brush Size",
    "data-help": "Brush size. Tap top or bottom to step, or drag."
  });
  Y.title = "Brush Size ([ ])";
  const ue = E("span");
  ue.innerHTML = ut("up");
  const se = E("span", "p95-size-preview"), ge = E("span");
  ge.innerHTML = ut("down"), pe(Y, ue, se, ge);
  const Ne = E("div", "p95-toolbox-head"), Te = E("button", "p95-tool p95-raised", { "data-shell": "pan", "aria-label": "Pan", "data-help": Ys });
  Te.title = "Pan (hold Ctrl)", pe(Ne, re("pause", "p95-tool p95-raised p95-pause"), Te), pe(J, Ne, E("div", "p95-separator p95-toolbox-divider"), ce, Y);
  const Pe = E("div", "p95-frame p95-sunken"), xe = E("div", "p95-workspace");
  function He(r, s, m, k) {
    const A = (Ie) => {
      const $e = E("button", "p95-scroll-btn p95-raised", {
        tabindex: "-1",
        "data-shell": `scroll-${Ie}`,
        "data-help": `Scrolls the view ${Ie}.`
      });
      return $e.innerHTML = ut(Ie), $e;
    }, S = r === "y" ? "v" : "h", N = E("div", `p95-scroll p95-${S}scroll p95-inactive`, { "data-scroll": S }), fe = E("div", "p95-track p95-dither", { "data-help": k }), ne = E("div", "p95-thumb p95-raised");
    fe.appendChild(ne);
    const We = { axis: r, bar: N, back: A(s), track: fe, thumb: ne, forward: A(m) };
    return pe(N, We.back, fe, We.forward), We;
  }
  const Me = [
    He("y", "up", "down", "Click to page up or down, or drag the box."),
    He("x", "left", "right", "Click to page left or right, or drag the box.")
  ], tt = E("div", "p95-corner"), Ae = E("button", "p95-scroll-btn p95-raised", {
    tabindex: "-1",
    "data-shell": "zoom-fit",
    "aria-label": "Zoom to Fit",
    "data-help": Zt.zoomReset.help
  });
  Ae.title = uo({ type: "command", id: "zoomReset" }), tt.appendChild(Ae), pe(Pe, xe, ...Me.map((r) => r.bar), tt), pe(W, J, Pe), x.appendChild(W);
  const It = E("div", "p95-colorbox"), Ye = E("div", "p95-current p95-sunken", { "data-help": "The current paint or tool." }), Ke = E("span", "p95-current-fill"), wn = E("span", "p95-current-tools p95-dither"), _n = [E("span", "p95-current-slot"), E("span", "p95-current-slot")];
  pe(wn, ..._n), pe(Ye, Ke, wn), It.appendChild(Ye);
  const Fe = /* @__PURE__ */ new Map();
  for (const r of Co) {
    const s = E("button", "p95-swatch p95-sunken", { "data-paint": r, "aria-label": lr[r].name, "data-help": lr[r].help });
    s.title = uo({ type: "paint", id: r });
    const m = E("span", "p95-swatch-fill");
    s.appendChild(m), It.appendChild(s), Fe.set(r, { btn: s, fill: m });
  }
  let rt;
  x.appendChild(It);
  const Ut = E("div", "p95-strip-tools"), xn = E("div", "p95-separator p95-separator-v p95-strip-divider"), Qt = E("div", "p95-strip-paints"), dt = qo.filter((r) => !ve(r)).map((r) => oe.get(r)), nt = [...Fe.values()].map((r) => r.btn);
  Kt(f, "--p95-strip-tool-cols", String(Math.ceil(dt.length / 2))), Kt(f, "--p95-strip-paint-cols", String(Math.ceil(nt.length / 2)));
  function xt(r) {
    if (r !== (Ut.parentNode === It))
      if (r)
        pe(Ut, ...dt), pe(Qt, Ye, ...nt), pe(It, Ut, xn, Qt);
      else {
        pe(ce, ...Le), pe(It, Ye, ...nt);
        for (const s of [Ut, xn, Qt]) s.remove();
      }
  }
  const qe = E("div", "p95-statusbar"), ot = E("div", "p95-pane p95-pane-help p95-sunken"), yt = E("div", "p95-pane p95-pane-glitch p95-sunken"), pt = E("div", "p95-pane p95-pane-coords p95-sunken"), Et = E("span");
  pt.innerHTML = ut("coords"), pt.appendChild(Et);
  const Yn = E("div", "p95-grip");
  Yn.innerHTML = ut("grip"), pe(qe, ot, yt, pt, Yn), x.appendChild(qe);
  function ht(r, s = {}) {
    const m = `Closes ${r}.`, k = E("div", "p95-dialog-overlay");
    k.hidden = !0;
    const A = E("div", `p95-dialog p95-raised ${s.className ?? ""}`.trim(), { role: "dialog", "aria-label": r }), S = E("div", "p95-titlebar"), N = E("div", "p95-title-text");
    N.textContent = r;
    const fe = E("div", "p95-title-btns"), ne = E("button", "p95-title-btn p95-raised", { "data-shell": "dialog-close", "aria-label": "Close", "data-help": m });
    ne.innerHTML = ut("close"), fe.appendChild(ne), pe(S, N, fe);
    const We = E("div", "p95-dialog-body"), Ie = E("div", "p95-dialog-actions");
    let $e = null;
    return s.ok !== !1 && ($e = E("button", "p95-btn p95-raised", { "data-shell": "dialog-close", "data-help": m }), $e.textContent = "OK", Ie.appendChild($e)), pe(A, S, We, Ie), k.appendChild(A), f.appendChild(k), { overlay: k, body: We, actions: Ie, okBtn: $e, closeBtn: ne, onOpen: s.onOpen };
  }
  const ho = ht("Help"), De = E("table"), qn = E("tbody"), yn = [];
  for (const r of os(M)) {
    const s = E("tr", "p95-help-heading"), m = E("th", "", { colspan: "2" });
    m.textContent = r.title, s.appendChild(m), qn.appendChild(s), r.adminOnly && yn.push(s);
    for (const k of r.rows) {
      const A = na(k.label, k.text);
      qn.appendChild(A), k.adminOnly && yn.push(A);
    }
  }
  De.appendChild(qn), ho.body.appendChild(De);
  const te = ht("Properties", { className: "p95-props", onOpen: zo });
  function zo() {
    const r = [
      ["Name", Yr(e.getSeed())],
      ...Za(e.getParams()).map((S) => [S.trait_type, S.value])
    ], { width: s, height: m } = e.getSimSize();
    for (const S of r) S[0] === "Resolution" && (S[1] = `${s}x${m}`);
    const k = E("tbody");
    for (const [S, N] of r) k.appendChild(na(S, N));
    const A = E("table");
    A.appendChild(k), te.body.replaceChildren(A);
  }
  const be = ht("Collect", { className: "p95-mint", ok: !1 }), Jt = E("p", "p95-mint-text"), En = E("div", "p95-progress p95-sunken");
  En.appendChild(E("div", "p95-progress-fill"));
  const St = E("div", "p95-mint-qr"), en = E("p", "p95-mint-url");
  pe(be.body, Jt, En, St, en);
  function zt(r, s, m, k) {
    const A = E("button", "p95-btn p95-raised", { "data-shell": m, "data-help": k });
    return A.textContent = s, r.actions.appendChild(A), A;
  }
  const Ot = (r, s, m) => zt(be, r, s, m), mt = Ot("Mint", "mint-confirm", "Mints the piece and shows its QR code."), tn = Ot("Retry", "mint-confirm", "Tries the mint again."), nn = Ot("Cancel", "mint-close", ea), Nt = Ot("Close", "mint-close", ea), Sn = Ot("Close", "mint-leave", "Closes the QR code for good."), Tn = Ot("Back", "mint-back", "Goes back to the QR code."), on = [mt, tn, nn, Nt, Sn, Tn];
  let we = { phase: "confirm" }, Tt = !1;
  const kt = ht("New Seed", { className: "p95-new-seed", ok: !1 }), Ht = E("p", "p95-new-seed-text");
  Ht.textContent = $s, kt.body.appendChild(Ht);
  const rn = zt(kt, "OK", "new-seed-confirm", Zt.newSeed.help), Mn = zt(kt, "Cancel", "dialog-close", "Closes New Seed."), gt = ht("Resolution", { className: "p95-new-seed", ok: !1 }), Mt = E("p", "p95-new-seed-text");
  Mt.textContent = Ks, gt.body.appendChild(Mt);
  const an = zt(gt, "OK", "shape-confirm", "Clears the canvas and changes its shape."), Rt = zt(gt, "Cancel", "dialog-close", "Closes Resolution."), $n = ht("About", { className: "p95-about" });
  if (o.about) {
    const r = E("p", "p95-about-text");
    r.textContent = o.about.text;
    const s = E("p", "p95-about-text");
    s.textContent = "View the full standalone app ";
    const m = E("a", "p95-about-link", { href: o.about.url, target: "_blank", rel: "noopener noreferrer" });
    m.textContent = "here";
    const k = E("span");
    k.textContent = ".", pe(s, m, k), pe($n.body, r, s);
  }
  const Ct = {
    help: ho,
    properties: te,
    mint: be,
    newSeed: kt,
    shape: gt,
    about: $n
  }, ln = [
    ...Object.values(Ct).flatMap((r) => r.okBtn ? [r.closeBtn, r.okBtn] : [r.closeBtn]),
    ...on,
    rn,
    Mn,
    an,
    Rt
  ];
  be.closable = () => we.phase !== "minting";
  function Rn() {
    const { openDialog: r } = p.get();
    return r !== null && Ct[r].closable?.() === !1;
  }
  function ye() {
    if (Rn()) return;
    const r = we;
    if (p.get().openDialog === "mint" && (r.phase === "done" || r.phase === "leaving")) {
      we = { ...r, phase: r.phase === "done" ? "leaving" : "done" }, p.schedule();
      return;
    }
    p.set({ openDialog: null });
  }
  let At = null;
  function Cn() {
    switch (we.phase) {
      case "confirm":
        return mt;
      case "done":
        return Nt;
      case "leaving":
        return Tn;
      case "error":
        return tn;
      case "limit":
        return Nt;
      case "minting":
        return null;
    }
  }
  function An() {
    if (we === At) return !1;
    At = we;
    const r = we, s = r.phase === "done" && !r.claimed, m = r.phase === "confirm" ? "Mint this sketch and get its QR code." : r.phase === "minting" ? "Minting..." : r.phase === "error" ? r.message : r.phase === "limit" ? ta : r.phase === "leaving" ? qs : r.claimed ? "Minting..." : r.qr ? "" : "QR code could not be generated";
    return $t(Jt, m), ke(Jt, !m), ke(En, r.phase !== "minting"), St.replaceChildren(), s && r.qr && St.appendChild(tc(r.qr)), ke(St, !(s && r.qr)), $t(en, s ? ec(r.url) : ""), ie(en, "title", s ? r.url : null), ke(en, !s), ke(mt, r.phase !== "confirm"), ke(nn, r.phase !== "confirm"), ke(tn, r.phase !== "error"), ke(Nt, r.phase !== "done" && r.phase !== "error" && r.phase !== "limit"), ke(Sn, r.phase !== "leaving"), ke(Tn, r.phase !== "leaving"), ke(be.actions, r.phase === "minting"), ie(be.closeBtn, "disabled", r.phase === "minting" ? "" : null), !0;
  }
  const Kn = i.parentNode, Ft = i.nextSibling;
  xe.appendChild(i), n.appendChild(f);
  const Xe = Al(i, e, f);
  Xe.setRotated(!1), u.add(() => Xe.destroy());
  function sn(r) {
    if ((t || d) && (r === "record" || r === "screenshot")) return !1;
    const s = e.getRecordingStatus();
    return r === "record" ? p.get().recordingSupported && s !== "finishing" : r === "screenshot" || r === "newSeed" || r === "newSeedPrompt" || r === "warp" ? s === "idle" : !0;
  }
  function mo(r) {
    return r.type === "command" && !sn(r.id) ? !1 : Ko(e, r);
  }
  let Fn = null, at = null;
  function Be(r) {
    if (!mo(r)) return;
    const s = Ql(e, r);
    s && !(s.type === "tool" && s.id === "pause") && (Fn = s.type === "tool" ? oe.get(s.id) : Fe.get(s.id).btn, at = Fn);
    const m = jl(e, r, p.get());
    m.fullView !== void 0 ? Ee(m.fullView) : p.set(m), Xe.refresh();
  }
  function Ee(r) {
    it.reset(), at = Fn, p.set(r ? { fullView: r, panMode: !1, openMenu: null } : { fullView: r, panMode: !1 });
  }
  function Ln(r) {
    it.reset(), r && e.cancelRectDrag(), at = r ? Te : Fn, p.set({ panMode: r });
  }
  function cn(r) {
    p.set({ openMenu: p.get().openMenu === r ? null : r });
  }
  function vt(r) {
    switch (r) {
      case "maximize":
      case "full-view":
        Ee(!0);
        break;
      case "mint":
        Tt || o.onMint?.();
        break;
      case "export-menu":
        e.getRecordingStatus() === "idle" ? cn("export") : (p.get().openMenu && p.set({ openMenu: null }), Be({ type: "command", id: "record" }));
        break;
      case "edit-menu":
        cn("edit");
        break;
      case "view-menu":
        cn("view");
        break;
      case "dialog-close":
      case "mint-close":
      case "mint-back":
        ye();
        break;
      case "mint-leave":
        p.set({ openDialog: null });
        break;
      case "mint-confirm":
        o.onMintConfirm?.();
        break;
      case "new-seed-confirm":
        ye(), Be({ type: "command", id: "newSeed" });
        break;
      case "shape-confirm": {
        const s = Pn;
        ye(), s && Qn() && Bn(s.mode, s.base);
        break;
      }
      case "scroll-up":
        Gt("y", -1, !1);
        break;
      case "scroll-down":
        Gt("y", 1, !1);
        break;
      case "scroll-left":
        Gt("x", -1, !1);
        break;
      case "scroll-right":
        Gt("x", 1, !1);
        break;
      case "pan":
        Ln(!p.get().panMode);
        break;
      case "zoom-fit":
        Be({ type: "command", id: "zoomReset" });
        break;
    }
  }
  for (const [r, s] of oe) u.listen(s, "click", () => Be({ type: "tool", id: r }));
  for (const [r, { btn: s }] of Fe) u.listen(s, "click", () => Be({ type: "paint", id: r }));
  for (const [r, { btn: s }] of $)
    u.listen(s, "click", () => {
      p.get().openMenu && p.set({ openMenu: null }), Be({ type: "command", id: r });
    });
  const Lt = Object.values(U).map((r) => r.btn), Zn = [
    F,
    Z,
    ...Lt,
    D,
    ...ln,
    ...Me.flatMap((r) => [r.back, r.forward]),
    Te,
    Ae
  ];
  for (const r of Zn)
    u.listen(r, "click", () => vt(r.getAttribute("data-shell")));
  for (const { theme: r, btn: s } of X) u.listen(s, "click", () => p.set({ theme: r, openMenu: null }));
  let un = o.shape, Pn = null;
  const Dn = typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
  function jn(r) {
    const s = o.shapeRoot?.() ?? { width: f.clientWidth, height: f.clientHeight }, m = Ns(s.width, s.height, o.frame);
    return Fs(r, { artW: m.width, artH: m.height, dpr: window.devicePixelRatio || 1, coarse: Dn });
  }
  function Bn(r, s, m = !0) {
    un = r;
    const k = e.getCanvasBase(), A = s.width === k.width && s.height === k.height && Zo(r) === k.warpUpscale;
    e.setCanvasBase(s, { warpUpscale: Zo(r) }), m && A && e.setSeed(e.getSeed()), pn(), p.schedule(), m && o.onShapeChange?.(r);
  }
  const Qn = () => e.getRecordingStatus() === "idle";
  function Jn(r) {
    if (!Qn()) return;
    p.set({ openMenu: null });
    const s = jn(r), m = e.getCanvasBase();
    if (!(r === un && s.width === m.width && s.height === m.height && Zo(r) === m.warpUpscale)) {
      if (e.canUndo()) {
        Pn = { mode: r, base: s }, p.set({ openDialog: "shape" });
        return;
      }
      Bn(r, s);
    }
  }
  for (const { mode: r, btn: s } of Q) u.listen(s, "click", () => Jn(r));
  let Xt = !1;
  u.listen(f, "pointerdown", (r) => {
    Xt = !1;
    const { openMenu: s, openDialog: m } = p.get(), k = r.target;
    (s ? !U[s].wrapper.contains(k) && !Lt.some((S) => S.contains(k)) : m !== null && k === Ct[m].overlay) && (r.preventDefault(), r.stopPropagation(), Xt = !0, s ? p.set({ openMenu: null }) : ye());
  }, { capture: !0 }), u.listen(f, "click", (r) => {
    !Xt || r.detail === 0 || (Xt = !1, r.preventDefault(), r.stopPropagation());
  }, { capture: !0 });
  let ze = null;
  u.listen(Y, "pointerdown", (r) => {
    if (!(!Hr(e) || r.button !== 0)) {
      r.preventDefault();
      try {
        Y.setPointerCapture(r.pointerId);
      } catch {
      }
      ze = { id: r.pointerId, y: r.clientY, size: a.getBrushSize(), moved: 0 };
    }
  }), u.listen(Y, "pointermove", (r) => {
    if (!ze || r.pointerId !== ze.id) return;
    const s = ze.y - r.clientY;
    ze.moved = Math.max(ze.moved, Math.abs(s)), !Wr(ze.moved) && (a.setBrushSize(gs(a.getBrushSizeOptions(), ze.size, s)), Xe.refresh(), ct());
  }), u.listen(Y, "pointerup", (r) => {
    if (!ze || r.pointerId !== ze.id) return;
    const { y: s, moved: m } = ze;
    if (ze = null, !Wr(m)) return;
    const k = Y.getBoundingClientRect();
    Be({ type: "command", id: vs(s, k.top, k.height) > 0 ? "sizeUp" : "sizeDown" });
  }), u.listen(Y, "pointercancel", () => {
    ze = null;
  });
  function ko(r, s) {
    const m = e.getViewCenter();
    e.setViewCenter(r === "x" ? s : m.x, r === "y" ? s : m.y);
  }
  function Gt(r, s, m) {
    const k = e.getViewZoom();
    if (k <= 1) return;
    const A = e.getViewCenter();
    ko(r, Es(r, k, r === "x" ? A.x : A.y, s, m));
  }
  for (const { axis: r, track: s, thumb: m } of Me) {
    u.listen(s, "pointerdown", (S) => {
      if (S.target === m || S.button > 0 || e.getViewZoom() <= 1) return;
      S.preventDefault();
      const N = m.getBoundingClientRect();
      Gt(r, (r === "y" ? S.clientY < N.top : S.clientX < N.left) ? -1 : 1, !0);
    });
    let k = null;
    u.listen(m, "pointerdown", (S) => {
      if (S.button > 0 || e.getViewZoom() <= 1) return;
      S.preventDefault();
      try {
        m.setPointerCapture(S.pointerId);
      } catch {
      }
      const N = e.getViewCenter();
      k = r === "y" ? { id: S.pointerId, from: S.clientY, center: N.y, travel: s.clientHeight - m.clientHeight } : { id: S.pointerId, from: S.clientX, center: N.x, travel: s.clientWidth - m.clientWidth };
    }), u.listen(m, "pointermove", (S) => {
      const N = e.getViewZoom();
      if (!k || S.pointerId !== k.id || N <= 1) return;
      const fe = (r === "y" ? S.clientY : S.clientX) - k.from;
      ko(r, ys(r, N, k.center, fe, k.travel));
    });
    const A = (S) => {
      k && S.pointerId === k.id && (k = null);
    };
    u.listen(m, "pointerup", A), u.listen(m, "pointercancel", A);
  }
  const eo = (r, s) => e.toSimCoords(r, s, !1), to = () => {
    const { panMode: r, fullView: s } = p.get();
    return r && !s;
  }, it = Ul(e, eo, to, {
    active: () => p.get().fullView,
    onTap: () => Ee(!1)
  }, (r) => {
    p.get().fullView || Be({ type: "command", id: r === 2 ? "undo" : "redo" });
  });
  u.add(() => it.destroy());
  let Ge = null;
  function In() {
    let r = "0,0";
    if (Ge) {
      const { width: s, height: m } = e.getSimSize(), k = e.toSimCoords(Ge.x, Ge.y, !1), A = k.x >= 0 && k.x < s && k.y > 0 && k.y <= m, S = e.getViewZoom(), N = e.getViewCenter(), fe = Math.floor((N.x + (k.x / s - 0.5) / S) * s), ne = Math.floor(m - (N.y + (k.y / m - 0.5) / S) * m);
      A && fe >= 0 && fe < s && ne >= 0 && ne < m && (r = `${fe + 1},${ne + 1}`);
    }
    $t(Et, r);
  }
  function no(r) {
    Ge = { x: r.clientX, y: r.clientY }, In();
  }
  const oo = (r) => {
    if (p.get().fullView)
      if (r.stopPropagation(), r.type === "pointerdown") {
        r.preventDefault();
        try {
          f.setPointerCapture(r.pointerId);
        } catch {
        }
        it.down(r);
      } else r.type === "pointermove" ? it.move(r) : it.up(r);
  };
  for (const r of ["pointerdown", "pointermove", "pointerup", "pointercancel"])
    u.listen(f, r, oo, { capture: !0 });
  u.listen(i, "pointerdown", (r) => {
    no(r), i.setPointerCapture(r.pointerId), it.down(r);
  }), u.listen(i, "pointermove", (r) => {
    no(r), it.move(r);
  }), u.listen(i, "pointerleave", () => {
    Ge = null, In();
  });
  const _e = (r) => it.up(r);
  u.listen(i, "pointerup", _e), u.listen(i, "pointercancel", _e), u.listen(f, "contextmenu", (r) => {
    (r.target === i || p.get().fullView) && r.preventDefault();
  }), u.listen(i, "wheel", (r) => {
    if (p.get().fullView && !r.ctrlKey || r.deltaX === 0 && r.deltaY === 0) return;
    r.preventDefault();
    const s = Ll(e, r, eo, to());
    s && (Xe.refresh(), s === "size" && ct());
  }, { passive: !1 });
  function go(r, s, m) {
    const k = (S) => {
      S.key === r && m(S.type === "keydown");
    }, A = (S) => m(S[s]);
    u.listen(window, "keydown", k), u.listen(window, "keyup", k), u.listen(window, "blur", () => m(!1)), u.listen(f, "pointermove", A), u.listen(f, "pointerdown", A);
  }
  go("Control", "ctrlKey", (r) => {
    p.get().ctrlHeld !== r && p.set({ ctrlHeld: r });
  });
  function vo(r) {
    e.getRectConstrain() !== r && (e.setRectConstrain(r), Xe.setRectConstrain(r));
  }
  go("Shift", "shiftKey", vo), u.add(() => vo(!1));
  let lt = null;
  const Oo = [
    F,
    D,
    Y,
    Ye,
    Te,
    Ae,
    ...ln,
    // Mint carries help only while disabled.
    Z,
    // Dropdown items only: the menu bar's own command buttons carry no help.
    ...[...$.values()].map((r) => r.btn).filter((r) => r.getAttribute("role") === "menuitem"),
    ...oe.values(),
    ...[...Fe.values()].map((r) => r.btn),
    ...X.map((r) => r.btn),
    ...Q.map((r) => r.btn),
    ...Me.flatMap((r) => [r.back, r.track, r.forward])
  ];
  for (const r of Oo)
    u.listen(r, "pointerenter", () => {
      lt !== r && (lt = r, p.schedule());
    }), u.listen(r, "pointerleave", () => {
      lt === r && (lt = null, p.schedule());
    });
  let ro = !0;
  u.listen(window, "keydown", (r) => {
    if (!ro || Js(r.target)) return;
    const s = p.get(), m = r.key.toLowerCase();
    if (m === "escape" && e.cancelRectDrag()) {
      Xe.refresh(), p.schedule();
      return;
    }
    if (m === "escape" && s.openMenu) {
      p.set({ openMenu: null });
      return;
    }
    if (m === "escape" && Rn()) return;
    if (m === "escape" && s.openDialog === "mint") {
      ye();
      return;
    }
    if ((r.ctrlKey || r.metaKey) && !r.altKey && m === "z") {
      if (s.openDialog) return;
      r.preventDefault(), r.repeat || Be({ type: "command", id: r.shiftKey ? "redo" : "undo" });
      return;
    }
    if (Jl.includes(m)) {
      !r.metaKey && !r.ctrlKey && !r.altKey && !r.repeat && !s.openDialog && o.onHostKey?.(m);
      return;
    }
    const k = ts(r, { isAdmin: s.isAdmin, dialogOpen: s.openDialog !== null });
    k && (k.preventDefault && r.preventDefault(), Be(k.action));
  });
  let fn = { x: 0, y: 0 };
  function dn() {
    const r = fn, s = p.get().fullView || r.x === 0 && r.y === 0 ? "" : `translate(${r.x}px, ${r.y}px)`;
    Kt(x, "transform", s);
  }
  let Pt = null;
  const Un = (r) => {
    Pt && r.pointerId === Pt.id && (Pt = null);
  }, bo = (r, s, m, k, A) => {
    const S = m - (r - A), N = k - (s - A);
    return S <= N ? [S, N] : [0, 0];
  }, bt = (r, s) => {
    if (y.contains(r.target) || r.button !== 0 || p.get().fullView) return;
    r.preventDefault();
    try {
      s.setPointerCapture(r.pointerId);
    } catch {
    }
    const m = x.getBoundingClientRect(), k = f.getBoundingClientRect(), A = fn, [S, N] = bo(m.left, m.right, k.left, k.right, A.x), [fe, ne] = bo(m.top, m.bottom, k.top, k.bottom, A.y);
    Pt = { id: r.pointerId, x: r.clientX, y: r.clientY, from: A, min: { x: S, y: fe }, max: { x: N, y: ne } };
  }, wo = (r) => {
    const s = Pt;
    if (!s || r.pointerId !== s.id) return;
    const m = Math.min(s.max.x, Math.max(s.min.x, Math.round(s.from.x + r.clientX - s.x))), k = Math.min(s.max.y, Math.max(s.min.y, Math.round(s.from.y + r.clientY - s.y)));
    fn = { x: m, y: k }, dn();
  };
  if (!c && !t)
    for (const r of [T, Yn])
      u.listen(r, "pointerdown", (s) => bt(s, r)), u.listen(r, "pointermove", wo), u.listen(r, "pointerup", Un), u.listen(r, "pointercancel", Un);
  let ao = Number.NaN, _o = -1, xo = -1;
  function pn() {
    if (g) return;
    (f.clientWidth !== _o || f.clientHeight !== xo) && (_o = f.clientWidth, xo = f.clientHeight, Pt = null, fn = { x: 0, y: 0 }, dn());
    const r = e.getSimSize();
    Kt(f, "--p95-aspect", `calc(${r.width} / ${r.height})`);
    const s = !c && un !== void 0 && $r(un);
    ie(f, "data-p95-shape", s ? "full" : null);
    const m = Ua({ width: f.clientWidth, height: f.clientHeight, frame: o.frame, aspect: r, full: s });
    ie(f, "data-p95-layout", m.compact ? "compact" : "regular"), xt(m.compact);
    const k = i.clientWidth * window.devicePixelRatio >= i.width;
    i.style.imageRendering = k ? "pixelated" : "";
    const A = i.clientWidth / i.width, S = i.clientHeight / i.height, N = S > 0 ? A / S : 1;
    N !== ao && (ao = N, a.setDisplayAspectCompensation(N));
  }
  o.shape !== void 0 && Bn(o.shape, jn(o.shape), !1), pn();
  const zn = new ResizeObserver(pn);
  zn.observe(f), zn.observe(i), u.listen(window, "resize", pn), u.add(() => {
    zn.disconnect(), i.style.imageRendering = "", a.setDisplayAspectCompensation(1);
  }), u.add(e.onModeStateChange(() => {
    Xe.refresh(), p.schedule();
  })), u.add(e.onRecordingStateChange(() => p.schedule())), u.add(e.onRecordingCountdownChange(() => p.schedule())), u.add(e.onSeedChange(() => p.schedule())), u.add(e.onHistoryChange(() => p.schedule()));
  let Vt = !1;
  u.add(e.onViewChange(() => {
    Oe(), e.getViewZoom() > 1 !== Vt && p.schedule();
  }));
  const yo = /* @__PURE__ */ new Map();
  let hn = "";
  function io() {
    const r = `${i.width}x${i.height}`;
    if (r === hn) return;
    const s = hn !== "";
    hn = r, pn();
    let m = yo.get(r);
    m || (m = Qi(i.width, i.height).catch(() => !1), yo.set(r, m)), s && p.get().recordingSupported && p.set({ recordingSupported: !1 }), m.then((k) => {
      !g && hn === r && p.get().recordingSupported !== k && p.set({ recordingSupported: k });
    });
  }
  io();
  let st = null;
  function Eo(r) {
    if (st?.cancel(), st = null, typeof i.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = i.getBoundingClientRect();
    if (!s.width || !s.height) return;
    const m = r.left - s.left, k = r.top - s.top, A = r.width / s.width, S = r.height / s.height;
    xe.classList.add("p95-zooming");
    const N = i.animate(
      [{ transform: `translate(${m}px, ${k}px) scale(${A}, ${S})` }, { transform: "none" }],
      { duration: Zs, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    );
    st = N;
    const fe = () => {
      st === N && (st = null), xe.classList.remove("p95-zooming");
    };
    N.onfinish = fe, N.oncancel = fe;
  }
  u.add(() => st?.cancel());
  const On = /* @__PURE__ */ new Map();
  function mn(r, s) {
    const m = hs(e), k = Hs(s, m);
    On.get(r) !== k && (On.set(r, k), r.innerHTML = Xs(s, m));
  }
  function Nn(r, s) {
    On.get(r) !== s && (On.set(r, s), r.innerHTML = Gs(s));
  }
  let l = null, _ = null, b = null, R = null;
  const H = /* @__PURE__ */ new Map();
  let K = 0, de = null;
  const ae = { solid1: 0, solid2: 1, solid3: 2 };
  function he(r) {
    const s = ae[r];
    return s === void 0 ? "" : `rgb(${e.getParams().palette.colors[s].map((m) => Math.round(m * 255)).join(",")})`;
  }
  function Ze(r) {
    const s = e.getSimSize(), m = e.renderPaintSamples(Co, Math.round(Math.min(s.width, s.height) * js));
    if (m && (R = r, K++, typeof ImageData == "function"))
      for (const k of m) {
        const A = new ImageData(k.data, k.width, k.height);
        H.set(k.mode, A);
        const S = Fe.get(k.mode);
        S && (S.sample === void 0 && (S.sample = oa("p95-swatch-sample"), S.sample && S.btn.appendChild(S.sample.canvas)), S.sample && ra(S.sample, A));
      }
  }
  function Ve() {
    const r = e.getSeed();
    if (r !== b) {
      b = r, H.clear(), K++;
      for (const [ne, { fill: We }] of Fe) We.style.background = he(ne);
    }
    r !== R && Ze(r);
    for (const [ne, { btn: We, fill: Ie, sample: $e }] of Fe) {
      const me = !!$e && H.has(ne);
      ke(Ie, me), $e && ke($e.canvas, !me), ie(We, "aria-pressed", String(Or(e, ne))), ie(We, "aria-disabled", Ko(e, { type: "paint", id: ne }) ? null : "true");
    }
    const s = Co.find((ne) => Or(e, ne)) ?? null, { panMode: m, ctrlHeld: k } = p.get(), A = [];
    e.getFreezeLevel() > 0 && A.push("pause"), (m || k) && A.push("pan");
    const S = A.length ? A : Vl(e);
    if (ie(Ye, "data-current-paint", s), ie(Ye, "data-current-tool", S.length ? S.join(" ") : null), ie(wn, "data-count", S.length ? String(S.length) : null), ke(wn, !S.length), _n.forEach((ne, We) => {
      const Ie = S[We];
      ke(ne, !Ie), Ie === "pan" ? Nn(ne, "pan") : Ie === "pause" ? mn(ne, "pause") : Ie && mn(ne, Xr(e, Ie));
    }), de && de.paint === s && de.version === K) return;
    de = { paint: s, version: K };
    const N = s ? H.get(s) : void 0;
    N && rt === void 0 && (rt = oa("p95-current-sample"), rt && Ye.appendChild(rt.canvas)), N && rt && ra(rt, N);
    const fe = !!N && !!rt;
    ke(Ke, fe), rt && ke(rt.canvas, !fe), Ke.style.background = s ? he(s) : "";
  }
  function Oe() {
    In();
    const r = e.getViewZoom(), s = e.getViewCenter();
    for (const { axis: m, bar: k, thumb: A } of Me) {
      oc(k, "p95-inactive", r <= 1);
      const S = xs(m, r, m === "x" ? s.x : s.y);
      Kt(A, "--p95-thumb-pos", S.pos.toFixed(3)), Kt(A, "--p95-thumb-size", S.size.toFixed(3));
    }
    ke(Ae, r <= 1);
  }
  function ct() {
    Kt(Y, "--p95-size-f", ci(a.getBrushSizeOptions(), a.getBrushSize()).toFixed(3));
  }
  function Hn() {
    if (g) return;
    io();
    const r = p.get(), s = e.getRecordingStatus();
    r.fullView && (Ge = null), Oe(), ie(f, "data-p95-theme", r.theme);
    const m = r.fullView ? "full" : "window";
    let k = null;
    m !== l && (k = l !== null ? i.getBoundingClientRect() : null, l = m, f.setAttribute("data-p95-view", m)), dn(), k && (Eo(k), o.onViewChange?.(m));
    const A = Yr(e.getSeed());
    O.textContent !== A && (O.textContent = A, o.onTitle?.(A)), ke(Z, !t), ie(Z, "aria-disabled", Tt ? "true" : null), ie(Z, "data-help", Tt ? ta : null), ke(U.export.wrapper, t);
    const S = $.get("record"), N = U.export.btn;
    if (s === "idle") Se = "";
    else if (!Se) {
      const me = N.getBoundingClientRect().width;
      me > 0 && (Se = `${me}px`);
    }
    Kt(N, "--p95-export-w", Se || "auto"), ie(N, "data-recording", s === "idle" ? null : ""), $t(S.label, s === "idle" ? Zt.record.name : "Stop"), $t(U.export.label, s === "idle" ? "Export" : "Stop"), ie(N, "aria-disabled", s === "finishing" ? "true" : null);
    const fe = e.getRecordingCountdown();
    ke(Ce, !fe), $t(Ce, fe ? String(fe.seconds) : ""), ie(Ce, "data-pulse", fe?.pulse ? "" : null), ie(S.btn, "title", r.recordingSupported ? uo({ type: "command", id: "record" }) : Jr), ie(S.btn, "data-help", r.recordingSupported ? Zt.record.help : Jr);
    for (const [me, { btn: wt }] of $)
      ie(wt, "aria-disabled", mo({ type: "command", id: me }) ? null : "true");
    for (const { mode: me, btn: wt } of Q)
      ie(wt, "aria-checked", String(un === me)), ie(wt, "aria-disabled", s === "idle" ? null : "true");
    ie($.get("bloom").btn, "aria-checked", String(e.getBloomEnabled())), ie($.get("warp").btn, "aria-checked", String(e.getWarpFx()));
    for (const { theme: me, btn: wt } of X) ie(wt, "aria-checked", String(r.theme === me));
    for (const me of Object.keys(U))
      ke(U[me].panel, r.openMenu !== me), ie(U[me].btn, "aria-expanded", String(r.openMenu === me));
    for (const [me, wt] of oe)
      ie(wt, "aria-pressed", String(gr(e, me))), ie(wt, "aria-disabled", Ko(e, { type: "tool", id: me }) ? null : "true"), mn(wt, Xr(e, me));
    ie(Y, "aria-disabled", Hr(e) ? null : "true"), ie(Y, "data-shape", e.getBrushShape()), ct(), ie(Te, "aria-pressed", String(r.panMode || r.ctrlHeld)), Nn(Te, "pan"), Xe.setPanMode(r.panMode), Vt = e.getViewZoom() > 1, Nn(Ae, "zoomFit"), Ve();
    const ne = r.openDialog !== _ ? r.openDialog : null, We = _ === "mint" && r.openDialog !== "mint";
    _ = r.openDialog, ne && Ct[ne].onOpen?.();
    const Ie = An();
    for (const me of Object.keys(Ct)) ke(Ct[me].overlay, r.openDialog !== me);
    ie(x, "inert", r.openDialog ? "" : null);
    for (const me of yn) ke(me, !r.isAdmin);
    ne && Ct[ne].okBtn?.focus(), ne === "newSeed" && Mn.focus(), ne === "shape" && Rt.focus(), _ !== "shape" && (Pn = null), r.openDialog === "mint" && (ne === "mint" || Ie) && Cn()?.focus(), We && (o.onMintClose?.(), we.phase === "leaving" && o.onMintDone?.()), lt && (r.fullView || nc(lt)) && (lt = null), $t(ot, lt?.getAttribute("data-help") || at?.getAttribute("data-help") || Ws);
    const $e = ua(e.getParams());
    $t(yt, $e === "None" ? "" : `Error: ${$e}`);
  }
  return Hn(), {
    destroy() {
      g || (g = !0, p.cancel(), u.run(), Kn && Kn.insertBefore(i, Ft && Ft.parentNode === Kn ? Ft : null), f.remove());
    },
    setAdmin(r) {
      g || p.set({ isAdmin: r });
    },
    setTheme(r) {
      g || p.set({ theme: r });
    },
    showUi() {
      g || Ee(!1);
    },
    showFullView() {
      g || Ee(!0);
    },
    setKeysEnabled(r) {
      ro = r;
    },
    setMint(r) {
      g || !t || (we = r, p.set({ openDialog: "mint", openMenu: null }));
    },
    closeMint() {
      if (g || p.get().openDialog !== "mint") return;
      const r = we;
      r.phase !== "done" && r.phase !== "leaving" || (we = { ...r, phase: "leaving" }, p.set({ openDialog: null }));
    },
    setMintClaimed(r) {
      if (g || p.get().openDialog !== "mint") return;
      const s = we;
      s.phase !== "done" && s.phase !== "leaving" || !!s.claimed !== r && (we = { ...s, claimed: r }, p.schedule());
    },
    setMintDisabled(r) {
      g || !t || (Tt = r, p.schedule());
    }
  };
}
const rc = "W95FA";
function lc(e) {
  return `@font-face {
  font-family: '${rc}';
  src: url('${e}') format('woff2');
  size-adjust: 145.4545%;
}`;
}
export {
  ac as createEngine,
  ic as mountPaintUi,
  lc as paintFontFaceRule,
  ca as randomUserSeed
};

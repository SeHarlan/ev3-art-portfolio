// Sk3tch app bundle: sk3tch packages/sketch-engine dist/app.js at 0c5f9718 (branch goodaf/SCOTT-1056-sk3tch-about). Don't edit; rebuild there (bun run --cwd packages/sketch-engine build) and copy.
const Hr = [
  [1, 256],
  [0.5, 44],
  [0.25, 33]
], zo = Math.max(...Hr.map(([e]) => e));
function wa(e, n) {
  return n ? Math.max(1, zo / e) : 1;
}
function _a() {
  return { width: 1440 * zo, height: 1080 * zo };
}
const Ro = [0.09, 0.07, 0.1], Mo = 333, _o = 30, Oo = 1 / 180, $o = 0.5;
function Xr(e) {
  let n = e;
  return function() {
    let o = n += 1831565813;
    return o = Math.imul(o ^ o >>> 15, o | 1), o ^= o + Math.imul(o ^ o >>> 7, o | 61), ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function ya(e) {
  let n = 1779033703 ^ e.length;
  for (let o = 0; o < e.length; o++)
    n = Math.imul(n ^ e.charCodeAt(o), 3432918353), n = n << 13 | n >>> 19;
  return n = Math.imul(n ^ n >>> 16, 2246822507), n = Math.imul(n ^ n >>> 13, 3266489909), (n ^ n >>> 16) >>> 0;
}
function Gr(e) {
  return ya(e);
}
function Vr() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function xa(e) {
  const n = Gr(e), o = Xr(n ^ 2654435769);
  return [
    o() * Mo,
    o() * Mo,
    o() * Mo
  ];
}
function cn(e, n = Math.random) {
  if (e.length === 0) return;
  const o = e.reduce(
    (t, [, c]) => t + Math.max(0, c),
    0
  );
  if (o === 0) return;
  const i = n() * o;
  let a = 0;
  for (const [t, c] of e)
    if (a += Math.max(0, c), i <= a)
      return t;
  return e[e.length - 1][0];
}
const Ea = {
  name: "Primary",
  colors: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ],
  useColorCycle: !0
}, ar = [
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
function Ta(e = Math.random) {
  return e() < 0.5 ? Ea : ar[Math.floor(e() * ar.length)];
}
function No(e) {
  const n = Gr(e), o = xa(e), i = Xr(n), a = (W, G) => i() * (G - W) + W;
  i();
  const t = 0.33, c = [
    a(222, 1111),
    a(222, 1111)
  ], p = [
    a(50, 150),
    a(0.1, 1)
  ], u = cn(
    [
      [0.4, 1],
      [0.5, 3],
      [0.6, 4],
      [0.7, 8],
      [0.9, 4]
    ],
    i
  ), v = [
    a(50, 100),
    a(100, 1e3)
  ], m = [
    v[1],
    v[0]
  ], f = cn(
    [
      ["normal", 389],
      ["chunky", 22],
      ["glitchy", 22]
    ],
    i
  ), y = cn(
    [
      [!0, f === "normal" ? 6 : 1],
      [!1, 2]
    ],
    i
  ), T = Ta(i);
  let k = Oo;
  T.useColorCycle && (k = cn(
    [
      [!1, 311],
      [!0, 22]
    ],
    i
  ) ? $o : Oo);
  const b = cn(
    [
      ["two", 4],
      ["grow", 1],
      ["breathe", 1]
    ],
    i
  ), z = cn(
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
    i
  ), I = cn(Hr, i), Z = a(25e-4, 75e-4), L = i() > 11 / 333 ? 1 : 3, B = Math.floor(i() * 1111) + 1, E = i(), J = f === "chunky" ? 8 + E * 4 : f === "glitchy" ? 80 + E * 40 : 1, M = i(), h = f === "chunky" ? 2 : f === "glitchy" ? M < 0.5 ? 8 : 0.1 : 1;
  return {
    seed: e,
    shaderOffset: o,
    chunkType: f,
    canvasScale: I,
    moveSpeed: Z,
    moveSpeedMult: J,
    checkerScale: h,
    gradientBlockPattern: z,
    noiseMultiplier: B,
    defaultWaterfallMode: y,
    resetEdgeThreshold: t,
    dirtNoiseScale: c,
    blankStaticScale: p,
    blankStaticThreshold: u,
    extraFallStutterScale: v,
    extraMoveStutterScale: m,
    cycleColorHueBaseSpeed: k,
    backgroundStyle: b,
    palette: T,
    globalBloomMult: L
  };
}
function Sa(e) {
  const { canvasScale: n } = No(e);
  return { width: 1440 * n, height: 1080 * n };
}
function Wr(e) {
  const n = [];
  if (e.chunkType === "glitchy" && n.push("Corrupted"), e.chunkType === "chunky" && n.push("Macroblocked"), e.cycleColorHueBaseSpeed === $o && n.push("Overclocked"), e.globalBloomMult > 1 && n.push("Blown Out"), n.length === 0) return "None";
  const o = Math.max(...n.map((a) => a.length));
  let i = "";
  for (let a = 0; a <= o; a++)
    for (const t of n) t[a] && (i += t[a]);
  return i;
}
const Ra = {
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
}, Ma = {
  two: "Checkered",
  grow: "Grow",
  breathe: "Breathe"
}, Ca = {
  0.4: "Heavy",
  0.5: "Dense",
  0.6: "Medium",
  0.7: "Light",
  0.9: "Sparse"
};
function Aa(e) {
  const n = 1440 * e.canvasScale, o = 1080 * e.canvasScale, i = Math.sqrt(
    Math.max(1, n / e.dirtNoiseScale[0]) * Math.max(1, o / e.dirtNoiseScale[1])
  );
  return i < 1.6 ? "Fine" : i < 2.3 ? "Medium" : "Coarse";
}
function La(e) {
  return [
    ["Sketch Seed", e.seed],
    ["Color Palette", e.palette.name],
    ["Resolution", `${1440 * e.canvasScale}x${1080 * e.canvasScale}`],
    ["Gem", Ra[e.gradientBlockPattern] ?? e.gradientBlockPattern],
    ...e.gradientBlockPattern === 10 ? [["Noise Multiplier", e.noiseMultiplier]] : [],
    ["Movement Speed", (e.moveSpeed * e.moveSpeedMult).toFixed(3)],
    ["Background", Ma[e.backgroundStyle]],
    ["Static Density", Ca[e.blankStaticThreshold] ?? e.blankStaticThreshold],
    ["Static Grain", Aa(e)],
    ["Error", Wr(e)]
  ].map(([o, i]) => ({ trait_type: o, value: String(i) }));
}
const Fa = ["two", "grow", "breathe"], Pa = ["normal", "chunky", "glitchy"], Da = "square", Ho = !1, Yr = !1;
var Ia = `#version 300 es
in vec2 a_position;
in vec2 a_texCoord;

out vec2 v_texCoord;

void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
}`, Ba = `#version 300 es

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
}`, Ua = `#version 300 es
in vec2 a_position;
uniform mediump vec2 u_resolution;

void main() {
    vec2 clipSpace = (a_position / u_resolution) * 2.0 - 1.0;
    gl_Position = vec4(clipSpace, 0.0, 1.0);
}`, za = `#version 300 es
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
}`, $n = `#version 300 es
in vec2 a_position;
in vec2 a_texCoord;
out vec2 v_texCoord;
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
}`, Oa = `#version 300 es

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
}`, Na = `#version 300 es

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
}`, Ha = `#version 300 es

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
}`, Xa = `#version 300 es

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
}`, Ga = `#version 300 es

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
function ir(e, n, o) {
  const i = e.createShader(n);
  return i ? (e.shaderSource(i, o), e.compileShader(i), e.getShaderParameter(i, e.COMPILE_STATUS) ? i : (console.error("Shader compile error:", e.getShaderInfoLog(i)), e.deleteShader(i), null)) : null;
}
function fn(e, n, o) {
  const i = ir(e, e.VERTEX_SHADER, n), a = ir(e, e.FRAGMENT_SHADER, o);
  if (!i || !a) return null;
  const t = e.createProgram();
  return e.attachShader(t, i), e.attachShader(t, a), e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? (e.deleteShader(i), e.deleteShader(a), t) : (console.error("Program link error:", e.getProgramInfoLog(t)), e.deleteProgram(t), null);
}
const lr = 1e-6;
function Ko(e, n) {
  return e.length === 0 ? n : Math.max(e[0], Math.min(e[e.length - 1], n));
}
function sr(e, n, o) {
  const i = e.length - 1;
  if (o > 0) {
    for (let a = 0; a <= i; a++)
      if (e[a] > n + lr) return { size: e[a], index: a };
    return { size: e[i], index: i };
  }
  for (let a = i; a >= 0; a--)
    if (e[a] < n - lr) return { size: e[a], index: a };
  return { size: e[0], index: 0 };
}
function cr(e, n) {
  let o = 0, i = 1 / 0;
  for (let a = 0; a < e.length; a++) {
    const t = Math.abs(e[a] - n);
    t < i && (i = t, o = a);
  }
  return o;
}
function Va(e, n) {
  const o = e.length - 1;
  if (o <= 0) return 0;
  const i = Ko(e, n);
  let a = 0;
  for (; a < o - 1 && i >= e[a + 1]; ) a++;
  const t = e[a + 1] - e[a];
  return (t > 0 ? a + (i - e[a]) / t : a) / o;
}
function Zo(e) {
  return e === "shuffle" || e === "move" || e === "trickle" || e === "waterfall";
}
function Mt(e) {
  return e === "shuffle" || e === "move" ? "horizontal" : "vertical";
}
function qr(e, n) {
  return e.mode !== n.mode ? !1 : !("direction" in e) || !("direction" in n) ? !0 : e.direction === n.direction && e.waterfallVariant === n.waterfallVariant;
}
function Wa(e) {
  return e === "waterfall" || e === "move" || e === "trickle" || e === "shuffle" || e === "flow" || e === "freeze" || e === "erase";
}
function Ya(e) {
  return e === "static" || e === "gem" || e === "empty" || e === "bright" || e === "solid1" || e === "solid2" || e === "solid3" || e === "solidCycle" || e === "live";
}
const qa = 0.625, ur = 128, fr = 127, $a = [0, 0];
function Xo(e, n, o, i = $a) {
  if (e === "erase") return [0, 0, 0];
  if (e === "flow")
    return [
      (ur + Math.round(i[0] * fr)) / 255,
      (ur + Math.round(i[1] * fr)) / 255,
      qa
    ];
  let a = 0, t = 0, c = 0;
  return e === "shuffle" ? a = 0.375 : e === "move" && (n === "left" ? a = o ? 0.96875 : 0.875 : a = o ? 0.71875 : 0.625), e === "trickle" ? t = 0.325 : e === "waterfall" && (n === "down" ? t = o ? 0.625 : 0.475 : t = o ? 0.925 : 0.775), e === "freeze" && (c = 0.375), [a, t, c];
}
function Ka(e) {
  return "direction" in e ? Xo(e.mode, e.direction, e.waterfallVariant) : Xo(e.mode, "down", !0);
}
function $r(e) {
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
function Za(e) {
  const n = fn(e, Ua, za);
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
function Qn(e, n, o) {
  const i = e.createTexture();
  e.bindTexture(e.TEXTURE_2D, i), e.texImage2D(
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
  const a = e.createFramebuffer();
  return e.bindFramebuffer(e.FRAMEBUFFER, a), e.framebufferTexture2D(
    e.FRAMEBUFFER,
    e.COLOR_ATTACHMENT0,
    e.TEXTURE_2D,
    i,
    0
  ), { texture: i, fbo: a };
}
const Co = 7, ja = 0.5;
function Qa(e, n, o) {
  const i = Za(e);
  if (!i) throw new Error("Failed to create drawing program");
  const a = i;
  e.useProgram(a.program), e.uniform1i(a.uniformLocations.paintPrev, Co);
  const t = e.createBuffer(), c = new Float32Array(8);
  let p, u, v, m, f, y, T = n, k = o, b = [], z = 0, I = 0, Z = 1, L = Da, B = Ho, E = Yr;
  function J(D, U) {
    p && e.deleteTexture(p), u && e.deleteFramebuffer(u), v && e.deleteTexture(v), m && e.deleteFramebuffer(m), f && e.deleteTexture(f), y && e.deleteFramebuffer(y), { texture: p, fbo: u } = Qn(e, D, U), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), { texture: v, fbo: m } = Qn(e, D, U), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), { texture: f, fbo: y } = Qn(e, D, U), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindTexture(e.TEXTURE_2D, null);
  }
  function M() {
    const D = Math.min(T, k);
    b = [];
    const K = D / 2 / 20;
    b.push(ja);
    for (let _ = 32; _ >= 2; _ /= 2)
      b.push(Math.max(1, K / _));
    for (let _ = 1; _ <= 20; _++)
      b.push(_ * K);
    b = [...new Set(b)], z = cr(b, D / 20), I = b[z];
  }
  J(n, o), M();
  function h() {
    e.uniform3f(a.uniformLocations.color, 0, 0, 0), e.uniform1f(a.uniformLocations.alpha, 1), e.uniform1f(a.uniformLocations.phaseWrite, 0), e.uniform1f(a.uniformLocations.liveWrite, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, u), e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
  }
  function W() {
    const D = Math.floor(c[0]), U = Math.floor(c[1]), K = Math.ceil(c[2]), _ = Math.ceil(c[5]);
    e.bindFramebuffer(e.READ_FRAMEBUFFER, m), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, y), e.blitFramebuffer(D, U, K, _, D, U, K, _, e.COLOR_BUFFER_BIT, e.NEAREST), e.bindFramebuffer(e.FRAMEBUFFER, null), e.activeTexture(e.TEXTURE0 + Co), e.bindTexture(e.TEXTURE_2D, f);
  }
  function G() {
    e.activeTexture(e.TEXTURE0 + Co), e.bindTexture(e.TEXTURE_2D, null), e.activeTexture(e.TEXTURE0);
  }
  function ae(D) {
    W(), e.uniform1f(a.uniformLocations.liveRestore, 1), e.uniform2f(a.uniformLocations.phase, D, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, m), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), e.uniform1f(a.uniformLocations.liveRestore, 0), G();
  }
  function le(D, U, K, _, $, X, F, Y, j, ie = 0, se = 0, O) {
    const Q = Wa(F), V = Ya(F), Fe = Math.max(0, Math.min(D, D + ie) - K), Ye = Math.min(T, Math.max(D, D + ie) + K), Be = Math.max(0, Math.min(U, U + se) - _), pe = Math.min(k, Math.max(U, U + se) + _);
    c[0] = Fe, c[1] = Be, c[2] = Ye, c[3] = Be, c[4] = Fe, c[5] = pe, c[6] = Ye, c[7] = pe, e.useProgram(a.program), e.viewport(0, 0, T, k), e.bindBuffer(e.ARRAY_BUFFER, t), e.bufferData(e.ARRAY_BUFFER, c, e.DYNAMIC_DRAW), e.enableVertexAttribArray(a.attribLocations.position), e.vertexAttribPointer(
      a.attribLocations.position,
      2,
      e.FLOAT,
      !1,
      0,
      0
    ), e.uniform2f(a.uniformLocations.resolution, T, k), e.uniform2f(a.uniformLocations.center, D, U), e.uniform2f(a.uniformLocations.radius, K, _), e.uniform1f(a.uniformLocations.squareMode, $), e.uniform1f(a.uniformLocations.fuzzyEdge, X), e.uniform2f(a.uniformLocations.segDelta, ie, se), e.uniform1f(a.uniformLocations.phaseWrite, 0), e.uniform2f(a.uniformLocations.gradStep, 0, 0), e.uniform1f(a.uniformLocations.liveWrite, 0), e.uniform1f(a.uniformLocations.liveRestore, 0), e.uniform1f(a.uniformLocations.liveMask, 0);
    const _e = j.waterfallVariant ?? !0;
    if (F === "erase")
      h(), ae(j.cyclePhase ?? 0);
    else if (Q) {
      const Pe = Xo(F, Y, _e, j.flowDir), Se = F === "freeze", ve = j.pairedMovement;
      if (ve && Zo(F) && Mt(ve.mode) !== Mt(F)) {
        const ce = Mt(ve.mode) === "horizontal" ? 0 : 1;
        Pe[ce] = Ka(ve)[ce];
      }
      e.uniform3f(a.uniformLocations.color, Pe[0], Pe[1], Pe[2]), e.bindFramebuffer(e.FRAMEBUFFER, u), Se && (e.colorMask(!0, !0, !1, !1), e.enable(e.BLEND), e.blendFunc(e.ZERO, e.DST_ALPHA), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), e.disable(e.BLEND)), e.uniform1f(a.uniformLocations.alpha, F === "flow" ? 0 : 1), e.colorMask(!Se, !Se, !0, !0), e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
    } else if (V) {
      const Pe = $r(F);
      e.uniform3f(a.uniformLocations.color, Pe[0], Pe[1], Pe[2]), e.uniform1f(a.uniformLocations.alpha, 1);
      const Se = F === "solidCycle" || F === "live";
      e.colorMask(!0, Se, Se, !0);
      const ve = F === "live" ? j.liveSrc : void 0;
      if (ve && (W(), e.uniform1f(a.uniformLocations.liveWrite, 1), e.uniform1f(a.uniformLocations.liveMask, ve.shape === "ellipse" ? 2 : 1), e.uniform2f(a.uniformLocations.liveOrigin, ve.x, ve.y), e.uniform2f(a.uniformLocations.liveSize, ve.w, ve.h), e.uniform2f(a.uniformLocations.liveCorner, D - K, U - _)), F === "solidCycle" && O)
        e.uniform2f(a.uniformLocations.phase, j.cyclePhase ?? 0, 1), e.uniform2f(a.uniformLocations.gradStart, O[0], O[1]), e.uniform2f(a.uniformLocations.gradStep, O[2], O[3]), e.uniform1f(a.uniformLocations.phaseWrite, 1);
      else if (F === "solidCycle") {
        const ce = j.cyclePhase ?? 0, Ue = ie !== 0 || se !== 0 ? j.cyclePhaseFrom ?? ce : ce, ye = ce - Ue - Math.floor(ce - Ue);
        e.uniform2f(a.uniformLocations.phase, Ue, ye), e.uniform1f(a.uniformLocations.phaseWrite, 1);
      }
      e.bindFramebuffer(e.FRAMEBUFFER, m), e.drawArrays(e.TRIANGLE_STRIP, 0, 4), ve && G(), h();
    }
    e.uniform1f(a.uniformLocations.liveMask, 0), e.uniform2f(a.uniformLocations.gradStep, 0, 0), e.colorMask(!0, !0, !0, !0), e.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function oe(D, U, K, _, $) {
    q(D, U, K, _, $);
  }
  function q(D, U, K, _, $, X = 0, F = 0) {
    const Y = L === "circle" ? 0 : 1;
    if (K === "live") {
      const O = $.liveSrc;
      if (!O) return;
      const Q = Math.round(D - O.w / 2), V = Math.round(U - O.h / 2);
      le(
        Q + O.w / 2,
        V + O.h / 2,
        O.w / 2,
        O.h / 2,
        O.shape === "ellipse" ? 0 : 1,
        O.fuzzy ? 1 : 0,
        K,
        _,
        $
      );
      return;
    }
    const j = L !== "rect" && B ? 1 : 0, ie = I, se = I * Z;
    if (Math.min(ie, se) < 1) {
      const O = Math.floor(D + X) + 0.5, Q = Math.floor(U + F) + 0.5;
      D = Math.floor(D) + 0.5, U = Math.floor(U) + 0.5, X = O - D, F = Q - U;
    }
    le(D, U, ie, se, Y, j, K, _, $, X, F);
  }
  function Te(D, U, K, _, $, X, F = {}) {
    let Y = Math.min(D, K), j = Math.max(D, K), ie = Math.min(U, _), se = Math.max(U, _);
    E || (Y = Math.max(0, Y), j = Math.min(T, j), ie = Math.max(0, ie), se = Math.min(k, se));
    const O = (Y + j) / 2, Q = (ie + se) / 2, V = (j - Y) / 2, Fe = (se - ie) / 2;
    let Ye;
    if ($ === "solidCycle" && F.flowDir) {
      const [Be, pe] = F.flowDir, _e = E ? Math.hypot(V * Be, Fe * pe) : Math.abs(V * Be) + Math.abs(Fe * pe);
      _e > 0 && (Ye = [O - _e * Be, Q - _e * pe, Be / (2 * _e), pe / (2 * _e)]);
    }
    le(O, Q, V, Fe, E ? 0 : 1, 0, $, X, F, 0, 0, Ye);
  }
  function Ne(D, U, K, _, $, X, F) {
    if ($ === "live") {
      q(K, _, $, X, F);
      return;
    }
    q(D, U, $, X, F, K - D, _ - U);
  }
  return {
    drawAt: oe,
    drawLine: Ne,
    fillRect: Te,
    clearAll() {
      e.bindFramebuffer(e.FRAMEBUFFER, u), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.bindFramebuffer(e.FRAMEBUFFER, m), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.bindFramebuffer(e.FRAMEBUFFER, null);
    },
    getMovementTexture: () => p,
    getPaintTexture: () => v,
    getMovementFbo: () => u,
    getPaintFbo: () => m,
    setBrushSize(D) {
      I = Ko(b, D), z = cr(b, I);
    },
    getBrushSize: () => I,
    getBrushSizeIndex: () => z,
    setBrushSizeIndex(D) {
      z = Math.max(0, Math.min(D, b.length - 1)), I = b[z];
    },
    getBrushSizeOptions: () => b,
    generateBrushSizeOptions: M,
    setBrushShape(D) {
      L = D;
    },
    getBrushShape: () => L,
    setFuzzyEdges(D) {
      B = D;
    },
    getFuzzyEdges: () => B,
    setRectOval(D) {
      E = D;
    },
    getRectOval: () => E,
    increaseBrushSize() {
      ({ size: I, index: z } = sr(b, I, 1));
    },
    decreaseBrushSize() {
      ({ size: I, index: z } = sr(b, I, -1));
    },
    resize(D, U) {
      T = D, k = U, J(D, U), M();
    },
    setDisplayAspectCompensation(D) {
      Z = D > 0 ? D : 1;
    },
    destroy() {
      e.deleteTexture(p), e.deleteFramebuffer(u), e.deleteTexture(v), e.deleteFramebuffer(m), e.deleteTexture(f), e.deleteFramebuffer(y), e.deleteBuffer(t), e.deleteProgram(a.program);
    }
  };
}
const dr = 1e3 / 60, Ja = 100;
function ei(e, n, o) {
  const i = Math.round(e.x0), a = Math.round(e.y0);
  return {
    x: i,
    y: a,
    w: Math.max(1, Math.min(n, Math.round(e.x1)) - i),
    h: Math.max(1, Math.min(o, Math.round(e.y1)) - a)
  };
}
function ti(e, n, o, i, a) {
  const t = Math.max(1, Math.round(o * 2)), c = Math.round(e - t / 2), p = Math.round(n - t / 2), u = Math.max(0, Math.min(i - 1, c)), v = Math.max(0, Math.min(a - 1, p));
  return {
    x: u,
    y: v,
    w: Math.max(1, Math.min(i, c + t) - u),
    h: Math.max(1, Math.min(a, p + t) - v)
  };
}
function ni(e, n, o) {
  return { shape: (e === "rect" ? o : e === "circle") ? "ellipse" : "box", fuzzy: e !== "rect" && n };
}
function oi(e, n, o) {
  return n === "rect" && !(e === "live" && o !== null);
}
function Kr(e, n, o, i) {
  return !e && o !== "rect" && !(n === "live" && i !== null);
}
function ri(e) {
  let n = null, o = null, i = 0;
  function a(c, p, u) {
    o = { x: c, y: p, t: u }, i = u;
  }
  function t(c) {
    return c === n ? !1 : (n = c, e(), !0);
  }
  return {
    getSource: () => n,
    setSource: t,
    stampDown: a,
    stampMove(c, p, u) {
      const v = o;
      if (!v)
        return a(c, p, u), [];
      const m = u - v.t;
      if (m <= 0)
        return o = { x: c, y: p, t: v.t }, [];
      if (m > Ja)
        return a(c, p, u), [{ x: c, y: p }];
      o = { x: c, y: p, t: u };
      const f = [];
      for (let y = i + dr; y <= u; y += dr) {
        const T = (y - v.t) / m;
        f.push({ x: v.x + (c - v.x) * T, y: v.y + (p - v.y) * T }), i = y;
      }
      return f;
    }
  };
}
const An = (e) => [e & 255], we = (e) => [e >>> 8 & 255, e & 255], P = (e) => [e >>> 24 & 255, e >>> 16 & 255, e >>> 8 & 255, e & 255], dn = (e) => [e.charCodeAt(0), e.charCodeAt(1), e.charCodeAt(2), e.charCodeAt(3)];
function ko(e) {
  let n = 0;
  for (const a of e) n += a.length;
  const o = new Uint8Array(n);
  let i = 0;
  for (const a of e)
    o.set(a, i), i += a.length;
  return o;
}
function lt(e, ...n) {
  const o = ko(n);
  return ko([P(8 + o.length), dn(e), o]);
}
function We(e, n, o, ...i) {
  return lt(e, [n & 255, o >>> 16 & 255, o >>> 8 & 255, o & 255], ...i);
}
const Zr = [
  ...P(65536),
  ...P(0),
  ...P(0),
  ...P(0),
  ...P(65536),
  ...P(0),
  ...P(0),
  ...P(0),
  ...P(1073741824)
];
function ai() {
  return lt(
    "ftyp",
    dn("isom"),
    P(512),
    dn("isom"),
    dn("iso2"),
    dn("avc1"),
    dn("mp41")
  );
}
function ii(e, n) {
  return We(
    "mvhd",
    0,
    0,
    P(0),
    P(0),
    P(e),
    P(n),
    P(65536),
    we(256),
    we(0),
    P(0),
    P(0),
    Zr,
    P(0),
    P(0),
    P(0),
    P(0),
    P(0),
    P(0),
    P(2)
    // next_track_ID
  );
}
function li(e, n, o) {
  return We(
    "tkhd",
    0,
    7,
    P(0),
    P(0),
    P(1),
    P(0),
    P(e),
    P(0),
    P(0),
    we(0),
    we(0),
    we(0),
    we(0),
    Zr,
    P(n * 65536),
    P(o * 65536)
  );
}
function si(e, n) {
  return We(
    "mdhd",
    0,
    0,
    P(0),
    P(0),
    P(e),
    P(n),
    we(21956),
    we(0)
    // language 'und', pre_defined
  );
}
function ci() {
  return We(
    "hdlr",
    0,
    0,
    P(0),
    dn("vide"),
    P(0),
    P(0),
    P(0),
    [...Array.from(new TextEncoder().encode("VideoHandler")), 0]
  );
}
function ui() {
  return We("vmhd", 0, 1, we(0), we(0), we(0), we(0));
}
function fi() {
  const e = We("url ", 0, 1), n = We("dref", 0, 0, P(1), e);
  return lt("dinf", n);
}
function di(e, n, o) {
  const i = lt("avcC", o);
  return lt(
    "avc1",
    An(0),
    An(0),
    An(0),
    An(0),
    An(0),
    An(0),
    we(1),
    // data_reference_index
    we(0),
    we(0),
    // pre_defined, reserved
    P(0),
    P(0),
    P(0),
    // pre_defined[3]
    we(e),
    we(n),
    P(4718592),
    P(4718592),
    // 72dpi h/v resolution
    P(0),
    we(1),
    // frame_count
    new Uint8Array(32),
    // compressorname
    we(24),
    // depth
    we(65535),
    // pre_defined -1
    i
  );
}
function pi(e, n) {
  const o = e.samples.length, i = We("stsd", 0, 0, P(1), di(e.width, e.height, e.avccDescription)), a = We("stts", 0, 0, P(1), P(o), P(1)), t = We("stsc", 0, 0, P(1), P(1), P(o), P(1)), c = We("stsz", 0, 0, P(0), P(o), e.samples.flatMap((m) => P(m.data.length))), p = We("stco", 0, 0, P(1), P(n)), u = [];
  e.samples.forEach((m, f) => {
    m.isKey && u.push(...P(f + 1));
  });
  const v = We("stss", 0, 0, P(u.length / 4), u);
  return lt("stbl", i, a, t, c, p, v);
}
function mi(e, n, o, i) {
  const a = lt("minf", ui(), fi(), pi(e, n)), t = lt("mdia", si(o, i), ci(), a), c = lt("trak", li(i, e.width, e.height), t);
  return lt("moov", ii(o, i), c);
}
function hi(e) {
  const n = e.fps, o = e.samples.length, i = ai(), a = i.length + 8, t = lt("mdat", ko(e.samples.map((p) => p.data))), c = mi(e, a, n, o);
  return ko([i, t, c]);
}
const jr = 51, pr = 30, ki = 6, Go = 6, gi = 6, vi = 12, bi = 1, mr = 2, mo = (e, n) => Math.max(n, Math.min(jr, e));
function wi(e) {
  return e.measuredBytes <= 0 ? e.qpFloor : mo(Math.round(e.probeQp + Go * Math.log2(e.measuredBytes / e.targetBytes)), e.qpFloor);
}
function _i(e) {
  let n = mo(e.initialQp ?? e.qpFloor, e.qpFloor);
  const o = e.loopClose, i = mo(n - (o?.keyframeQpOffset ?? 0), e.qpFloor), a = Math.min(e.totalFrames - 1, o?.frames ?? 0), t = e.totalFrames - a;
  let c = !1, p = 0, u = 0, v = 0, m = 0;
  const f = [];
  function y(k) {
    return k === 0 ? i : k < t ? n : Math.round(n + (i - n) * ((k - t + 1) / a));
  }
  function T(k) {
    let b = 0;
    for (let z = Math.max(t, u); z < e.totalFrames; z++)
      b += k * (2 ** ((n - y(z)) / Go) - 1);
    return b;
  }
  return {
    onChunk(k) {
      if (p += k, u++, (!o || u > 1) && (f.push(k), f.length > pr && f.shift()), v++, v < ki) return;
      v = 0;
      const b = Math.max(1, e.totalFrames - u), z = f.reduce((h, W) => h + W, 0) / f.length;
      c = p + z * b > e.hardCapBytes;
      let I;
      const Z = e.softCapBytes - p - T(z);
      if (Z > 0)
        I = Z / b;
      else {
        const h = e.hardCapBytes - p;
        if (h > 0)
          I = h / b;
        else {
          n = jr;
          return;
        }
      }
      const L = z === 0 ? -mr : Go * Math.log2(z / I);
      if (Math.abs(L) < mr) return;
      const B = Math.round(n + L), E = c ? vi : u < m ? 0 : gi, J = Math.max(n - bi, Math.min(n + E, B)), M = mo(J, e.qpFloor);
      M > n && (m = u + pr), n = M;
    },
    nextQp: (k) => o && k !== void 0 && !c ? y(k) : n
  };
}
function yi(e, n) {
  return Math.max(0, Math.min(Math.floor(e), Math.floor(n / 2)));
}
function Vo(e, n, o) {
  if (e < n) return { action: "probe", outputIndex: e };
  const i = e - n;
  if (i < o) return { action: "skip", snapshot: i === 0 };
  if (i < n) return { action: "encode", outputIndex: i - o };
  const a = i - n;
  return a < o ? { action: "blend", outputIndex: i - o, weight: (a + 1) / o } : { action: "done" };
}
const Rt = _o, jo = 2 * Rt, Qr = Math.round(1.5 * Rt), Kn = 18, hr = 30, kr = 9e7, xi = 1e8, Ei = 6, Ti = Math.round(0.5 * Rt), Si = 0.15;
function Jr(e) {
  return Math.max(1, Math.floor(_a().height / e));
}
function Ri(e) {
  return typeof e != "number" || !Number.isFinite(e) || e < 1 ? jo : Math.round(e);
}
let gr = null;
function vr(e, n, o) {
  const i = new OffscreenCanvas(e, n), a = i.getContext("2d"), t = a.createImageData(e, n), c = t.data;
  for (let p = 0; p < c.length; p += 4)
    c[p] = Math.random() * 256 | 0, c[p + 1] = Math.random() * 256 | 0, c[p + 2] = Math.random() * 256 | 0, c[p + 3] = 255;
  return a.putImageData(t, 0, 0), new VideoFrame(i, { timestamp: o });
}
function Mi() {
  return gr ??= (async () => {
    const e = [];
    let n = null, o = null, i = null;
    try {
      return n = new VideoEncoder({
        output: (a) => e.push(a.byteLength),
        error: () => {
        }
      }), n.configure({
        codec: "avc1.42001f",
        // Baseline 3.1 — adequate for the 320×180 probe
        width: 320,
        height: 180,
        framerate: 30,
        bitrateMode: "quantizer"
      }), o = vr(320, 180, 0), i = vr(320, 180, 33333), n.encode(o, { keyFrame: !0, avc: { quantizer: 10 } }), n.encode(i, { keyFrame: !0, avc: { quantizer: 51 } }), await n.flush(), e.length === 2 && e[0] > e[1] * 2;
    } catch {
      return !1;
    } finally {
      try {
        o?.close();
      } catch {
      }
      try {
        i?.close();
      } catch {
      }
      try {
        n?.close();
      } catch {
      }
    }
  })(), gr;
}
const Ci = 8, Ai = ["avc1.640034", "avc1.4D4034", "avc1.42E034"];
function Li(e, n, o, i = Rt) {
  switch (Vo(e, n, o).action) {
    case "probe":
      return { seconds: Math.ceil(n / i), pulse: !0 };
    case "skip":
    case "encode":
      return { seconds: Math.ceil((2 * n - e) / i), pulse: !1 };
    default:
      return { seconds: 0, pulse: !0 };
  }
}
function Fi(e) {
  return ArrayBuffer.isView(e) ? new Uint8Array(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength)) : new Uint8Array(e);
}
async function ea(e, n) {
  if (typeof VideoEncoder > "u") return null;
  for (const o of Ai)
    try {
      if ((await VideoEncoder.isConfigSupported({
        codec: o,
        width: e,
        height: n,
        framerate: Rt,
        bitrateMode: "quantizer"
      })).supported) return o;
    } catch {
    }
  return null;
}
async function Pi(e, n) {
  const o = Jr(n), [i, a] = await Promise.all([
    ea(e * o, n * o),
    Mi()
  ]);
  return i !== null && a;
}
function ta(e) {
  return e.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function na(e, n, o, i) {
  e.viewport(0, 0, n.width, n.height);
  let a = n.width, t = n.height, c = new Uint8Array(a * t * 4);
  if (e.bindFramebuffer(e.FRAMEBUFFER, null), e.readPixels(0, 0, a, t, e.RGBA, e.UNSIGNED_BYTE, c), !c.some((y) => y !== 0) && o) {
    a = i.width, t = i.height, c = new Uint8Array(a * t * 4);
    const y = e.createFramebuffer();
    e.bindFramebuffer(e.FRAMEBUFFER, y), e.framebufferTexture2D(
      e.FRAMEBUFFER,
      e.COLOR_ATTACHMENT0,
      e.TEXTURE_2D,
      o,
      0
    ), e.readPixels(0, 0, a, t, e.RGBA, e.UNSIGNED_BYTE, c), e.bindFramebuffer(e.FRAMEBUFFER, null), e.deleteFramebuffer(y);
    for (let T = 3; T < c.length; T += 4) c[T] = 255;
  }
  const p = document.createElement("canvas");
  p.width = a, p.height = t;
  const u = p.getContext("2d");
  if (!u) return null;
  const v = u.createImageData(a, t);
  for (let y = 0; y < t; y++) {
    const T = y * a * 4, k = (t - 1 - y) * a * 4;
    v.data.set(c.subarray(T, T + a * 4), k);
  }
  if (u.putImageData(v, 0, 0), a === n.width && t === n.height) return p;
  const m = document.createElement("canvas");
  m.width = n.width, m.height = n.height;
  const f = m.getContext("2d");
  return f ? (f.imageSmoothingEnabled = !1, f.drawImage(p, 0, 0, m.width, m.height), m) : null;
}
function Di(e, n, o, i, a) {
  const t = na(e, n, o, i);
  if (!t) {
    console.error("Failed to get 2D context for screenshot");
    return;
  }
  t.toBlob((c) => {
    if (!c) {
      console.error("Failed to create screenshot blob");
      return;
    }
    const p = URL.createObjectURL(c), u = document.createElement("a");
    u.href = p, u.download = a ? `${ta(a)}.png` : "screenshot.png", u.click(), URL.revokeObjectURL(p);
  }, "image/png");
}
function Ii(e, n, o, i, a, t) {
  let c = "idle", p = null, u = null, v = [], m = null, f = 0, y = jo, T = 0, k = null, b = 0, z = 0, I = 0, Z = 0, L = null, B = null, E = 0, J = !1, M = !1, h = null, W = Kn, G = 0;
  function ae(X) {
    X !== c && (c = X, o?.(X));
  }
  function le(X) {
    return {
      codec: X,
      // Record dims, not canvas dims — the composite path pads if they differ.
      width: b,
      height: z,
      framerate: Rt,
      bitrateMode: "quantizer",
      // per-frame QP via encode options; no bitrate target
      latencyMode: "realtime",
      // suppress B-frames → monotonic timestamps (muxer requires this)
      avc: { format: "avc" }
      // AVCC length-prefixed output + avcC description
    };
  }
  function oe() {
    G++;
    try {
      p?.close();
    } catch {
    }
    p = null, u = null, v = [], m = null, f = 0, E = 0, J = !1, M = !1, h = null, W = Kn, L = null, B = null;
  }
  function q() {
    oe(), ae("idle");
  }
  function Te(X) {
    if (n) {
      n(X, "mp4");
      return;
    }
    const F = URL.createObjectURL(X), Y = document.createElement("a");
    Y.href = F, Y.download = k ? `${ta(k)}.mp4` : "recording.mp4", Y.style.display = "none", document.body.appendChild(Y), Y.click(), setTimeout(() => {
      document.body.removeChild(Y), URL.revokeObjectURL(F);
    }, 1e3);
  }
  async function Ne() {
    if (!p) {
      q();
      return;
    }
    ae("finishing");
    const X = G;
    try {
      if (await p.flush(), X !== G) return;
      if (!m) throw new Error("No avcC description from encoder");
      const F = hi({
        // Record dims, not canvas dims — the composite path pads if they differ.
        width: b,
        height: z,
        fps: Rt,
        avccDescription: m,
        samples: v
      });
      Te(new Blob([F], { type: "video/mp4" }));
    } catch (F) {
      console.error("Recording finalize failed", F);
    } finally {
      X === G && (oe(), ae("idle"));
    }
  }
  async function D() {
    if (!p || !u) {
      q();
      return;
    }
    const X = G;
    try {
      if (await p.flush(), X !== G) return;
      p.close(), p = null, W = wi({
        measuredBytes: E,
        probeQp: hr,
        targetBytes: kr * y / (y + Si * T),
        qpFloor: Kn
      }), h = _i({
        totalFrames: y,
        softCapBytes: kr,
        hardCapBytes: xi,
        qpFloor: Kn,
        initialQp: W,
        loopClose: { frames: Ti, keyframeQpOffset: Ei }
      }), p = new VideoEncoder({
        output: (F, Y) => {
          !m && Y?.decoderConfig?.description && (m = Fi(Y.decoderConfig.description));
          const j = new Uint8Array(F.byteLength);
          F.copyTo(j), v.push({ data: j, isKey: F.type === "key" }), h?.onChunk(F.byteLength);
        },
        error: (F) => {
          console.error("VideoEncoder error (pass B)", F), q();
        }
      }), p.configure(le(u)), J = !1, M = !1;
    } catch (F) {
      console.error("Recording pass transition failed", F), q();
    }
  }
  async function U() {
    if (c !== "idle") return;
    const X = Jr(e.height);
    I = e.width * X, Z = e.height * X;
    const F = t?.() ?? { width: e.width, height: e.height };
    if (b = Math.max(Math.round(F.width), I), z = Math.max(Math.round(F.height), Z), u = await ea(b, z), !u) {
      console.warn("Recording unsupported: no compatible H.264 encoder");
      return;
    }
    if (b !== e.width || z !== e.height) {
      if (L = new OffscreenCanvas(b, z), B = L.getContext("2d", { alpha: !1 }), !B) {
        console.warn("Recording unsupported: no 2D context for letterbox compositing"), L = null, u = null;
        return;
      }
      B.imageSmoothingEnabled = !1, B.fillStyle = "#000", B.fillRect(0, 0, b, z);
    } else
      L = null, B = null;
    y = Ri(i?.()), T = yi(Qr, y), k = a?.() ?? null, v = [], m = null, f = 0, E = 0, J = !0, M = !1, h = null, W = Kn;
    try {
      p = new VideoEncoder({
        output: (Y) => {
          E += Y.byteLength;
        },
        error: (Y) => {
          console.error("VideoEncoder error (pass A)", Y), q();
        }
      }), p.configure(le(u));
    } catch (Y) {
      console.error("Recording unavailable: VideoEncoder setup failed at runtime", Y);
      try {
        p?.close();
      } catch {
      }
      p = null, u = null, L = null, B = null;
      return;
    }
    ae("recording");
  }
  function K() {
    if (c !== "recording" || !p || M) return null;
    const X = Vo(f, y, T);
    return X.action === "done" ? null : X;
  }
  function _() {
    const X = K();
    if (!X || !p) return;
    if (X.action === "skip") {
      f++;
      return;
    }
    const F = X.outputIndex, Y = Math.round(F * 1e6 / Rt), j = Math.round(1e6 / Rt);
    let ie = e;
    L && B && (B.drawImage(
      e,
      Math.round((b - I) / 2),
      Math.round((z - Z) / 2),
      I,
      Z
    ), ie = L);
    const se = new VideoFrame(ie, { timestamp: Y, duration: j });
    p.encode(se, {
      keyFrame: F === 0,
      avc: { quantizer: J ? hr : h?.nextQp(F) ?? W }
    }), se.close(), f++, J ? f >= y && (M = !0, D()) : Vo(f, y, T).action === "done" && Ne();
  }
  function $() {
    c === "recording" && q();
  }
  return {
    isRecording: () => c !== "idle",
    getStatus: () => c,
    isBackpressured: () => c === "recording" && !!p && p.encodeQueueSize > Ci,
    start: () => {
      U();
    },
    stop: $,
    tick: _,
    getFrameStep: K,
    // Finishing is past the schedule's end: the tail's pulsing 0.
    getCountdown: () => c === "idle" ? null : Li(f, y, T),
    destroy() {
      c !== "idle" && $(), oe();
    }
  };
}
const oa = [137, 80, 78, 71, 13, 10, 26, 10], pn = 4;
function Le(e) {
  throw new Error(`[sketch-engine] png: ${e}`);
}
const Bi = (() => {
  const e = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let o = n;
    for (let i = 0; i < 8; i++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
    e[n] = o >>> 0;
  }
  return e;
})();
function ra(e) {
  let n = 4294967295;
  for (let o = 0; o < e.length; o++) n = Bi[(n ^ e[o]) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function uo(e, n) {
  return (e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]) >>> 0;
}
function go(e, n, o) {
  e[n] = o >>> 24 & 255, e[n + 1] = o >>> 16 & 255, e[n + 2] = o >>> 8 & 255, e[n + 3] = o & 255;
}
function aa(e) {
  const n = new Uint8Array(e.reduce((i, a) => i + a.length, 0));
  let o = 0;
  for (const i of e)
    n.set(i, o), o += i.length;
  return n;
}
function Ao(e, n) {
  const o = new Uint8Array(12 + n.length);
  go(o, 0, n.length);
  for (let i = 0; i < 4; i++) o[4 + i] = e.charCodeAt(i);
  return o.set(n, 8), go(o, 8 + n.length, ra(o.subarray(4, 8 + n.length))), o;
}
async function Ui(e, n) {
  const o = new Blob([e]).stream().pipeThrough(n);
  return new Uint8Array(await new Response(o).arrayBuffer());
}
async function zi(e, n) {
  const o = new Blob(e).stream().pipeThrough(new DecompressionStream("deflate")).getReader(), i = [];
  let a = 0;
  for (; ; ) {
    let t;
    try {
      t = await o.read();
    } catch {
      await o.cancel().catch(() => {
      }), Le("corrupt image data");
    }
    if (t.done) break;
    a += t.value.byteLength, a > n && (await o.cancel().catch(() => {
    }), Le("image data is larger than its IHDR size allows")), i.push(t.value);
  }
  return aa(i);
}
async function Lo(e, n, o) {
  const i = n * pn;
  e.length !== i * o && Le(`expected ${i * o} bytes for ${n}x${o}, got ${e.length}`);
  const a = new Uint8Array(o * (i + 1));
  for (let c = 0; c < o; c++) a.set(e.subarray(c * i, (c + 1) * i), c * (i + 1) + 1);
  const t = new Uint8Array(13);
  return go(t, 0, n), go(t, 4, o), t[8] = 8, t[9] = 6, aa([
    new Uint8Array(oa),
    Ao("IHDR", t),
    Ao("IDAT", await Ui(a, new CompressionStream("deflate"))),
    Ao("IEND", new Uint8Array(0))
  ]);
}
class ia extends Error {
  width;
  height;
  constructor(n, o, i) {
    super(`[sketch-engine] png: image is ${n}x${o}, expected ${i.width}x${i.height}`), this.name = "PngSizeMismatchError", this.width = n, this.height = o;
  }
}
async function Oi(e, n) {
  (e.length < 8 || oa.some((y, T) => e[T] !== y)) && Le("bad signature");
  let o = 0, i = 0, a = !1, t = !1;
  const c = [];
  let p = 8;
  for (; p < e.length && !t; ) {
    p + 12 > e.length && Le("truncated chunk");
    const y = uo(e, p);
    p + 12 + y > e.length && Le("truncated chunk");
    const T = e.subarray(p + 4, p + 8 + y), k = String.fromCharCode(T[0], T[1], T[2], T[3]);
    ra(T) !== uo(e, p + 8 + y) && Le(`bad CRC on ${k}`);
    const b = T.subarray(4);
    if (a)
      k === "IDAT" ? c.push(b) : k === "IEND" && (t = !0);
    else {
      if ((k !== "IHDR" || y !== 13) && Le("missing IHDR"), o = uo(b, 0), i = uo(b, 4), (o === 0 || i === 0) && Le(`bad size ${o}x${i}`), b[8] !== 8 && Le(`unsupported bit depth ${b[8]}`), b[9] !== 6 && Le(`unsupported color type ${b[9]}`), (b[10] !== 0 || b[11] !== 0) && Le("unsupported compression/filter method"), b[12] !== 0 && Le("interlaced images are unsupported"), n && (o !== n.width || i !== n.height))
        throw new ia(o, i, n);
      a = !0;
    }
    p += 12 + y;
  }
  a || Le("missing IHDR"), c.length || Le("missing IDAT");
  const u = o * pn, v = i * (u + 1), m = await zi(c, v);
  m.length !== v && Le("image data has the wrong length");
  const f = new Uint8Array(i * u);
  for (let y = 0; y < i; y++) {
    const T = m[y * (u + 1)], k = y * (u + 1) + 1, b = y * u;
    if (T === 0) {
      f.set(m.subarray(k, k + u), b);
      continue;
    }
    const z = b - u;
    for (let I = 0; I < u; I++) {
      const Z = I >= pn ? f[b + I - pn] : 0, L = y > 0 ? f[z + I] : 0;
      let B;
      switch (T) {
        case 0:
          B = 0;
          break;
        case 1:
          B = Z;
          break;
        case 2:
          B = L;
          break;
        case 3:
          B = Z + L >> 1;
          break;
        case 4: {
          const E = I >= pn && y > 0 ? f[z + I - pn] : 0, J = Z + L - E, M = Math.abs(J - Z), h = Math.abs(J - L), W = Math.abs(J - E);
          B = M <= h && M <= W ? Z : h <= W ? L : E;
          break;
        }
        default:
          Le(`unknown filter type ${T}`);
      }
      f[b + I] = m[k + I] + B & 255;
    }
  }
  return { width: o, height: i, data: f };
}
function Pn(e, n, o) {
  const i = n * pn, a = new Uint8Array(e.length);
  for (let t = 0; t < o; t++) a.set(e.subarray(t * i, (t + 1) * i), (o - 1 - t) * i);
  return a;
}
function fo(e) {
  throw new Error(`[sketch-engine] state: ${e}`);
}
function Fo(e, n, o, i) {
  const a = new Uint8Array(o * i * 4);
  return e.bindFramebuffer(e.FRAMEBUFFER, n), e.readPixels(0, 0, o, i, e.RGBA, e.UNSIGNED_BYTE, a), e.bindFramebuffer(e.FRAMEBUFFER, null), a;
}
function Po(e, n, o, i, a) {
  const t = [
    [e.UNPACK_ALIGNMENT, 1],
    [e.UNPACK_FLIP_Y_WEBGL, !1],
    [e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1],
    [e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE]
  ], c = t.map(([p]) => e.getParameter(p));
  e.bindTexture(e.TEXTURE_2D, n);
  for (const [p, u] of t) e.pixelStorei(p, u);
  e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, o, i, e.RGBA, e.UNSIGNED_BYTE, a), t.forEach(([p, u], v) => {
    c[v] !== u && e.pixelStorei(p, c[v]);
  }), e.bindTexture(e.TEXTURE_2D, null);
}
async function Ni(e) {
  const { gl: n } = e, o = e.getSeed(), i = e.getFrame(), { width: a, height: t } = e.getSimSize(), c = Pn(Fo(n, e.getPaint().fbo, a, t), a, t), p = Pn(Fo(n, e.getMovement().fbo, a, t), a, t), u = Pn(Fo(n, e.getFeedback().fbo, a, t), a, t), [v, m, f] = await Promise.all([
    Lo(c, a, t),
    Lo(p, a, t),
    Lo(u, a, t)
  ]);
  return { seed: o, simWidth: a, simHeight: t, frame: i, paint: v, movement: m, state: f };
}
async function Hi(e, n) {
  const { frame: o } = n;
  (!Number.isSafeInteger(o) || o < 0) && fo(`frame must be a non-negative safe integer, got ${String(o)}`), e.isRecording() && fo("cannot restore while recording");
  const { width: i, height: a } = Sa(n.seed), t = async (T) => {
    try {
      return await Oi(n[T], { width: i, height: a });
    } catch (k) {
      throw k instanceof ia && fo(`${T} PNG is ${k.width}x${k.height}, seed "${n.seed}" needs ${i}x${a}`), k;
    }
  }, c = await t("paint"), p = await t("movement"), u = await t("state");
  e.isRecording() && fo("cannot restore while recording");
  const v = Pn(c.data, i, a), m = Pn(p.data, i, a), f = Pn(u.data, i, a), { gl: y } = e;
  e.setSeed(n.seed), Po(y, e.getPaint().texture, i, a, v), Po(y, e.getMovement().texture, i, a, m), Po(y, e.getFeedback().texture, i, a, f), e.setFrame(o), e.present();
}
function Xi(e, n, o) {
  return `${n ? `${e}_${n}` : e}_f${o}`;
}
function Gi(e, n, o, i, a = !1) {
  const t = o.getBoundingClientRect(), { width: c, height: p } = i;
  return a ? {
    x: c * ((n - t.top) / t.height),
    y: p * ((e - t.left) / t.width)
  } : {
    x: (e - t.left) * (c / t.width),
    y: p - (n - t.top) * (p / t.height)
  };
}
const la = 4;
function Vi(e, n, o, i, a = !1) {
  if (Math.hypot(n.x - e.x, n.y - e.y) < la) return null;
  a && (n = Wi(e, n));
  const t = n.x - e.x, c = n.y - e.y, p = Math.hypot(t, c), u = (b) => Math.min(Math.max(b, 0), o), v = (b) => Math.min(Math.max(b, 0), i), m = {
    x0: Math.min(e.x, n.x),
    y0: Math.min(e.y, n.y),
    x1: Math.max(e.x, n.x),
    y1: Math.max(e.y, n.y)
  }, f = u(m.x0), y = u(m.x1), T = v(m.y0), k = v(m.y1);
  return y - f < 1 || k - T < 1 ? null : { x0: f, y0: T, x1: y, y1: k, flowDir: [t / p, c / p], unclamped: m };
}
function Wi(e, n) {
  const o = n.x - e.x, i = n.y - e.y, a = Math.max(Math.abs(o), Math.abs(i));
  return { x: e.x + (o < 0 ? -a : a), y: e.y + (i > 0 ? a : -a) };
}
function Yi(e, n = 2) {
  const o = 1e3 / e;
  let i = -1 / 0;
  return {
    shouldRender(a) {
      return a < i - n ? !1 : (i = a - i > o ? a + o : i + o, !0);
    },
    reset() {
      i = -1 / 0;
    }
  };
}
function qi() {
  const e = globalThis.navigator?.deviceMemory;
  return typeof e == "number" ? e >= 8 : typeof globalThis.matchMedia != "function" ? !1 : !globalThis.matchMedia("(any-pointer: coarse)").matches;
}
function $i() {
  return qi() ? 3 : 1;
}
function Ki(e, n) {
  const { gl: o } = e, i = [], a = [], t = [];
  let c = null, p = 0, u = 0, v = !1;
  const m = () => n;
  function f() {
    let L = !1;
    for (let B = 0; B < 8; B++) {
      const E = o.getError();
      if (E === o.OUT_OF_MEMORY) L = !0;
      else if (E === o.NO_ERROR) break;
    }
    return L;
  }
  function y() {
    const L = t.pop();
    if (L) return L;
    const { width: B, height: E } = e.getSimSize();
    p = B, u = E;
    const J = { paint: Qn(o, B, E), movement: Qn(o, B, E) };
    return o.bindFramebuffer(o.FRAMEBUFFER, null), o.bindTexture(o.TEXTURE_2D, null), f() ? (t.push(J), k(), v = !0, e.onOutOfMemory(), null) : J;
  }
  function T() {
    for (const L of t.splice(0))
      for (const B of [L.paint, L.movement])
        o.deleteTexture(B.texture), o.deleteFramebuffer(B.fbo);
  }
  function k() {
    t.push(...i.splice(0), ...a.splice(0)), T();
  }
  function b(L, B) {
    o.bindFramebuffer(o.READ_FRAMEBUFFER, L), o.bindFramebuffer(o.DRAW_FRAMEBUFFER, B), o.blitFramebuffer(0, 0, p, u, 0, 0, p, u, o.COLOR_BUFFER_BIT, o.NEAREST);
  }
  function z(L) {
    b(e.getPaintFbo(), L.paint.fbo), b(e.getMovementFbo(), L.movement.fbo), o.bindFramebuffer(o.FRAMEBUFFER, null);
  }
  function I(L) {
    b(L.paint.fbo, e.getPaintFbo()), b(L.movement.fbo, e.getMovementFbo()), o.bindFramebuffer(o.FRAMEBUFFER, null);
  }
  function Z(L, B) {
    if (c || L.length === 0) return !1;
    const E = y();
    if (!E) return !1;
    const J = L.pop();
    return z(E), I(J), B.push(E), t.push(J), !0;
  }
  return {
    beforeWrite() {
      c || v || (c = y(), c && z(c));
    },
    commit() {
      if (!c) return !1;
      i.push(c), c = null, t.push(...a.splice(0));
      const L = m();
      for (; i.length > L; ) t.push(i.shift());
      return !0;
    },
    revert() {
      c && (I(c), t.push(c), c = null);
    },
    undo: () => Z(i, a),
    redo: () => Z(a, i),
    canUndo: () => i.length > 0,
    canRedo: () => a.length > 0,
    limit: m,
    release: k,
    clear() {
      v = !1, t.push(...i.splice(0), ...a.splice(0)), c && t.push(c), c = null;
      const { width: L, height: B } = e.getSimSize();
      (L !== p || B !== u) && T();
    },
    destroy() {
      this.clear(), T();
    }
  };
}
const Zi = 1, Zn = 60 / _o, br = 1.1, ji = 1, Qi = 30 * _o, Ji = 10.123, el = 1, tl = 0.33, nl = 3, ol = 0.99, rl = 3.3, al = 0.2, il = 0.2, ll = 1;
function Wo(e, n, o) {
  const i = e.createTexture();
  return e.bindTexture(e.TEXTURE_2D, i), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, n, o, 0, e.RGBA, e.UNSIGNED_BYTE, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), i;
}
function vt(e, n, o) {
  const i = Wo(e, n, o), a = e.createFramebuffer();
  return e.bindFramebuffer(e.FRAMEBUFFER, a), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, i, 0), { texture: i, fbo: a };
}
function sl(e, n) {
  const o = new Uint8Array(n * n * 4), i = Math.round($r(e)[0] * 255);
  for (let a = 0; a < n; a++) {
    const t = n - 1 - a, c = e === "solidCycle" ? Math.floor(t / n * 65535 + 0.5) : 0;
    for (let p = 0; p < n; p++) {
      const u = (a * n + p) * 4;
      o[u] = i, o[u + 1] = c >> 8, o[u + 2] = c & 255, o[u + 3] = 255;
    }
  }
  return o;
}
function Ln() {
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
function Fs(e) {
  const { canvas: n, onFpsUpdate: o, onRecordingStop: i } = e, a = n.getContext("webgl2", {
    // Not preserved: on tile GPUs a preserved buffer costs an output-sized copy
    // per present. Everything that reads the canvas does it in the task that
    // drew it: the recorder's tick() right after render()'s present, and
    // captureThumbnail/captureScreenshot present first.
    preserveDrawingBuffer: !1,
    antialias: !1,
    // Nothing depth-tests; skip the output-sized depth buffer.
    depth: !1
  });
  if (!a) throw new Error("WebGL2 not supported");
  const t = a, c = [t.COLOR_ATTACHMENT0], p = [t.COLOR];
  let u = !1;
  const v = (l) => {
    l.preventDefault(), u = !0, Qt = !1, cancelAnimationFrame(xt), Re.clear(), rt.emit(), e.onContextLost?.();
  };
  n.addEventListener("webglcontextlost", v);
  let m = e.seed ?? Vr(), f = No(m), y = f.canvasScale, T = e.disableWarpFx ?? !0;
  const k = () => 1440 * y, b = () => 1080 * y, z = () => ({ width: k(), height: b() }), I = () => n.width, Z = () => n.height, L = () => ({ width: I(), height: Z() }), B = () => wa(y, !T);
  n.width = k() * B(), n.height = b() * B(), t.viewport(0, 0, k(), b()), n.style.imageRendering = "-moz-crisp-edges", n.style.imageRendering = "pixelated", n.style.touchAction = "none", n.style.display = "block";
  const E = fn(t, Ia, Ba);
  if (!E) throw new Error("Failed to create main shader program");
  const J = {
    position: t.getAttribLocation(E, "a_position"),
    texCoord: t.getAttribLocation(E, "a_texCoord")
  }, M = {
    targetFps: t.getUniformLocation(E, "u_targetFps"),
    brushFrameCount: t.getUniformLocation(E, "u_brushFrameCount"),
    brushTime: t.getUniformLocation(E, "u_brushTime"),
    brushLoopFrames: t.getUniformLocation(E, "u_brushLoopFrames"),
    brushBlockTime: t.getUniformLocation(E, "u_brushBlockTime"),
    texture: t.getUniformLocation(E, "u_texture"),
    resolution: t.getUniformLocation(E, "u_resolution"),
    staticLoopPhase: t.getUniformLocation(E, "u_staticLoopPhase"),
    steppedHuePhase: t.getUniformLocation(E, "u_steppedHuePhase"),
    staticCyclesBlank: t.getUniformLocation(E, "u_staticCyclesBlank"),
    staticCyclesBlock: t.getUniformLocation(E, "u_staticCyclesBlock"),
    staticCyclesEdge: t.getUniformLocation(E, "u_staticCyclesEdge"),
    pixelRatio: t.getUniformLocation(E, "u_pixelDensity"),
    chunkType: t.getUniformLocation(E, "u_chunkType"),
    checkerScale: t.getUniformLocation(E, "u_checkerScale"),
    moveSpeed: t.getUniformLocation(E, "u_moveSpeed"),
    resetEdgeThreshold: t.getUniformLocation(E, "u_resetEdgeThreshold"),
    staticResetThreshold: t.getUniformLocation(E, "u_staticResetThreshold"),
    extraMoveStutterScale: t.getUniformLocation(E, "u_extraMoveStutterScale"),
    extraMoveStutterThreshold: t.getUniformLocation(E, "u_extraMoveStutterThreshold"),
    extraFallStutterScale: t.getUniformLocation(E, "u_extraFallStutterScale"),
    extraFallStutterThreshold: t.getUniformLocation(E, "u_extraFallStutterThreshold"),
    fallWaterfallMult: t.getUniformLocation(E, "u_fallWaterfallMult"),
    seedOffset: t.getUniformLocation(E, "u_seedOffset"),
    ribbonDirtThreshold: t.getUniformLocation(E, "u_ribbonDirtThreshold"),
    dirtNoiseScale: t.getUniformLocation(E, "u_dirtNoiseScale"),
    useColorCycle: t.getUniformLocation(E, "u_useColorCycle"),
    blankStaticScale: t.getUniformLocation(E, "u_blankStaticScale"),
    blankStaticThreshold: t.getUniformLocation(E, "u_blankStaticThreshold"),
    blankStaticTimeMult: t.getUniformLocation(E, "u_blankStaticTimeMult"),
    gradientBlockPattern: t.getUniformLocation(E, "u_gradientBlockPattern"),
    noiseMultiplier: t.getUniformLocation(E, "u_noiseMultiplier"),
    bgStyle: t.getUniformLocation(E, "u_bgStyle"),
    staticColor1: t.getUniformLocation(E, "u_staticColor1"),
    staticColor2: t.getUniformLocation(E, "u_staticColor2"),
    staticColor3: t.getUniformLocation(E, "u_staticColor3"),
    globalFreeze: t.getUniformLocation(E, "u_globalFreeze"),
    noiseFreeze: t.getUniformLocation(E, "u_noiseFreeze"),
    resolvedTexture: t.getUniformLocation(E, "u_resolvedTexture"),
    movementTexture: t.getUniformLocation(E, "u_movementTexture"),
    paintTexture: t.getUniformLocation(E, "u_paintTexture")
  }, h = fn(t, $n, Na);
  if (!h) throw new Error("Failed to create resolve program");
  const W = {
    position: t.getAttribLocation(h, "a_position"),
    texCoord: t.getAttribLocation(h, "a_texCoord")
  }, G = {
    texture: t.getUniformLocation(h, "u_texture"),
    useColorCycle: t.getUniformLocation(h, "u_useColorCycle"),
    cycleHue: t.getUniformLocation(h, "u_cycleHue"),
    cycleHueSmooth: t.getUniformLocation(h, "u_cycleHueSmooth"),
    staticColor1: t.getUniformLocation(h, "u_staticColor1"),
    staticColor2: t.getUniformLocation(h, "u_staticColor2"),
    staticColor3: t.getUniformLocation(h, "u_staticColor3"),
    blankColorMult: t.getUniformLocation(h, "u_blankColorMult")
  }, ae = fn(t, $n, Oa);
  if (!ae) throw new Error("Failed to create display program");
  const le = {
    position: t.getAttribLocation(ae, "a_position"),
    texCoord: t.getAttribLocation(ae, "a_texCoord")
  }, oe = {
    texture: t.getUniformLocation(ae, "u_texture"),
    crtEnabled: t.getUniformLocation(ae, "u_crtEnabled"),
    bloomEnabled: t.getUniformLocation(ae, "u_bloomEnabled"),
    bloomTex: t.getUniformLocation(ae, "u_bloomTex"),
    bloomIntensity: t.getUniformLocation(ae, "u_bloomIntensity"),
    bloomEdgeFade: t.getUniformLocation(ae, "u_bloomEdgeFade"),
    viewZoom: t.getUniformLocation(ae, "u_viewZoom"),
    viewCenter: t.getUniformLocation(ae, "u_viewCenter")
  };
  let q = !e.disableBloom;
  const Te = 0.25, Ne = 0.225, D = 1.25, U = 4, K = 0.015;
  let _ = null, $ = !1;
  const X = () => Xi(m, _, ft), F = 32, Y = 10, j = 100, ie = 100, se = 1e-4;
  let O = 1, Q = 0.5, V = 0.5, Fe = -1;
  const Ye = Ln();
  function Be() {
    const l = 0.5 / O, x = Y / k(), w = Y / b();
    Q = Math.min(1 - x + l, Math.max(x - l, Q)), V = Math.min(1 - w + l, Math.max(w - l, V));
  }
  function pe() {
    Be(), bn(), Ye.emit();
  }
  function _e(l) {
    const x = Fe < 0 ? 0 : Math.min(ie, l - Fe);
    if (Fe = l, O !== 1 || Ee !== null || Q === 0.5 && V === 0.5) return;
    const w = 1 - Math.exp(-x / j);
    Q += (0.5 - Q) * w, V += (0.5 - V) * w, Math.abs(Q - 0.5) < se && (Q = 0.5), Math.abs(V - 0.5) < se && (V = 0.5), pe();
  }
  const Pe = 5.5;
  function Se(l, x) {
    if (T) return [l / k(), x / b()];
    const w = l / k() * 2 - 1, A = x / b() * 2 - 1, H = A / Pe, ne = w / Pe;
    return [(w + w * H * H) * 0.5 + 0.5, (A + A * ne * ne) * 0.5 + 0.5];
  }
  function ve(l, x) {
    const [w, A] = Se(l, x);
    return [
      (Q + (w - 0.5) / O) * k(),
      (V + (A - 0.5) / O) * b()
    ];
  }
  const ce = fn(t, $n, Ha);
  if (!ce) throw new Error("Failed to create bloom downsample program");
  const Ue = {
    position: t.getAttribLocation(ce, "a_position"),
    texCoord: t.getAttribLocation(ce, "a_texCoord")
  }, ye = {
    texture: t.getUniformLocation(ce, "u_texture"),
    texelSize: t.getUniformLocation(ce, "u_texelSize"),
    prefilter: t.getUniformLocation(ce, "u_prefilter"),
    threshold: t.getUniformLocation(ce, "u_threshold"),
    lumaWeight: t.getUniformLocation(ce, "u_lumaWeight")
  }, De = fn(t, $n, Xa);
  if (!De) throw new Error("Failed to create bloom upsample program");
  const st = {
    position: t.getAttribLocation(De, "a_position"),
    texCoord: t.getAttribLocation(De, "a_texCoord")
  }, $t = {
    texture: t.getUniformLocation(De, "u_texture"),
    texelSize: t.getUniformLocation(De, "u_texelSize"),
    radius: t.getUniformLocation(De, "u_radius")
  }, ze = fn(t, $n, Ga);
  if (!ze) throw new Error("Failed to create crossfade program");
  const Jn = {
    position: t.getAttribLocation(ze, "a_position"),
    texCoord: t.getAttribLocation(ze, "a_texCoord")
  }, qe = {
    texture: t.getUniformLocation(ze, "u_texture"),
    held: t.getUniformLocation(ze, "u_held"),
    weight: t.getUniformLocation(ze, "u_weight")
  };
  t.useProgram(E), t.uniform1i(M.texture, 0), t.uniform1i(M.movementTexture, 1), t.uniform1i(M.paintTexture, 4), t.uniform1i(M.resolvedTexture, 5), t.useProgram(h), t.uniform1i(G.texture, 0), t.useProgram(ae), t.uniform1i(oe.texture, 0), t.uniform1i(oe.bloomTex, 2), t.useProgram(ce), t.uniform1i(ye.texture, 0), t.useProgram(De), t.uniform1i($t.texture, 0), t.useProgram(ze), t.uniform1i(qe.texture, 0), t.uniform1i(qe.held, 3);
  const He = t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER, He), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
    -1,
    -1,
    1,
    -1,
    -1,
    1,
    1,
    1
  ]), t.STATIC_DRAW);
  const Ct = t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER, Ct), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
    0,
    0,
    1,
    0,
    0,
    1,
    1,
    1
  ]), t.STATIC_DRAW);
  const ct = [null, null], $e = [null, null];
  for (let l = 0; l < 2; l++) {
    const { texture: x, fbo: w } = vt(t, k(), b());
    ct[l] = x, $e[l] = w;
  }
  let ut = 0, Ie = vt(t, k(), b()), et = [], bt = 0, wt = null, _t = null;
  function Dn() {
    mn(), !(Qr <= 0) && (et = [vt(t, k(), b()), vt(t, k(), b())], bt = 0, wt = vt(t, k(), b()), _t = vt(t, k(), b()));
  }
  function mn() {
    const l = [...et, wt, _t];
    for (const x of l)
      x && (t.deleteTexture(x.texture), t.deleteFramebuffer(x.fbo));
    et = [], wt = null, _t = null;
  }
  const In = 7;
  let be = [];
  function eo(l, x) {
    const w = t.createTexture();
    t.bindTexture(t.TEXTURE_2D, w), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, l, x, 0, t.RGBA, t.UNSIGNED_BYTE, null), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const A = t.createFramebuffer();
    return t.bindFramebuffer(t.FRAMEBUFFER, A), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, w, 0), { texture: w, fbo: A, w: l, h: x };
  }
  function Bn() {
    for (const A of be)
      t.deleteTexture(A.texture), t.deleteFramebuffer(A.fbo);
    be = [];
    let l = Math.max(1, k() >> 2), x = Math.max(1, b() >> 2);
    const w = Math.min(In, U);
    for (let A = 0; A < w && (be.push(eo(l, x)), !(l === 1 && x === 1)); A++)
      l = Math.max(1, l >> 1), x = Math.max(1, x >> 1);
  }
  Bn();
  const te = Qa(t, k(), b()), Un = Math.max(0, Math.floor(e.historyLimit ?? $i())) || 0, Re = Ki({
    gl: t,
    getSimSize: () => z(),
    getPaintFbo: () => te.getPaintFbo(),
    getMovementFbo: () => te.getMovementFbo(),
    onOutOfMemory: () => rt.emit()
  }, Un), zn = typeof document < "u" && typeof document.addEventListener == "function" ? document : null, yt = () => {
    zn?.visibilityState === "hidden" && (Re.release(), rt.emit());
  };
  zn?.addEventListener("visibilitychange", yt);
  const At = () => !u && !Jt;
  function On() {
    ge.isRecording() && ge.stop(), Kt();
    for (let l = 0; l < 2; l++) {
      t.deleteTexture(ct[l]), t.deleteFramebuffer($e[l]);
      const { texture: x, fbo: w } = vt(t, k(), b());
      ct[l] = x, $e[l] = w;
    }
    t.deleteTexture(Ie.texture), t.deleteFramebuffer(Ie.fbo), Ie = vt(t, k(), b()), Bn(), te.resize(k(), b());
  }
  function Kt() {
    n.width = k() * B(), n.height = b() * B(), pt = !0, t.viewport(0, 0, k(), b());
  }
  function hn(l) {
    l !== y && (y = l, On());
  }
  let ft = 0, dt = 0, Lt = 0, Zt = 0, kn = 0, jt = 0, Ft = !1, Ke = !1, gn = !1;
  const xe = () => Ft || Ke;
  let pt = !0, mt = !0, vn = !0, Qt = !1, xt = 0, Pt = -1;
  const Oe = _o, Nn = Yi(Oe), to = 2;
  let Et = 0;
  const bn = () => {
    Et = 0;
  };
  let Ce = "flow", Dt = "down", It = f.defaultWaterfallMode, Bt = null;
  function tt(l) {
    return Zo(Ce) && Mt(Ce) !== Mt(l.mode);
  }
  let Jt = !1, Ut = 0, ht = 0;
  const wn = la, Ze = 0.35;
  let je = 0, zt = 0, Ee = null, _n = null, yn = !1;
  const kt = ri(() => Gn());
  function nt(l) {
    kt.setSource(l);
  }
  function Ae() {
    return oi(Ce, te.getBrushShape(), kt.getSource());
  }
  function no() {
    return !Ee || !_n || xe() ? null : Vi(Ee, _n, k(), b(), yn);
  }
  let Ot = 0;
  function en(l) {
    const x = so(), w = Ot;
    return Ot = x, {
      waterfallVariant: It,
      flowDir: l,
      cyclePhase: x,
      cyclePhaseFrom: w,
      liveSrc: kt.getSource() ?? void 0,
      pairedMovement: Bt ?? void 0
    };
  }
  function Hn(l) {
    nt({ ...l, ...ni(te.getBrushShape(), te.getFuzzyEdges(), te.getRectOval()) });
  }
  const Qe = () => f.cycleColorHueBaseSpeed === $o;
  function Tt() {
    const l = f.cycleColorHueBaseSpeed;
    return Qe() ? l : l * Zn;
  }
  function tn() {
    const l = Tt(), x = Math.max(1, Math.round(1 / (Oo * Zn)));
    if (l > 0)
      for (let w = x; w <= Qi; w++) {
        const A = w * l;
        if (Math.abs(A - Math.round(A)) < 1e-3) return w;
      }
    return jo;
  }
  function xn() {
    return tn() * ji;
  }
  function oo(l, x) {
    return Math.max(1, Math.round(l * x / Oe));
  }
  function ro() {
    const l = tn(), x = (w) => oo(l, w);
    return {
      blank: x(Ji),
      block: x(br),
      edge: x(el)
    };
  }
  const Xn = Ln(), Gn = () => Xn.emit({ globalFreeze: Ft, liveArmed: kt.getSource() !== null }), ot = Ln(), Eo = () => ot.emit(), rt = Ln(), nn = Ln(), En = Ln();
  let gt = null;
  const ge = Ii(
    n,
    i,
    (l) => {
      l === "recording" ? Dn() : l === "idle" && mn(), bn(), nn.emit(l);
    },
    xn,
    X,
    L
  );
  te.generateBrushSizeOptions();
  function ao(l) {
    m = l, f = No(m), hn(f.canvasScale), pt = !0, mt = !0, vn = !0, te.generateBrushSizeOptions();
  }
  function To() {
    for (let l = 0; l < 2; l++)
      t.bindFramebuffer(t.FRAMEBUFFER, $e[l]), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT);
    t.bindFramebuffer(t.FRAMEBUFFER, null);
  }
  function io(l) {
    ft = Lt = Zt = l, dt = l / Oe;
  }
  function lo() {
    te.clearAll(), It = f.defaultWaterfallMode, io(0), Jt = !1, Ee = null, nt(null);
  }
  function Vn() {
    const l = f.palette;
    t.uniform1f(M.targetFps, Oe), t.uniform2f(M.resolution, k(), b()), t.uniform1f(M.pixelRatio, Zi), t.uniform3f(M.seedOffset, f.shaderOffset[0], f.shaderOffset[1], f.shaderOffset[2]), t.uniform1i(M.chunkType, Pa.indexOf(f.chunkType)), t.uniform1f(M.checkerScale, f.checkerScale), t.uniform1f(M.moveSpeed, f.moveSpeed * f.moveSpeedMult * Zn), t.uniform1f(M.resetEdgeThreshold, 1 - Math.pow(1 - f.resetEdgeThreshold, Zn)), t.uniform1f(M.staticResetThreshold, tl), t.uniform1f(M.ribbonDirtThreshold, ol), t.uniform1i(M.useColorCycle, l.useColorCycle ? 1 : 0), t.uniform1f(M.blankStaticThreshold, f.blankStaticThreshold), t.uniform1i(M.gradientBlockPattern, f.gradientBlockPattern), t.uniform1ui(M.noiseMultiplier, f.noiseMultiplier), t.uniform1f(M.blankStaticTimeMult, rl);
    const x = ro();
    t.uniform1f(M.staticCyclesBlank, x.blank), t.uniform1f(M.staticCyclesBlock, x.block), t.uniform1f(M.staticCyclesEdge, x.edge);
    const w = xn();
    t.uniform1f(M.brushLoopFrames, w), t.uniform1i(M.bgStyle, Fa.indexOf(f.backgroundStyle)), t.uniform3f(M.staticColor1, l.colors[0][0], l.colors[0][1], l.colors[0][2]), t.uniform3f(M.staticColor2, l.colors[1][0], l.colors[1][1], l.colors[1][2]), t.uniform3f(M.staticColor3, l.colors[2][0], l.colors[2][1], l.colors[2][2]), t.uniform2f(M.extraFallStutterScale, f.extraFallStutterScale[0], f.extraFallStutterScale[1]), t.uniform2f(M.extraMoveStutterScale, f.extraMoveStutterScale[0], f.extraMoveStutterScale[1]), t.uniform1f(M.extraFallStutterThreshold, al), t.uniform1f(M.extraMoveStutterThreshold, il), t.uniform1f(M.fallWaterfallMult, ll), t.uniform2f(M.dirtNoiseScale, f.dirtNoiseScale[0], f.dirtNoiseScale[1]), t.uniform2f(M.blankStaticScale, f.blankStaticScale[0], f.blankStaticScale[1]);
  }
  function Tn() {
    const l = tn(), x = Zt % l / l, w = Lt % l, A = w / l, H = Qe() ? 1 : Math.max(1, Math.round(nl / Zn)), ne = Math.max(1, Math.round(l / H)), r = Math.floor(w * ne / l) / ne;
    return { loopFrames: l, rawPhase: x, hueRawPhase: A, steppedHuePhase: r };
  }
  function on(l, x) {
    const w = Tt(), A = Math.max(1, Math.round(w * l));
    return x * A;
  }
  function rn(l) {
    return { stepped: on(l.loopFrames, l.steppedHuePhase), smooth: on(l.loopFrames, l.hueRawPhase) };
  }
  function so() {
    const l = rn(Tn()).smooth;
    return l - Math.floor(l);
  }
  function at(l) {
    t.bindBuffer(t.ARRAY_BUFFER, He), t.enableVertexAttribArray(l.position), t.vertexAttribPointer(l.position, 2, t.FLOAT, !1, 0, 0), t.bindBuffer(t.ARRAY_BUFFER, Ct), t.enableVertexAttribArray(l.texCoord), t.vertexAttribPointer(l.texCoord, 2, t.FLOAT, !1, 0, 0);
  }
  function an() {
    const l = f.palette;
    t.uniform1i(G.useColorCycle, l.useColorCycle ? 1 : 0), t.uniform3f(G.staticColor1, l.colors[0][0], l.colors[0][1], l.colors[0][2]), t.uniform3f(G.staticColor2, l.colors[1][0], l.colors[1][1], l.colors[1][2]), t.uniform3f(G.staticColor3, l.colors[2][0], l.colors[2][1], l.colors[2][2]), t.uniform3f(G.blankColorMult, Ro[0], Ro[1], Ro[2]), vn = !1;
  }
  function Wn(l, x, w) {
    t.bindFramebuffer(t.FRAMEBUFFER, x), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, k(), b()), t.useProgram(h), vn && an(), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, l), t.uniform1f(G.cycleHue, w.stepped), t.uniform1f(G.cycleHueSmooth, w.smooth), at(W), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  }
  function Nt(l) {
    const x = Math.min(Math.max(1, U), be.length);
    t.disable(t.BLEND), t.useProgram(ce), at(Ue);
    const w = f.globalBloomMult === 1 ? 0.2 : 0.4;
    t.uniform1f(ye.threshold, Te), t.uniform1f(ye.lumaWeight, w);
    for (let A = 0; A < x; A++) {
      const H = be[A], ne = A === 0 ? l : be[A - 1].texture, r = A === 0 ? k() : be[A - 1].w, s = A === 0 ? b() : be[A - 1].h;
      t.bindFramebuffer(t.FRAMEBUFFER, H.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, H.w, H.h), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, ne), t.uniform2f(ye.texelSize, 1 / r, 1 / s), t.uniform1f(ye.prefilter, A === 0 ? 1 : 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    }
    t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE), t.useProgram(De), at(st), t.uniform1f($t.radius, D);
    for (let A = x - 1; A > 0; A--) {
      const H = be[A], ne = be[A - 1];
      t.bindFramebuffer(t.FRAMEBUFFER, ne.fbo), t.viewport(0, 0, ne.w, ne.h), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, H.texture), t.uniform2f($t.texelSize, 1 / H.w, 1 / H.h), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    }
    t.disable(t.BLEND), t.viewport(0, 0, I(), Z());
  }
  function So(l) {
    t.bindFramebuffer(t.FRAMEBUFFER, null), t.invalidateFramebuffer(t.FRAMEBUFFER, p), t.viewport(0, 0, I(), Z()), t.useProgram(ae), mt && (t.uniform1f(oe.crtEnabled, T ? 0 : 1), t.uniform1f(oe.bloomEnabled, q ? 1 : 0), t.uniform1f(oe.bloomIntensity, Ne * f.globalBloomMult), t.uniform1f(oe.bloomEdgeFade, K), mt = !1), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, l), q && be.length > 0 && (t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, be[0].texture)), t.uniform1f(oe.viewZoom, O), t.uniform2f(oe.viewCenter, Q, V), at(le), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  }
  function Sn(l, x) {
    return l?.action !== "blend" || !_t || !wt ? Ie.texture : (Wn(et[bt].texture, wt.fbo, x), t.bindFramebuffer(t.FRAMEBUFFER, _t.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, k(), b()), t.disable(t.BLEND), t.useProgram(ze), t.uniform1f(qe.weight, l.weight), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, Ie.texture), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, wt.texture), at(Jn), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), _t.texture);
  }
  function Rn(l, x, w = null) {
    Wn(ct[l], Ie.fbo, x);
    const A = Sn(w, x);
    q && Nt(A), So(A);
  }
  function St() {
    Rn(ut, rn(Tn()));
  }
  function Yn(l, x) {
    if (ge.isRecording() || u) return null;
    if (l.length === 0) return [];
    const w = Math.min(k(), b(), Math.max(1, Math.round(x) || 1)), A = t.getParameter(t.FRAMEBUFFER_BINDING), H = t.getParameter(t.VIEWPORT), ne = t.getParameter(t.ACTIVE_TEXTURE), r = t.getParameter(t.CURRENT_PROGRAM), s = Math.floor((k() - w) / 2), d = Math.floor((b() - w) / 2);
    t.activeTexture(t.TEXTURE0);
    const g = Wo(t, 1, 1), R = Wo(t, k(), b()), C = vt(t, s + w, d + w), N = l.length * w, re = vt(t, N, w), ee = new Uint8Array(N * w * 4), Me = [];
    try {
      t.useProgram(h), an(), t.useProgram(E), Vn(), pt = !1, t.uniform1f(M.staticLoopPhase, 0), t.uniform1f(M.steppedHuePhase, 0), t.uniform1f(M.globalFreeze, 0), t.uniform1f(M.noiseFreeze, 0), t.enable(t.SCISSOR_TEST);
      for (let me = 0; me < l.length; me++)
        t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, R), t.texSubImage2D(t.TEXTURE_2D, 0, s, d, w, w, t.RGBA, t.UNSIGNED_BYTE, sl(l[me], w)), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, g), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, g), t.bindFramebuffer(t.FRAMEBUFFER, C.fbo), t.viewport(0, 0, k(), b()), t.scissor(s, d, w, w), t.useProgram(E), at(J), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), t.bindFramebuffer(t.FRAMEBUFFER, re.fbo), t.viewport(me * w - s, -d, s + w, d + w), t.scissor(me * w, 0, w, w), t.useProgram(h), t.bindTexture(t.TEXTURE_2D, C.texture), t.uniform1f(G.cycleHue, 0), t.uniform1f(G.cycleHueSmooth, 0), at(W), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
      t.readPixels(0, 0, N, w, t.RGBA, t.UNSIGNED_BYTE, ee);
      const ke = w * 4;
      for (let me = 0; me < l.length; me++) {
        const de = new Uint8ClampedArray(w * ke);
        for (let Je = 0; Je < w; Je++) {
          const rr = (Je * N + me * w) * 4;
          de.set(ee.subarray(rr, rr + ke), (w - 1 - Je) * ke);
        }
        Me.push({ mode: l[me], width: w, height: w, data: de });
      }
    } finally {
      t.disable(t.SCISSOR_TEST);
      for (const ke of [g, R, C.texture, re.texture]) t.deleteTexture(ke);
      t.deleteFramebuffer(C.fbo), t.deleteFramebuffer(re.fbo), t.bindFramebuffer(t.FRAMEBUFFER, A), t.viewport(H[0], H[1], H[2], H[3]), t.useProgram(r), t.activeTexture(ne);
    }
    return Me;
  }
  function Mn() {
    const l = (ut + 1) % 2, x = ge.getFrameStep();
    x?.action === "skip" && x.snapshot && et.length && (t.bindFramebuffer(t.FRAMEBUFFER, $e[ut]), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, et[0].texture), t.copyTexSubImage2D(t.TEXTURE_2D, 0, 0, 0, 0, 0, k(), b()), bt = 0), t.bindFramebuffer(t.FRAMEBUFFER, $e[l]), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.viewport(0, 0, k(), b()), t.useProgram(E), pt && (Vn(), pt = !1);
    const w = Tn(), { rawPhase: A, steppedHuePhase: H } = w;
    t.uniform1f(M.staticLoopPhase, A), t.uniform1f(M.steppedHuePhase, H);
    const ne = xn(), r = ft % ne;
    t.uniform1f(M.brushFrameCount, r), t.uniform1f(M.brushTime, r / Oe);
    const s = oo(ne, br);
    t.uniform1f(M.brushBlockTime, Math.floor(r * s / ne)), t.uniform1f(M.globalFreeze, xe() ? 1 : 0), t.uniform1f(M.noiseFreeze, gn ? 1 : 0);
    const d = rn(w);
    if (t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, te.getMovementTexture()), t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, te.getPaintTexture()), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, Ie.texture), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, ct[ut]), at(J), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), x?.action === "blend" && et.length) {
      const R = bt ^ 1;
      t.bindFramebuffer(t.FRAMEBUFFER, et[R].fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, c), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, et[bt].texture), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), bt = R;
    }
    Rn(l, d, x), $ && ($ = !1, qn()), ut = l, ge.tick();
    const g = ge.getCountdown();
    (g?.seconds !== gt?.seconds || g?.pulse !== gt?.pulse) && (gt = g, En.emit());
  }
  function qn() {
    Di(t, n, Ie.texture, z(), X());
  }
  function ln(l) {
    if (!Nn.shouldRender(l)) {
      xt = requestAnimationFrame(ln);
      return;
    }
    if (ge.isBackpressured()) {
      xt = requestAnimationFrame(ln);
      return;
    }
    xe() || (ft++, dt = ft / Oe), Ke || Lt++, !Ke && !gn && Zt++, _e(l), Ke && !ge.isRecording() && Et >= to || (Mn(), Et = Ke ? Et + 1 : 0), kn++, Pt < 0 && (Pt = l);
    const w = l - Pt;
    w >= 1e3 && (jt = Math.round(kn * 1e3 / w), kn = 0, Pt = l, o?.(jt)), xt = requestAnimationFrame(ln);
  }
  function sn() {
    return {
      gl: t,
      getSeed: () => m,
      getSimSize: z,
      getPaint: () => ({ texture: te.getPaintTexture(), fbo: te.getPaintFbo() }),
      getMovement: () => ({ texture: te.getMovementTexture(), fbo: te.getMovementFbo() }),
      getFeedback: () => ({ texture: ct[ut], fbo: $e[ut] }),
      getFrame: () => Lt,
      setFrame: io,
      setSeed: (l) => Ht.setSeed(l),
      present: St,
      isRecording: () => ge.isRecording()
    };
  }
  const Cn = co(te), Ht = {
    start() {
      Qt || (Qt = !0, Nn.reset(), Pt = -1, xt = requestAnimationFrame(ln));
    },
    stop() {
      Qt = !1, cancelAnimationFrame(xt);
    },
    destroy() {
      Ht.stop(), ge.destroy(), te.destroy(), Re.destroy(), t.deleteProgram(E), t.deleteProgram(h), t.deleteProgram(ae), t.deleteProgram(ce), t.deleteProgram(De), t.deleteProgram(ze), mn();
      for (const l of be)
        t.deleteTexture(l.texture), t.deleteFramebuffer(l.fbo);
      be = [];
      for (let l = 0; l < 2; l++)
        t.deleteTexture(ct[l]), t.deleteFramebuffer($e[l]);
      t.deleteTexture(Ie.texture), t.deleteFramebuffer(Ie.fbo), t.deleteBuffer(He), t.deleteBuffer(Ct), n.removeEventListener("webglcontextlost", v), zn?.removeEventListener("visibilitychange", yt);
    },
    setSeed(l) {
      ao(l), To(), lo(), Re.clear(), rt.emit(), Eo();
    },
    getSeed() {
      return m;
    },
    onSeedChange(l) {
      return ot.add(l);
    },
    // Single coherent writer of the three freeze flags. 0 playing, 1 partial
    // (movement), 2 +static (movement+static, hue cycles), 3 total (dead frame).
    setFreezeLevel(l) {
      nt(null), Ft = l >= 1, gn = l >= 2, Ke = l >= 3, Gn();
    },
    getFreezeLevel() {
      return Ke ? 3 : gn ? 2 : Ft ? 1 : 0;
    },
    // Thin wrappers. Both route through setFreezeLevel so noiseFreezeFlag never
    // gets left in an inconsistent state.
    setGlobalFreeze(l) {
      this.setFreezeLevel(l ? 1 : 0);
    },
    isGlobalFrozen() {
      return Ft;
    },
    setTotalFreeze(l) {
      this.setFreezeLevel(l ? 3 : 0);
    },
    isTotalFrozen() {
      return Ke;
    },
    onModeStateChange(l) {
      return Xn.add(l);
    },
    getDrawingManager() {
      return Cn;
    },
    handlePointerDown(l, x, w = performance.now()) {
      if (xe()) return;
      const [A, H] = ve(l, x);
      if (Ce === "live" && !kt.getSource() && !Ae()) {
        Hn(ti(A, H, te.getBrushSize(), k(), b()));
        return;
      }
      if (Jt = !0, Ae()) {
        Ee = { x: A, y: H }, _n = { x: A, y: H };
        return;
      }
      Ut = A, ht = H, je = 0, zt = 0, Ce !== "flow" && (Ce === "live" && kt.stampDown(A, H, w), Re.beforeWrite(), te.drawAt(A, H, Ce, Dt, en()));
    },
    handlePointerMove(l, x, w = performance.now()) {
      if (!Jt || xe()) return;
      const [A, H] = ve(l, x);
      if (Ee) {
        _n = { x: A, y: H };
        return;
      }
      if (Ce === "live") {
        const r = kt.stampMove(A, H, w);
        if (Ut = A, ht = H, r.length === 0) return;
        Re.beforeWrite();
        const s = en();
        for (const d of r) te.drawAt(d.x, d.y, Ce, Dt, s);
        return;
      }
      let ne;
      if (Ce === "flow") {
        const r = A - Ut, s = H - ht, d = Math.hypot(r, s);
        if (d < wn) return;
        const R = je === 0 && zt === 0 ? 1 : Ze;
        je += (r / d - je) * R, zt += (s / d - zt) * R;
        const C = Math.hypot(je, zt) || 1;
        ne = [je / C, zt / C];
      }
      Re.beforeWrite(), te.drawLine(Ut, ht, A, H, Ce, Dt, en(ne)), Ut = A, ht = H;
    },
    handlePointerUp() {
      const l = no();
      if (l && Ce === "live")
        Hn(ei(l, k(), b()));
      else if (l) {
        const x = te.getRectOval() ? l.unclamped : l;
        Re.beforeWrite(), te.fillRect(x.x0, x.y0, x.x1, x.y1, Ce, Dt, en(l.flowDir));
      }
      Ee = null, Jt = !1, Re.commit() && rt.emit();
    },
    handlePointerCancel(l) {
      Ee = null, l?.revert && Re.revert(), this.handlePointerUp();
    },
    isRectDragging() {
      return Ee !== null;
    },
    cancelRectDrag() {
      return Ee === null ? !1 : (this.handlePointerCancel(), !0);
    },
    setRectConstrain(l) {
      yn = l;
    },
    getRectConstrain() {
      return yn;
    },
    getLiveSource() {
      return kt.getSource();
    },
    setLiveSource: nt,
    usesRectDrag: Ae,
    setBrushShape(l) {
      Ee && this.handlePointerCancel(), te.setBrushShape(l), nt(null);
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
      Ce = l, Bt = null, nt(null);
    },
    getDrawMode() {
      return Ce;
    },
    setDirection(l) {
      Dt = l;
    },
    getDirection() {
      return Dt;
    },
    setWaterfallVariant(l) {
      It = l;
    },
    getWaterfallVariant() {
      return It;
    },
    setPairedMovement(l) {
      Bt = l && tt(l) ? { ...l } : null;
    },
    getPairedMovement() {
      return Bt;
    },
    getParams() {
      return f;
    },
    getTime() {
      return dt;
    },
    getTotalFrameCount() {
      return ft;
    },
    isRunning() {
      return Qt;
    },
    setWarpFx(l) {
      ge.isRecording() || l === !T || (T = !l, mt = !0, Kt(), u || St());
    },
    getWarpFx() {
      return !T;
    },
    setBloomEnabled(l) {
      q = l, mt = !0;
    },
    getBloomEnabled() {
      return q;
    },
    getSimSize() {
      return z();
    },
    toSimCoords(l, x, w = !1) {
      return Gi(l, x, n, z(), w);
    },
    zoomView(l, x, w) {
      if (Ee !== null) return;
      const A = x ?? k() / 2, H = w ?? b() / 2, [ne, r] = Se(A, H), s = Math.min(F, Math.max(1, O * l));
      Q += (ne - 0.5) / O - (ne - 0.5) / s, V += (r - 0.5) / O - (r - 0.5) / s, O = s, pe();
    },
    panView(l, x, w, A) {
      if (Ee !== null || O === 1) return;
      const [H, ne] = Se(l, x), [r, s] = Se(w, A);
      Q -= (r - H) / O, V -= (s - ne) / O, pe();
    },
    resetView() {
      Ee === null && (O = 1, Q = 0.5, V = 0.5, pe());
    },
    getViewZoom() {
      return O;
    },
    getViewCenter() {
      return { x: Q, y: V };
    },
    setViewCenter(l, x) {
      Ee !== null || O === 1 || (Q = l, V = x, pe());
    },
    onViewChange(l) {
      return Ye.add(l);
    },
    setFilenameLabel(l) {
      _ = l;
    },
    renderNow() {
      ge.isRecording() || Mn();
    },
    renderPaintSamples: Yn,
    async exportState() {
      const l = await Ni(sn()), x = (w) => new Blob([w], { type: "image/png" });
      return { ...l, paint: x(l.paint), movement: x(l.movement), state: x(l.state) };
    },
    async loadState(l) {
      const x = async (ne) => ne instanceof Uint8Array ? ne : new Uint8Array(await ne.arrayBuffer()), [w, A, H] = await Promise.all([x(l.paint), x(l.movement), x(l.state)]);
      await Hi(sn(), { seed: l.seed, frame: l.frame, paint: w, movement: A, state: H });
    },
    async captureThumbnail(l = {}) {
      const { mime: x = "image/jpeg", quality: w = 0.92, maxEdge: A } = l;
      if (ge.isRecording()) throw new Error("[sketch-engine] thumbnail: cannot capture while recording");
      const H = O, ne = Q, r = V;
      O = 1, Q = 0.5, V = 0.5;
      let s;
      try {
        St(), s = na(t, n, Ie.texture, z());
      } finally {
        O = H, Q = ne, V = r, St();
      }
      if (!s) throw new Error("[sketch-engine] thumbnail: no 2D context");
      let d = s;
      const g = Math.max(s.width, s.height);
      if (A !== void 0 && g > A) {
        const R = A / g;
        d = document.createElement("canvas"), d.width = Math.max(1, Math.round(s.width * R)), d.height = Math.max(1, Math.round(s.height * R));
        const C = d.getContext("2d");
        if (!C) throw new Error("[sketch-engine] thumbnail: no 2D context");
        C.imageSmoothingQuality = "high", C.drawImage(s, 0, 0, d.width, d.height);
      }
      return new Promise((R, C) => {
        d.toBlob((N) => {
          N ? R(N) : C(new Error("[sketch-engine] thumbnail: encoding failed"));
        }, x, w);
      });
    },
    captureScreenshot() {
      if (!u) {
        if (ge.isRecording()) {
          $ = !0;
          return;
        }
        St(), qn();
      }
    },
    startRecording() {
      ge.start();
    },
    stopRecording() {
      ge.stop();
    },
    isRecording() {
      return ge.isRecording();
    },
    getRecordingStatus() {
      return ge.getStatus();
    },
    onRecordingStateChange(l) {
      return nn.add(l);
    },
    getRecordingCountdown() {
      return ge.getCountdown();
    },
    onRecordingCountdownChange(l) {
      return En.add(l);
    },
    undo() {
      return !At() || !Re.undo() ? !1 : (rt.emit(), !0);
    },
    redo() {
      return !At() || !Re.redo() ? !1 : (rt.emit(), !0);
    },
    canUndo() {
      return At() && Re.canUndo();
    },
    canRedo() {
      return At() && Re.canRedo();
    },
    getHistoryLimit() {
      return Re.limit();
    },
    onHistoryChange(l) {
      return rt.add(l);
    },
    getCanvasDisplayRect() {
      const l = n.getBoundingClientRect();
      return { left: l.left, top: l.top, width: l.width, height: l.height };
    },
    getCanvas() {
      return n;
    }
  };
  return co(Ht);
  function co(l) {
    const x = { ...l };
    for (const [w, A] of Object.entries(l))
      typeof A == "function" && (x[w] = function(...H) {
        return bn(), A.apply(this, H);
      });
    return x;
  }
}
const cl = 150, wr = 36, _r = 20, ul = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>';
function yr(e) {
  const n = e.touches[0];
  if (!n) return null;
  const o = e.touches[1];
  return o ? { x: (n.clientX + o.clientX) / 2, y: (n.clientY + o.clientY) / 2 } : { x: n.clientX, y: n.clientY };
}
function fl(e, n, o = document.body) {
  const i = document.createElement("div");
  i.className = "sk-brush-ring", i.innerHTML = ul, o.appendChild(i);
  const a = document.createElement("div");
  a.className = "sk-rect-preview", o.appendChild(a);
  let t = null, c = !1, p = null, u, v = !1, m, f = 0, y = !1, T = !1, k = !1, b = !1;
  function z(_, $, X, F) {
    if (!b) return { x: $, y: X };
    const Y = n.getSimSize(), j = y ? F.width / Y.height : F.width / Y.width, ie = y ? F.height / Y.width : F.height / Y.height, se = $ - _.x, O = X - _.y, Q = Math.max(Math.abs(se) / j, Math.abs(O) / ie);
    return { x: _.x + (se < 0 ? -Q : Q) * j, y: _.y + (O < 0 ? -Q : Q) * ie };
  }
  function I(_, $, X) {
    p = { x: _, y: $ };
    const F = X ?? e.getBoundingClientRect(), Y = o.getBoundingClientRect();
    i.style.left = _ - Y.left + "px", i.style.top = $ - Y.top + "px";
    const j = v || T || k;
    i.classList.toggle("sk-view-moving", j);
    const ie = n.getBrushShape(), se = n.usesRectDrag();
    i.classList.toggle("sk-crosshair", se && !j);
    const O = se && t !== null && n.isRectDragging();
    if (O && !j) {
      const Ue = t, ye = z(Ue, _, $, F);
      a.style.left = Math.min(Ue.x, ye.x) - Y.left + "px", a.style.top = Math.min(Ue.y, ye.y) - Y.top + "px", a.style.width = Math.abs(ye.x - Ue.x) + "px", a.style.height = Math.abs(ye.y - Ue.y) + "px", a.style.borderRadius = n.getRectOval() ? "50%" : "0", a.style.display = "block";
    } else
      a.style.display = "none";
    if (j) {
      i.style.width = wr + "px", i.style.height = wr + "px", i.style.borderRadius = "0", i.style.opacity = "1", c = !0;
      return;
    }
    if (se) {
      i.style.width = _r + "px", i.style.height = _r + "px", i.style.borderRadius = "0", i.style.opacity = O ? "0" : "1", c = !0;
      return;
    }
    const Q = n.getDrawingManager().getBrushSize(), V = n.getSimSize(), Fe = n.getViewZoom(), Ye = (y ? F.width / V.height : F.width / V.width) * Fe, Be = (y ? F.height / V.width : F.height / V.height) * Fe, pe = n.getDrawMode() === "live" ? n.getLiveSource() : null, _e = pe ? y ? pe.h : pe.w : Q * 2, Pe = pe ? y ? pe.w : pe.h : Q * 2, Se = _e * Ye, ve = Pe * Be;
    i.style.width = Se + "px", i.style.height = ve + "px";
    const ce = pe ? pe.shape === "ellipse" : ie === "circle";
    i.style.borderRadius = ce ? "50%" : "0", i.style.opacity = "1", c = !0;
  }
  function Z() {
    i.style.opacity = "0", a.style.display = "none", c = !1;
  }
  function L() {
    n.isRectDragging() || Z();
  }
  function B() {
    if (c && p)
      I(p.x, p.y);
    else {
      const _ = e.getBoundingClientRect();
      I(_.left + _.width / 2, _.top + _.height / 2, _), clearTimeout(u), u = setTimeout(Z, 800);
    }
  }
  function E(_) {
    I(_.clientX, _.clientY);
  }
  function J(_) {
    I(_.clientX, _.clientY);
  }
  function M(_) {
    f = _.touches.length;
    const $ = yr(_);
    $ && I($.x, $.y);
  }
  function h(_) {
    f = _.touches.length;
    const $ = yr(_);
    $ && I($.x, $.y);
  }
  function W(_) {
    f = _.touches.length, f === 0 && (v = !1), Z();
  }
  function G() {
    v = !1, c && p && I(p.x, p.y);
  }
  const ae = n.onViewChange(() => {
    const _ = v && c;
    v = !0, _ || B(), clearTimeout(m), f === 0 && (m = setTimeout(G, cl));
  });
  function le(_) {
    _ !== T && (T = _, c && p && I(p.x, p.y));
  }
  function oe(_) {
    _ !== k && (k = _, c && p && I(p.x, p.y));
  }
  function q(_) {
    _ !== b && (b = _, c && p && I(p.x, p.y));
  }
  function Te(_) {
    le(_.ctrlKey), _.pointerType !== "touch" && I(_.clientX, _.clientY);
  }
  function Ne(_) {
    _.isPrimary && (t = { x: _.clientX, y: _.clientY }), le(_.ctrlKey);
  }
  function D(_) {
    _.isPrimary && (t = null, a.style.display = "none", _.pointerType !== "touch" && c && I(_.clientX, _.clientY)), le(_.ctrlKey);
  }
  function U(_) {
    _.key === "Control" && le(_.type === "keydown");
  }
  function K() {
    le(!1);
  }
  return e.addEventListener("mousemove", E), e.addEventListener("mouseenter", J), e.addEventListener("mouseleave", L), e.addEventListener("touchmove", M, { passive: !0 }), e.addEventListener("touchstart", h, { passive: !0 }), e.addEventListener("touchend", W), e.addEventListener("touchcancel", W), e.addEventListener("pointermove", Te), e.addEventListener("pointerleave", L), e.addEventListener("pointerdown", Ne), e.addEventListener("pointerup", D), e.addEventListener("pointercancel", D), window.addEventListener("keydown", U), window.addEventListener("keyup", U), window.addEventListener("blur", K), {
    refresh: B,
    setRotated(_) {
      y = _, c && p && I(p.x, p.y);
    },
    setPanHint: le,
    setPanMode: oe,
    setRectConstrain: q,
    destroy() {
      clearTimeout(u), clearTimeout(m), ae(), e.removeEventListener("mousemove", E), e.removeEventListener("mouseenter", J), e.removeEventListener("mouseleave", L), e.removeEventListener("touchmove", M), e.removeEventListener("touchstart", h), e.removeEventListener("touchend", W), e.removeEventListener("touchcancel", W), e.removeEventListener("pointermove", Te), e.removeEventListener("pointerleave", L), e.removeEventListener("pointerdown", Ne), e.removeEventListener("pointerup", D), e.removeEventListener("pointercancel", D), window.removeEventListener("keydown", U), window.removeEventListener("keyup", U), window.removeEventListener("blur", K), i.remove(), a.remove();
    }
  };
}
const dl = 2e-3;
function pl(e, n, o, i = !1) {
  if (n.ctrlKey || i) {
    const c = o(n.clientX, n.clientY);
    return e.zoomView(Math.exp(-n.deltaY * 0.01), c.x, c.y), "view";
  }
  if (n.deltaY === 0 || !Kr(e.isGlobalFrozen(), e.getDrawMode(), e.getBrushShape(), e.getLiveSource())) return null;
  const a = n.deltaMode === 1 ? 16 : 1, t = e.getDrawingManager();
  return t.setBrushSize(t.getBrushSize() * Math.exp(-n.deltaY * a * dl)), "size";
}
const ml = 80, hl = 250, kl = 300, gl = 12;
function vl(e, n, o = () => !1, i = { active: () => !1, onTap: () => {
} }, a = () => {
}) {
  const t = /* @__PURE__ */ new Map();
  let c = !1, p = null, u = 0, v = null, m = 0, f = null, y = null, T = null, k = null;
  function b() {
    k && (clearTimeout(k.timer), e.handlePointerDown(k.start.x, k.start.y, k.start.t), k.last && e.handlePointerMove(k.last.x, k.last.y, k.last.t), v = k.id, m = performance.now(), k = null);
  }
  function z() {
    k && clearTimeout(k.timer), k = null;
  }
  function I() {
    const h = t.values(), W = h.next().value, G = h.next().value;
    return { mid: { x: (W.x + G.x) / 2, y: (W.y + G.y) / 2 }, dist: Math.hypot(W.x - G.x, W.y - G.y) };
  }
  function Z() {
    ({ mid: p, dist: u } = I());
  }
  function L(h) {
    T = { id: h.pointerId, prev: { x: h.clientX, y: h.clientY } };
  }
  function B() {
    if (!f || f.spoiled || performance.now() - f.firstDown > kl) return null;
    const { peak: h } = f;
    return h === 2 || h === 3 ? h : null;
  }
  function E() {
    z(), y = null, T = null, v !== null && (performance.now() - m <= hl ? e.handlePointerCancel({ revert: !0 }) : e.handlePointerCancel(), v = null), c = !0, Z();
  }
  function J() {
    z(), v !== null && e.handlePointerCancel(), v = null, t.clear(), c = !1, p = null, u = 0, T = null, y = null, f = null;
  }
  function M(h, W) {
    if (t.delete(h.pointerId), f && W && (f.spoiled = !0), T && T.id === h.pointerId && (T = null), y === h.pointerId && (y = null, W || i.onTap()), k && k.id === h.pointerId && (W ? z() : b()), v === h.pointerId && (W ? e.handlePointerCancel() : e.handlePointerUp(), v = null), c)
      if (t.size === 0) {
        c = !1, p = null;
        const G = B();
        G && a(G);
      } else t.size >= 2 && Z();
    t.size === 0 && (f = null);
  }
  return {
    down(h) {
      if (h.isPrimary && [...t.values()].some((ae) => ae.type === h.pointerType) && J(), t.set(h.pointerId, { x: h.clientX, y: h.clientY, type: h.pointerType }), h.pointerType === "touch" && (f ??= { landed: /* @__PURE__ */ new Map(), peak: 0, firstDown: performance.now(), spoiled: !1 }, f.landed.set(h.pointerId, { x: h.clientX, y: h.clientY }), f.peak = Math.max(f.peak, t.size)), c) {
        t.size >= 2 && Z();
        return;
      }
      if (t.size >= 2) {
        h.pointerType === "touch" && E();
        return;
      }
      if (h.pointerType === "touch" ? o() : (h.ctrlKey || o()) && (h.button === 0 || h.button === 2)) {
        L(h);
        return;
      }
      if (i.active()) {
        y = h.pointerId;
        return;
      }
      const G = n(h.clientX, h.clientY);
      h.pointerType === "touch" ? k = { id: h.pointerId, start: { ...G, t: h.timeStamp }, last: null, timer: setTimeout(b, ml) } : (v = h.pointerId, m = performance.now(), e.handlePointerDown(G.x, G.y, h.timeStamp));
    },
    move(h) {
      const W = t.get(h.pointerId);
      if (W && h.pointerType !== "touch" && h.buttons === 0) {
        M(h, !0);
        return;
      }
      W && t.set(h.pointerId, { ...W, x: h.clientX, y: h.clientY });
      const G = f?.landed.get(h.pointerId);
      if (f && G && Math.hypot(h.clientX - G.x, h.clientY - G.y) > gl && (f.spoiled = !0), T && T.id === h.pointerId) {
        const le = n(T.prev.x, T.prev.y), oe = n(h.clientX, h.clientY);
        e.panView(le.x, le.y, oe.x, oe.y), T.prev = { x: h.clientX, y: h.clientY };
        return;
      }
      if (c) {
        if (t.size < 2 || !p) return;
        const { mid: le, dist: oe } = I(), q = n(p.x, p.y), Te = n(le.x, le.y);
        e.panView(q.x, q.y, Te.x, Te.y), u > 0 && oe > 0 && e.zoomView(oe / u, Te.x, Te.y), p = le, u = oe;
        return;
      }
      if (k && k.id === h.pointerId) {
        k.last = { ...n(h.clientX, h.clientY), t: h.timeStamp };
        return;
      }
      if (v !== h.pointerId && y !== h.pointerId) return;
      if (h.ctrlKey || o()) {
        v === h.pointerId && e.handlePointerCancel(), v = null, y = null, L(h);
        return;
      }
      if (y === h.pointerId) return;
      const ae = h.getCoalescedEvents?.() ?? [];
      for (const le of ae.length ? ae : [h]) {
        const oe = n(le.clientX, le.clientY);
        e.handlePointerMove(oe.x, oe.y, le.timeStamp);
      }
    },
    up(h) {
      M(h, h.type === "pointercancel");
    },
    reset: J,
    destroy() {
      z(), t.clear(), f = null, T = null, y = null;
    }
  };
}
const bl = '.sk-brush-ring{position:absolute;pointer-events:none;border:2px solid rgba(var(--tt-primary-rgb),.7);border-radius:50%;background:transparent;transform:translate(-50%,-50%);z-index:9999;opacity:0;transition:opacity .15s ease,border-radius 0s}.sk-brush-ring svg{display:none;width:100%;height:100%;color:rgba(var(--tt-primary-rgb),.9)}.sk-brush-ring.sk-view-moving{border-color:transparent}.sk-brush-ring.sk-view-moving svg{display:block}.sk-brush-ring.sk-crosshair{border-color:transparent}.sk-brush-ring.sk-crosshair:before,.sk-brush-ring.sk-crosshair:after{content:"";position:absolute;background:rgba(var(--tt-primary-rgb),.9)}.sk-brush-ring.sk-crosshair:before{left:50%;top:0;bottom:0;width:1px;transform:translate(-50%)}.sk-brush-ring.sk-crosshair:after{top:50%;left:0;right:0;height:1px;transform:translateY(-50%)}.sk-rect-preview{position:absolute;pointer-events:none;display:none;border:1px dashed rgba(var(--tt-primary-rgb),.9);background:rgba(var(--tt-primary-rgb),.08);z-index:9999}', wl = '.p95-root{--p95-face: #c0c0c0;--p95-light: #dfdfdf;--p95-hilight: #ffffff;--p95-shadow: #808080;--p95-dark: #000000;--p95-text: #000000;--p95-text-disabled: #808080;--p95-title-bg: #000080;--p95-title-fg: #ffffff;--p95-select-bg: #000080;--p95-select-fg: #ffffff;--p95-workspace: #808080;--p95-desktop: #008080;--p95-full-bg: #000000;--p95-dither-ink: var(--p95-hilight);--p95-icon-ink: #000000;--p95-icon-shadow: #808080;--p95-icon-silver: #c0c0c0;--p95-icon-light: #ffffff;--p95-icon-blue: #000080;--p95-icon-cyan: #008080;--p95-icon-aqua: #00ffff;--p95-icon-yellow: #ffff00;--p95-icon-olive: #808000;--p95-icon-red: #ff0000;--p95-icon-maroon: #800000;--tt-primary-rgb: 255, 255, 255;--p95-font: "W95FA";--u: 1px;--p95-margin: calc(8 * var(--u));--p95-menu-pad: calc(3 * var(--u));--p95-menu-pad-b: calc(2 * var(--u));--p95-status-h: calc(26 * var(--u));--p95-chrome-w: calc(86 * var(--u));--p95-chrome-h: calc(136 * var(--u));--p95-art-min-h: calc(350 * var(--u));--p95-art-h: max(var(--p95-art-min-h), min( 100cqh - 2 * var(--p95-margin) - var(--p95-chrome-h), (100cqw - 2 * var(--p95-margin) - var(--p95-chrome-w)) * 3 / 4));--p95-art-w: calc(var(--p95-art-h) * 4 / 3);position:absolute;inset:0;overflow:hidden;container-type:size;background:var(--p95-full-bg);color:var(--p95-text);font-family:var(--p95-font),Tahoma,sans-serif;font-size:calc(11 * var(--u));line-height:1.2;-webkit-font-smoothing:none;user-select:none;-webkit-user-select:none;touch-action:none}.p95-root[data-p95-theme=gray]{--p95-face: #d8d8d8;--p95-light: #f2f2f2;--p95-shadow: #989898;--p95-text-disabled: #707070;--p95-title-bg: #2a2a2a;--p95-select-bg: #1a1a1a;--p95-workspace: #404040;--p95-desktop: #606060;--p95-icon-shadow: #505050;--p95-icon-silver: #a8a8a8;--p95-icon-blue: #1a1a1a;--p95-icon-cyan: #606060;--p95-icon-aqua: #d0d0d0;--p95-icon-yellow: #f2f2f2;--p95-icon-olive: #707070;--p95-icon-red: #404040;--p95-icon-maroon: #303030}.p95-root[data-p95-theme=bw]{--p95-face: #000000;--p95-light: #808080;--p95-hilight: #ffffff;--p95-shadow: #404040;--p95-dark: #ffffff;--p95-text: #ffffff;--p95-text-disabled: #606060;--p95-title-bg: #ffffff;--p95-title-fg: #000000;--p95-select-bg: #ffffff;--p95-select-fg: #000000;--p95-workspace: #000000;--p95-desktop: #808080;--p95-dither-ink: #606060;--p95-icon-ink: #ffffff;--p95-icon-shadow: #808080;--p95-icon-silver: #808080;--p95-icon-light: #000000;--p95-icon-blue: #ffffff;--p95-icon-cyan: #ffffff;--p95-icon-aqua: #808080;--p95-icon-yellow: #808080;--p95-icon-olive: #808080;--p95-icon-red: #ffffff;--p95-icon-maroon: #ffffff}:where(.p95-root) *,:where(.p95-root) *:before,:where(.p95-root) *:after{box-sizing:border-box}:where(.p95-root button){font:inherit;color:inherit;margin:0;padding:0;border:0;border-radius:0;background:none;cursor:default;-webkit-tap-highlight-color:transparent}.p95-root [hidden]{display:none}.p95-icon,.p95-glyph{display:block;width:calc(var(--w) * var(--u));height:calc(var(--h) * var(--u));flex:none;pointer-events:none}.p95-app-icon{--p95-icon-ink: #000000;--p95-icon-light: #ffffff;--p95-icon-red: #ff0000;--p95-icon-olive: #00ff00;--p95-icon-blue: #0000ff;--p95-icon-yellow: #ffff00;--p95-icon-aqua: #00ffff}.p95-raised{background:var(--p95-face);box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-dark),inset var(--u) var(--u) var(--p95-hilight),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-shadow),inset calc(2 * var(--u)) calc(2 * var(--u)) var(--p95-light)}.p95-sunken,.p95-raised[aria-pressed=true]{box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-hilight),inset var(--u) var(--u) var(--p95-shadow),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-light),inset calc(2 * var(--u)) calc(2 * var(--u)) color-mix(in srgb,var(--p95-dark) 35%,var(--p95-shadow))}.p95-dither,.p95-raised[aria-pressed=true]{background-color:var(--p95-face);background-image:conic-gradient(var(--p95-dither-ink) 25%,transparent 0 50%,var(--p95-dither-ink) 0 75%,transparent 0);background-size:calc(2 * var(--u)) calc(2 * var(--u))}.p95-screen{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:var(--p95-desktop);transition:background-color .28s}.p95-window{display:flex;flex-direction:column;width:calc(var(--p95-art-w) + var(--p95-chrome-w));padding:calc(4 * var(--u));background:var(--p95-face);box-shadow:inset calc(-1 * var(--u)) calc(-1 * var(--u)) var(--p95-dark),inset var(--u) var(--u) var(--p95-light),inset calc(-2 * var(--u)) calc(-2 * var(--u)) var(--p95-shadow),inset calc(2 * var(--u)) calc(2 * var(--u)) var(--p95-hilight)}.p95-titlebar{display:flex;align-items:center;gap:calc(5 * var(--u));height:calc(22 * var(--u));padding:0 calc(2 * var(--u)) 0 calc(4 * var(--u));background:var(--p95-title-bg);color:var(--p95-title-fg);flex:none}.p95-title-text{flex:1;translate:0 var(--u);min-width:0;overflow:hidden;white-space:nowrap}.p95-title-btns{display:flex;align-items:center}.p95-title-btn{display:flex;align-items:center;justify-content:center;width:calc(18 * var(--u));height:calc(16 * var(--u));color:var(--p95-text)}.p95-title-btn.p95-gap{margin-left:calc(2 * var(--u))}.p95-title-btn:active:not([disabled]){padding:var(--u) 0 0 var(--u)}.p95-title-btn[disabled]{--p95-icon-ink: var(--p95-text-disabled)}.p95-menubar{position:relative;z-index:20;display:flex;align-items:stretch;height:calc(18 * var(--u) + var(--p95-menu-pad) + var(--p95-menu-pad-b));padding:var(--p95-menu-pad) 0 var(--p95-menu-pad-b);flex:none}.p95-menu{position:relative;display:flex}.p95-menu-item{display:flex;align-items:center;gap:calc(2 * var(--u));padding:0 calc(6 * var(--u));white-space:nowrap}.p95-menubar>.p95-menu-item>.p95-label:first-letter,.p95-menubar>.p95-menu>.p95-menu-item>.p95-label:first-letter{text-decoration:underline}.p95-menu-item.p95-primary{font-weight:700}.p95-menubar .p95-menu-item[data-shell=export-menu]{min-width:var(--p95-export-w, auto)}.p95-menubar .p95-menu-item[data-shell=export-menu][data-recording]{gap:var(--u);padding:0 calc(2 * var(--u))}.p95-rec-count{margin-left:auto}.p95-rec-count[data-pulse]{animation:p95-rec-pulse 1s steps(1) infinite}@keyframes p95-rec-pulse{50%{visibility:hidden}}.p95-menu-item:focus-visible,.p95-menu-item[aria-expanded=true]{background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg);outline:none}@media(hover:hover){.p95-menu-item:hover:not([aria-disabled=true]){background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg)}}.p95-menu-item[aria-disabled=true]{color:var(--p95-text-disabled);text-shadow:var(--u) var(--u) 0 var(--p95-hilight);--p95-icon-ink: var(--p95-text-disabled)}.p95-dropdown{position:absolute;top:calc(100% + var(--p95-menu-pad-b) - var(--u));left:0;display:flex;flex-direction:column;min-width:calc(150 * var(--u));padding:calc(3 * var(--u))}.p95-dropdown .p95-menu-item{height:calc(18 * var(--u));padding:0 calc(8 * var(--u)) 0 0}.p95-dropdown .p95-check{display:flex;align-items:center;justify-content:center;width:calc(18 * var(--u));visibility:hidden}.p95-dropdown [aria-checked=true] .p95-check{visibility:visible}.p95-dropdown .p95-label{flex:1;text-align:left}.p95-dropdown .p95-shortcut{padding-left:calc(16 * var(--u))}.p95-no-checks .p95-check{display:none}.p95-dropdown.p95-no-checks .p95-menu-item{padding-left:calc(8 * var(--u))}.p95-separator,.p95-body:before,.p95-body:after,.p95-statusbar:before{height:calc(2 * var(--u));margin:calc(3 * var(--u)) var(--u);border-style:solid;border-color:var(--p95-shadow) var(--p95-hilight) var(--p95-hilight) var(--p95-shadow);border-width:var(--u) 0}.p95-separator-v{width:calc(2 * var(--u));border-width:0 var(--u)}.p95-body{position:relative;display:flex;gap:calc(2 * var(--u));flex:none}.p95-body:before,.p95-body:after,.p95-statusbar:before{content:"";position:absolute;left:0;margin:0}.p95-body:before,.p95-body:after{width:calc(55 * var(--u))}.p95-body:before{top:0}.p95-body:after{bottom:0}.p95-toolbox{display:flex;flex-direction:column;align-items:center;gap:calc(6 * var(--u));width:calc(56 * var(--u));padding:calc(5 * var(--u)) calc(3 * var(--u)) calc(2 * var(--u));flex:none}.p95-tools{display:grid;grid-template-columns:repeat(2,calc(25 * var(--u)))}.p95-tools>.p95-tool{height:calc(25 * var(--u))}.p95-tools-divider{grid-column:1 / -1;margin:calc(3 * var(--u)) 0}.p95-tool{display:flex;align-items:center;justify-content:center}.p95-tool:active:not([aria-disabled=true])>*,.p95-tool[aria-pressed=true]>*{translate:var(--u) var(--u)}.p95-tool,.p95-scroll-btn,.p95-title-btn,.p95-btn{position:relative;--p95-dots: calc(2 * var(--u))}.p95-tool{--p95-dots: calc(3 * var(--u))}.p95-btn{--p95-dots: calc(4 * var(--u))}.p95-tool:after,.p95-scroll-btn:after,.p95-title-btn:after,.p95-btn:after{position:absolute;inset:var(--p95-dots);border:var(--u) dotted var(--p95-text);pointer-events:none}@media(hover:hover){.p95-tool:hover:not([aria-disabled=true]):after,.p95-scroll:not(.p95-inactive) .p95-scroll-btn:hover:after,.p95-corner .p95-scroll-btn:hover:after,.p95-title-btn:hover:not([disabled]):after,.p95-btn:hover:after{content:""}}.p95-swatch[aria-disabled=true]{opacity:.35}.p95-tool[aria-disabled=true]>*{--p95-icon-ink: var(--p95-text-disabled);--p95-icon-shadow: var(--p95-text-disabled);--p95-icon-blue: var(--p95-text-disabled);--p95-icon-cyan: var(--p95-text-disabled);--p95-icon-olive: var(--p95-text-disabled);--p95-icon-red: var(--p95-text-disabled);--p95-icon-maroon: var(--p95-text-disabled);--p95-icon-light: transparent;--p95-icon-silver: transparent;--p95-icon-aqua: transparent;--p95-icon-yellow: transparent;filter:drop-shadow(var(--u) var(--u) 0 var(--p95-hilight))}.p95-size{display:flex;flex-direction:column;align-items:center;justify-content:space-between;width:calc(42 * var(--u));height:calc(66 * var(--u));padding:calc(6 * var(--u)) 0;background:var(--p95-face);flex:none;cursor:ns-resize;touch-action:none}.p95-size[aria-disabled=true]{cursor:default}.p95-size[aria-disabled=true]>*{opacity:.35}.p95-size-preview{display:block;width:calc((2 + var(--p95-size-f, 0) * 18) * var(--u));height:calc((2 + var(--p95-size-f, 0) * 18) * var(--u));background:var(--p95-icon-ink)}.p95-size[data-shape=circle] .p95-size-preview{border-radius:50%}.p95-toolbox-head{display:flex;flex:none}.p95-toolbox-divider{width:calc(50 * var(--u));margin:calc(-3 * var(--u)) 0;flex:none}.p95-toolbox-head>.p95-tool{width:calc(25 * var(--u));height:calc(25 * var(--u));flex:none}.p95-frame{display:grid;grid-template-columns:var(--p95-art-w) calc(16 * var(--u));grid-template-rows:var(--p95-art-h) calc(16 * var(--u));padding:calc(2 * var(--u));flex:none}.p95-workspace{position:relative;width:var(--p95-art-w);height:var(--p95-art-h);overflow:hidden;background:var(--p95-workspace)}.p95-workspace>canvas{position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none}.p95-workspace.p95-zooming{overflow:visible;z-index:10}.p95-workspace.p95-zooming>canvas{transform-origin:0 0}.p95-corner{display:flex;background:var(--p95-face)}.p95-corner .p95-scroll-btn:active>*{translate:var(--u) var(--u)}.p95-scroll{display:flex}.p95-vscroll{flex-direction:column}.p95-scroll-btn{display:flex;align-items:center;justify-content:center;width:calc(16 * var(--u));height:calc(16 * var(--u));flex:none}.p95-scroll.p95-inactive .p95-scroll-btn{--p95-icon-ink: var(--p95-text-disabled)}.p95-track{position:relative;flex:1}.p95-thumb{--p95-thumb-len: max(calc(8 * var(--u)), calc(var(--p95-thumb-size, 1) * 100%));position:absolute}.p95-vscroll .p95-thumb{left:0;right:0;height:var(--p95-thumb-len);top:calc(var(--p95-thumb-pos, 0) * (100% - var(--p95-thumb-len)))}.p95-hscroll .p95-thumb{top:0;bottom:0;width:var(--p95-thumb-len);left:calc(var(--p95-thumb-pos, 0) * (100% - var(--p95-thumb-len)))}.p95-scroll.p95-inactive .p95-thumb{display:none}.p95-colorbox{display:flex;align-items:center;gap:var(--u);height:calc(37 * var(--u));padding:calc(5 * var(--u)) calc(2 * var(--u)) calc(2 * var(--u));flex:none}.p95-current{position:relative;width:calc(30 * var(--u));height:calc(30 * var(--u));margin:0 calc(14 * var(--u)) 0 calc(11 * var(--u));padding:calc(2 * var(--u));flex:none}.p95-current-fill{display:block;width:100%;height:100%;background:var(--p95-workspace)}.p95-current-tools{position:absolute;inset:calc(2 * var(--u));display:flex;align-items:center;justify-content:center;gap:var(--u)}.p95-current-slot{display:flex;translate:0 var(--u)}.p95-current-tools[data-count="2"] .p95-current-slot{position:absolute;width:calc(16 * var(--u));height:calc(16 * var(--u));align-items:center;justify-content:center}.p95-current-tools[data-count="2"] .p95-current-slot:first-child{top:0;left:calc(50% - 13 * var(--u))}.p95-current-tools[data-count="2"] .p95-current-slot:last-child{right:calc(50% - 13 * var(--u));bottom:0}.p95-swatch-sample,.p95-current-sample{display:block;width:100%;height:100%}.p95-swatch{position:relative;width:calc(30 * var(--u));height:calc(30 * var(--u));padding:calc(2 * var(--u))}.p95-swatch-fill{display:block;width:100%;height:100%;background:var(--p95-workspace)}.p95-swatch[aria-pressed=true]:after{content:"";position:absolute;inset:calc(2 * var(--u));outline:var(--u) dotted var(--p95-hilight);outline-offset:calc(-2 * var(--u));box-shadow:inset 0 0 0 var(--u) var(--p95-dark)}.p95-statusbar{position:relative;display:flex;gap:calc(2 * var(--u));height:var(--p95-status-h);padding-top:calc(4 * var(--u));flex:none}.p95-statusbar:before{top:0;width:100%}.p95-pane{display:flex;align-items:center;gap:calc(4 * var(--u));padding:calc(4 * var(--u)) calc(4 * var(--u)) 0;white-space:nowrap;overflow:hidden}.p95-pane-help{flex:1;min-width:0;margin-left:calc(3 * var(--u))}.p95-pane-glitch{flex:none;width:calc(216 * var(--u));white-space:pre}.p95-pane-coords{flex:none;width:calc(104 * var(--u))}.p95-pane-coords>.p95-glyph{margin-top:calc(-4 * var(--u))}.p95-grip{display:flex;align-self:flex-end;margin:0 var(--u) var(--u) 0;flex:none;touch-action:none}.p95-dialog-overlay{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center}.p95-dialog{display:flex;flex-direction:column;min-width:calc(280 * var(--u));max-width:calc(100% - 16 * var(--u));max-height:calc(100% - 16 * var(--u));padding:calc(3 * var(--u))}.p95-dialog-body{padding:calc(10 * var(--u)) calc(12 * var(--u));overflow:auto;touch-action:pan-y}.p95-dialog-body table{border-collapse:collapse}.p95-dialog-body td{padding:var(--u) calc(8 * var(--u)) var(--u) 0;vertical-align:top}.p95-help-heading th{padding:calc(8 * var(--u)) 0 calc(2 * var(--u));text-align:left;text-decoration:underline}.p95-help-heading:first-child th{padding-top:0}.p95-dialog-body td:first-child{font-weight:700;white-space:nowrap}.p95-dialog.p95-props{width:calc(328 * var(--u))}.p95-props table{width:100%;table-layout:fixed}.p95-props td{overflow-wrap:anywhere}.p95-props td:first-child{width:45%;white-space:normal}.p95-dialog-actions{display:flex;justify-content:flex-end;gap:calc(6 * var(--u));padding:0 calc(10 * var(--u)) calc(10 * var(--u))}.p95-dialog.p95-mint,.p95-dialog.p95-new-seed,.p95-dialog.p95-about{width:calc(300 * var(--u))}.p95-mint .p95-dialog-body{display:flex;flex-direction:column;align-items:center;gap:calc(8 * var(--u))}.p95-new-seed-text,.p95-about-text{margin:0}.p95-about .p95-dialog-body{display:flex;flex-direction:column;align-items:flex-start;gap:calc(8 * var(--u))}.p95-about-link{color:inherit;text-decoration:underline}.p95-mint-text,.p95-mint-url{margin:0;text-align:center;overflow-wrap:anywhere}.p95-mint-url{user-select:text;-webkit-user-select:text}.p95-mint-qr svg{display:block;width:calc(200 * var(--u));height:calc(200 * var(--u))}.p95-progress{box-sizing:border-box;width:100%;height:calc(20 * var(--u));padding:calc(3 * var(--u));background:var(--p95-face)}.p95-progress-fill{width:0;height:100%;background:repeating-linear-gradient(90deg,var(--p95-select-bg) 0 calc(8 * var(--u)),transparent calc(8 * var(--u)) calc(10 * var(--u)));animation:p95-progress 2.4s steps(24,end) infinite}@keyframes p95-progress{to{width:100%}}@media(prefers-reduced-motion:reduce){.p95-progress-fill{width:50%;animation:none}}.p95-btn{min-width:calc(75 * var(--u));height:calc(23 * var(--u));padding:0 calc(8 * var(--u))}.p95-btn:focus-visible{outline:none}.p95-btn:focus-visible:after{content:""}@media(hover:none){.p95-menu-item:active:not([aria-disabled=true]){background:var(--p95-select-bg);color:var(--p95-select-fg);--p95-icon-ink: var(--p95-select-fg)}.p95-swatch:active:not([aria-disabled=true]),.p95-current:active{filter:brightness(.85)}}.p95-root[data-p95-layout=compact]{--p95-menu-pad: var(--u);--p95-menu-pad-b: var(--u);--p95-status-h: calc(22 * var(--u));--p95-chrome-h: calc(146 * var(--u));--p95-art-min-h: max(calc(167 * var(--u)), calc((25 * (var(--p95-strip-tool-cols) + var(--p95-strip-paint-cols)) - 24) * 3 / 4 * var(--u)))}.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu-item,.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu>.p95-menu-item{padding:0 calc(2 * var(--u))}.p95-root[data-p95-layout=compact] .p95-menubar>.p95-menu>.p95-menu-item[data-shell=export-menu][data-recording]{padding:0}.p95-root[data-p95-layout=compact] .p95-tools-divider{display:none}.p95-root[data-p95-layout=compact] .p95-colorbox{align-items:start;gap:0;height:calc(54 * var(--u));padding:calc(3 * var(--u)) calc(2 * var(--u)) var(--u)}.p95-strip-tools{display:grid;grid-template-columns:repeat(var(--p95-strip-tool-cols),calc(25 * var(--u)));grid-auto-rows:calc(25 * var(--u));flex:none}.p95-strip-divider{height:calc(50 * var(--u));margin:0 calc(3 * var(--u));flex:none}.p95-strip-paints{display:grid;grid-template-columns:auto repeat(var(--p95-strip-paint-cols),calc(25 * var(--u)));grid-template-rows:repeat(2,calc(25 * var(--u)));flex:none}.p95-strip-paints>.p95-current{grid-row:1 / span 2;grid-column:1;width:calc(38 * var(--u));height:auto;margin:0 calc(4 * var(--u)) 0 0}.p95-strip-paints .p95-current-sample{object-fit:cover}.p95-strip-paints>.p95-swatch{width:calc(25 * var(--u));height:calc(25 * var(--u))}.p95-root[data-p95-layout=compact] .p95-pane-glitch{display:none}.p95-root[data-p95-view=full]{--p95-art-w: min(100cqw, 100cqh * 4 / 3);--p95-art-h: min(100cqh, 100cqw * 3 / 4)}.p95-root[data-p95-view=full] .p95-screen{background:var(--p95-full-bg)}.p95-root[data-p95-view=full] .p95-window{width:auto;padding:0;box-shadow:none;background:transparent}.p95-root[data-p95-view=full] .p95-titlebar,.p95-root[data-p95-view=full] .p95-menubar,.p95-root[data-p95-view=full] .p95-toolbox,.p95-root[data-p95-view=full] .p95-body:before,.p95-root[data-p95-view=full] .p95-body:after,.p95-root[data-p95-view=full] .p95-colorbox,.p95-root[data-p95-view=full] .p95-statusbar,.p95-root[data-p95-view=full] .p95-scroll,.p95-root[data-p95-view=full] .p95-corner{display:none}.p95-root[data-p95-view=full] .p95-frame{display:block;padding:0;box-shadow:none}.p95-root[data-p95-view=full] .p95-workspace{background:var(--p95-full-bg)}.p95-root[data-p95-view=full] .sk-brush-ring,.p95-root[data-p95-view=full] .sk-rect-preview,.p95-root:has(.p95-dialog-overlay:not([hidden])) .sk-brush-ring,.p95-root:has(.p95-dialog-overlay:not([hidden])) .sk-rect-preview{visibility:hidden}.p95-root[data-p95-frame=host] .p95-window{position:absolute;inset:0;width:auto;padding:0;box-shadow:none}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-body{flex:1}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-frame{grid-template-columns:minmax(calc(var(--p95-art-min-h) * 4 / 3),1fr) calc(16 * var(--u));grid-template-rows:minmax(var(--p95-art-min-h),1fr) calc(16 * var(--u));flex:1}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-workspace{width:auto;height:auto;container-type:size}.p95-root[data-p95-frame=host][data-p95-view=window] .p95-workspace>canvas{width:min(100cqw,100cqh * 4 / 3);height:min(100cqh,100cqw * 3 / 4);margin:auto}.p95-root[data-p95-frame=host] .p95-grip{visibility:hidden}.p95-root[data-p95-frame=host][data-p95-view=full] .p95-window{display:grid;place-items:center}', xr = {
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
function Qo(e) {
  return Object.hasOwn(xr, e) ? xr[e] : void 0;
}
const qt = {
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
}, vo = {
  empty: { name: "Background Space", help: "Dark background color.", action: "drawSpace" },
  bright: { name: "Bright Space", help: "Light background color.", action: "drawBright" },
  gem: { name: "Gem", help: 'The "gem" pattern.', action: "drawGem" },
  static: { name: "Static", help: "Static, the canvas starting state.", action: "drawStatic" },
  solid1: { name: "Solid 1", help: "Flat color 1.", action: "drawSolid1" },
  solid2: { name: "Solid 2", help: "Flat color 2.", action: "drawSolid2" },
  solid3: { name: "Solid 3", help: "Flat color 3.", action: "drawSolid3" },
  solidCycle: { name: "Color Cycle", help: "Moves through the full palette.", action: "drawSolidCycle" }
}, yo = Object.keys(qt), Yo = Object.fromEntries(
  yo.map((e) => [e, { id: e, name: qt[e].name, help: qt[e].help }])
), ho = Object.keys(vo), qo = Object.fromEntries(
  ho.map((e) => [e, { id: e, name: vo[e].name, help: vo[e].help }])
), Do = [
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
function Jo(e) {
  return qt[e].spec;
}
function _l(e) {
  return vo[e].action;
}
function sa(e) {
  return e === "up" || e === "down" ? "waterfall" : "move";
}
function yl(e, n) {
  const o = yo.find((i) => {
    const a = qt[i].spec;
    return a.kind === "direction" && a.direction === e && a.waterfall === n;
  });
  if (!o) throw new Error(`[sketch-engine] no directional tool for ${e}`);
  return o;
}
function ca(e) {
  const n = qt[e].spec;
  if (n.kind === "direction")
    return { mode: sa(n.direction), direction: n.direction, waterfallVariant: n.waterfall };
  if (n.kind !== "mode") return null;
  const o = Qo(n.action);
  return o === "shuffle" || o === "trickle" ? { mode: o } : null;
}
function er(e) {
  const n = e.getDrawMode();
  if (!Zo(n)) return [];
  const o = n === "shuffle" || n === "trickle" ? { mode: n } : { mode: n, direction: e.getDirection(), waterfallVariant: e.getWaterfallVariant() }, i = e.getPairedMovement();
  return i ? [o, i] : [o];
}
function xl(e, n) {
  return e.length === 2 && e.some((o) => qr(o, n)) ? null : e.find((o) => Mt(o.mode) !== Mt(n.mode)) ?? null;
}
function tr(e, n) {
  const o = qt[n].spec;
  switch (o.kind) {
    case "pause":
      return e.getFreezeLevel() > 0;
    case "shape":
      return e.getBrushShape() !== o.shape ? !1 : o.flag === (o.shape === "rect" ? e.getRectOval() : e.getFuzzyEdges());
    case "mode":
    case "direction": {
      const i = ca(n);
      return i ? er(e).some((a) => qr(a, i)) : o.kind === "mode" && e.getDrawMode() === Qo(o.action);
    }
  }
}
const El = yo.filter((e) => {
  const n = qt[e].spec.kind;
  return n === "mode" || n === "direction";
});
function Tl(e) {
  return El.filter((n) => tr(e, n));
}
function Er(e, n) {
  return e.getDrawMode() === n;
}
const Sl = {
  waterfallUp: ["waterfall", "up"],
  waterfallDown: ["waterfall", "down"],
  moveLeft: ["move", "left"],
  moveRight: ["move", "right"]
};
function Ve(e, n, o = {}) {
  const i = Qo(n);
  if (i) {
    e.setDrawMode(i);
    return;
  }
  const a = e.getDrawingManager();
  switch (n) {
    // Brush size
    case "increaseBrushSize":
      a.increaseBrushSize();
      break;
    case "decreaseBrushSize":
      a.decreaseBrushSize();
      break;
    // The edge flag comes from the picked tool (clean or fuzzy); the engine
    // follows it, falling back to the startup default.
    case "shapeCircle":
      e.setBrushShape("circle"), e.setFuzzyEdges(o.fuzzyEdges ?? Ho);
      break;
    case "shapeSquare":
      e.setBrushShape("square"), e.setFuzzyEdges(o.fuzzyEdges ?? Ho);
      break;
    // Rect fill or oval, from the picked tool.
    case "shapeRect":
      e.setBrushShape("rect"), e.setRectOval(o.rectOval ?? Yr);
      break;
    // Movement modes
    case "waterfallUp":
    case "waterfallDown":
    case "moveLeft":
    case "moveRight": {
      const [t, c] = Sl[n];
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
      e.setFreezeLevel(0), e.setSeed(Vr());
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
const Io = {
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
}, Yt = Object.fromEntries(
  Object.keys(Io).map((e) => [e, { id: e, name: Io[e][0], help: Io[e][1] }])
), Rl = { circle: "shapeCircle", square: "shapeSquare", rect: "shapeRect" }, Ml = { up: "waterfallUp", down: "waterfallDown", left: "moveLeft", right: "moveRight" }, Cl = /* @__PURE__ */ new Set(["sizeUp", "sizeDown", "undo", "redo"]);
function ua(e, n) {
  if (e.getFreezeLevel() === 0) return !1;
  switch (n.type) {
    case "tool":
      return n.id !== "pause";
    case "paint":
    case "direction":
      return !0;
    case "command":
      return Cl.has(n.id);
  }
}
function Tr(e, n) {
  const o = Jo(n), i = ca(n), a = i && xl(er(e), i);
  switch (o.kind) {
    case "pause":
      return Ve(e, "toggleGlobalFreeze"), {};
    case "shape":
      Ve(e, Rl[o.shape], o.shape === "rect" ? { rectOval: o.flag } : { fuzzyEdges: o.flag });
      break;
    case "mode":
      Ve(e, o.action);
      break;
    case "direction":
      Ve(e, Ml[o.direction], { waterfallVariant: o.waterfall });
      break;
  }
  return a && e.setPairedMovement(a), { panMode: !1 };
}
function Al(e, n) {
  const o = Mt(sa(n));
  for (const i of er(e))
    if ("direction" in i && Mt(i.mode) === o) return i.waterfallVariant;
  return e.getWaterfallVariant();
}
function fa(e, n) {
  return yl(n, Al(e, n));
}
function Ll(e, n, o) {
  switch (n) {
    case "sizeUp":
      return Ve(e, "increaseBrushSize"), {};
    case "sizeDown":
      return Ve(e, "decreaseBrushSize"), {};
    case "zoomIn":
      return Ve(e, "viewZoomIn"), {};
    case "zoomOut":
      return Ve(e, "viewZoomOut"), {};
    case "zoomReset":
      return Ve(e, "viewZoomReset"), {};
    case "screenshot":
      return Ve(e, "saveScreenshot"), {};
    case "record":
      return Ve(e, "recordVideo"), {};
    case "newSeed":
      return Ve(e, "newSeed"), {};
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
function Fl(e, n, o) {
  if (ua(e, n)) return {};
  switch (n.type) {
    case "tool":
      return Tr(e, n.id);
    case "paint":
      return Ve(e, _l(n.id)), { panMode: !1 };
    case "direction":
      return Tr(e, fa(e, n.direction));
    case "command":
      return Ll(e, n.id, o);
  }
}
function Pl(e, n) {
  switch (n.type) {
    case "tool":
    case "paint":
      return n;
    case "direction":
      return { type: "tool", id: fa(e, n.direction) };
    case "command":
      return null;
  }
}
function Bo(e, n) {
  if (ua(e, n)) return !1;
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
function Sr(e) {
  return Kr(e.getFreezeLevel() > 0, e.getDrawMode(), e.getBrushShape(), e.getLiveSource());
}
const Xe = (e) => ({ type: "tool", id: e }), Xt = (e) => ({ type: "paint", id: e }), Gt = (e) => ({ type: "command", id: e }), nr = [
  // Brushes: the bottom row, in toolbox order.
  { key: "z", label: "Z", action: Xe("circle") },
  { key: "x", label: "X", action: Xe("circleFuzzy") },
  { key: "c", label: "C", action: Xe("square") },
  { key: "v", label: "V", action: Xe("squareFuzzy") },
  { key: "b", label: "B", action: Xe("rect") },
  { key: "n", label: "N", action: Xe("oval") },
  { key: "[", label: "[", action: Gt("sizeDown"), repeat: !0 },
  { key: "]", label: "]", action: Gt("sizeUp"), repeat: !0 },
  // Movement: the home row, in toolbox order. Arrows keep the current
  // waterfall / straight variant.
  { key: " ", label: "Space", action: Xe("pause"), preventDefault: !0 },
  { key: "a", label: "A", action: Xe("live") },
  { key: "s", label: "S", action: Xe("flow") },
  { key: "d", label: "D", action: Xe("shuffle") },
  { key: "f", label: "F", action: Xe("trickle") },
  { key: "arrowup", label: "Up", action: { type: "direction", direction: "up" }, preventDefault: !0 },
  { key: "arrowdown", label: "Down", action: { type: "direction", direction: "down" }, preventDefault: !0 },
  { key: "arrowleft", label: "Left", action: { type: "direction", direction: "left" }, preventDefault: !0 },
  { key: "arrowright", label: "Right", action: { type: "direction", direction: "right" }, preventDefault: !0 },
  { key: "g", label: "G", action: Xe("freeze") },
  { key: "h", label: "H", action: Xe("erase") },
  // Paints: in color-box order, the first four on the number row and the
  // last four on the top row.
  { key: "1", label: "1", action: Xt("empty") },
  { key: "2", label: "2", action: Xt("bright") },
  { key: "3", label: "3", action: Xt("gem") },
  { key: "4", label: "4", action: Xt("static") },
  { key: "q", label: "Q", action: Xt("solid1") },
  { key: "w", label: "W", action: Xt("solid2") },
  { key: "e", label: "E", action: Xt("solid3") },
  { key: "r", label: "R", action: Xt("solidCycle") },
  // System: mnemonics. Glow, warp, record and screenshot are menu-only.
  { key: "=", label: "+", action: Gt("zoomIn"), repeat: !0 },
  { key: "+", label: "+", action: Gt("zoomIn"), repeat: !0 },
  { key: "-", label: "-", action: Gt("zoomOut"), repeat: !0 },
  { key: "0", label: "0", action: Gt("zoomReset"), repeat: !0 },
  { key: "escape", label: "Esc", action: Gt("escape") },
  { key: "m", label: "M", action: Gt("newSeed"), adminOnly: !0 }
], Dl = ["\\", "k", "i"];
function Il(e, n) {
  return e.type === n.type && "id" in e && e.id === n.id;
}
function Bl(e, n) {
  if (e.metaKey || e.ctrlKey || e.altKey) return null;
  const o = e.key.toLowerCase(), i = nr.find((a) => a.key === o);
  return !i || n.dialogOpen && !(i.action.type === "command" && i.action.id === "escape") || e.repeat && !i.repeat || i.adminOnly && !n.isAdmin ? null : i;
}
function Ul(e) {
  switch (e.type) {
    case "tool":
      return Yo[e.id].name;
    case "paint":
      return qo[e.id].name;
    case "command":
      return Yt[e.id].name;
  }
}
function da(e) {
  return nr.find((n) => Il(n.action, e))?.label ?? "";
}
function jn(e) {
  const n = da(e), o = Ul(e);
  return n ? `${o} (${n})` : o;
}
function bo(e, n) {
  return `${n ? "Cmd" : "Ctrl"}+${e === "redo" ? "Shift+" : ""}Z`;
}
function Ge({ keys: e, text: n, label: o }) {
  const i = e.map((a) => {
    const t = nr.find((c) => c.key === a);
    if (!t) throw new Error(`[sketch-engine] help names unbound key ${JSON.stringify(a)}`);
    return t;
  });
  return {
    keys: e,
    label: o ?? [...new Set(i.map((a) => a.label))].join(", "),
    text: n,
    adminOnly: i.every((a) => a.adminOnly === !0)
  };
}
const po = (e, n) => ({ keys: [], label: e, text: n, adminOnly: !1 });
function Fn(e, n) {
  return { title: e, rows: n, adminOnly: n.every((o) => o.adminOnly) };
}
function zl(e) {
  return [
    Fn("Brushes", [
      Ge({ keys: ["z", "x"], text: "Round, fuzzy round" }),
      Ge({ keys: ["c", "v"], text: "Square, fuzzy square" }),
      Ge({ keys: ["b", "n"], text: "Fill box, fill ellipse" }),
      Ge({ keys: ["[", "]"], text: "Smaller, larger (or scroll)" })
    ]),
    Fn("Movement", [
      Ge({ keys: [" "], text: "Pause / play" }),
      Ge({ keys: ["a", "s", "d", "f"], text: "Live stamp, flow, shuffle, trickle" }),
      Ge({ keys: ["arrowup", "arrowdown", "arrowleft", "arrowright"], label: "Arrows", text: "Up, down, left, right" }),
      Ge({ keys: ["g", "h"], text: "Freeze, erase movement" })
    ]),
    Fn("Paints", [
      Ge({ keys: ["1", "2", "3", "4"], text: "Dark background, light background, gem, static" }),
      Ge({ keys: ["q", "w", "e", "r"], text: "Solid 1-3, color cycle" })
    ]),
    Fn("Edit", [
      po(bo("undo", e), "Undo (two-finger tap)"),
      po(bo("redo", e), "Redo (three-finger tap)")
    ]),
    Fn("View", [
      Ge({ keys: ["=", "+", "-", "0"], text: "Zoom in, out, actual size" }),
      po("Ctrl+drag", "Pan (two-finger drag)"),
      po("Ctrl+scroll", "Zoom at pointer (pinch)"),
      Ge({ keys: ["escape"], text: "Exit fullscreen, close dialogs" })
    ]),
    Fn("Admin", [
      Ge({ keys: ["m"], text: "New seed" })
    ])
  ];
}
[...yo];
function Rr(e, n) {
  return n === "live" && e.getLiveSource() !== null ? "liveArmed" : n === "pause" && e.getFreezeLevel() > 0 ? "paused" : n;
}
const Ol = {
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
function pa(e, n) {
  let o = [...e];
  for (let i = 0; i < n; i++)
    o = o.map((a, t) => o.map((c) => c[t]).reverse().join(""));
  return o;
}
const Nl = [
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
], Hl = [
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
], Mr = [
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
], Xl = { up: 0, right: 1, down: 2, left: 3 };
function Vt(e) {
  const n = Jo(e);
  if (n.kind !== "direction") throw new Error(`[sketch-engine] ${e} is not a direction`);
  return pa(n.waterfall ? Hl : Nl, Xl[n.direction]);
}
const Gl = {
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
  shuffle: Mr,
  trickle: pa(Mr, 1),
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
  waterfallUp: Vt("waterfallUp"),
  straightUp: Vt("straightUp"),
  waterfallDown: Vt("waterfallDown"),
  straightDown: Vt("straightDown"),
  moveLeft: Vt("moveLeft"),
  straightLeft: Vt("straightLeft"),
  moveRight: Vt("moveRight"),
  straightRight: Vt("straightRight"),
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
}, Vl = {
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
}, Wl = {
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
}, Cr = [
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
], Yl = ["circle", "circleFuzzy", "square", "squareFuzzy", "rect", "oval"], ql = {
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
function $l(e, n) {
  const o = Array.from({ length: 16 }, () => Array(16).fill(".")), i = ql[e], a = { rows: Cr, x: 16 - Cr[0].length, y: 0 }, t = { rows: i, x: 0, y: 16 - i.length }, [c, p] = n ? [t, a] : [a, t], u = (v, m) => v.rows.forEach((f, y) => [...f].forEach((T, k) => {
    T !== "." && m(v.x + k, v.y + y, T);
  }));
  return u(c, (v, m, f) => {
    o[m][v] = f;
  }), u(p, (v, m) => {
    for (let f = -1; f <= 1; f++) for (let y = -1; y <= 1; y++)
      o[m + f]?.[v + y] !== void 0 && (o[m + f][v + y] = ".");
  }), u(p, (v, m, f) => {
    o[m][v] = f;
  }), o.map((v) => v.join(""));
}
function Kl(e) {
  return Yl.find((n) => tr(e, n)) ?? "circle";
}
const Zl = 0.012, jl = 10;
function Ql(e, n, o) {
  return Ko(e, n * Math.exp(o * Zl));
}
function Ar(e) {
  return e < jl;
}
function Jl(e, n, o) {
  return e < n + o / 2 ? 1 : -1;
}
const es = 0.1, ts = 0.9, ns = (e) => Math.min(1, Math.max(0, e)), or = (e) => 0.5 / e;
function ma(e, n, o) {
  return Math.min(Math.max(e, Math.min(n, o)), Math.max(n, 1 - o));
}
function os(e, n, o) {
  if (n <= 1) return { pos: 0, size: 1 };
  const i = or(n), a = (o - i) / (1 - 2 * i);
  return { pos: ns(e === "x" ? a : 1 - a), size: Math.min(1, 1 / n) };
}
function rs(e, n, o, i, a) {
  if (a <= 0) return o;
  const t = or(n), c = i / a * (1 - 2 * t);
  return ma(e === "x" ? o + c : o - c, o, t);
}
function as(e, n, o, i, a) {
  const t = i * (a ? ts : es) / n;
  return ma(e === "x" ? o + t : o - t, o, or(n));
}
function is(e) {
  return e.slice(0, 8).toLowerCase().replace(/[^a-z0-9]/g, "") || "x";
}
function Lr(e) {
  return `${is(e)} · Sk3tch`;
}
function ls() {
  const e = [];
  return {
    listen(n, o, i, a) {
      const t = i;
      n.addEventListener(o, t, a), e.push(() => n.removeEventListener(o, t, a));
    },
    add(n) {
      e.push(n);
    },
    run() {
      for (const n of e.splice(0).reverse()) n();
    }
  };
}
function ss(e, n) {
  let o = e, i = null;
  function a() {
    i === null && (i = requestAnimationFrame(() => {
      i = null, n();
    }));
  }
  return {
    get: () => o,
    set(t) {
      o = { ...o, ...t }, a();
    },
    schedule: a,
    cancel() {
      i !== null && cancelAnimationFrame(i), i = null;
    }
  };
}
const ha = 8, ka = 86, ga = 136, va = 8, cs = 22, xo = 350, us = xo * 4 / 3 + ka + 2 * ha, fs = xo + ga + 2 * ha, ds = xo * 4 / 3 + ka - va, ps = xo + ga - va - cs;
function ms({ width: e, height: n, frame: o }) {
  return !(e > 0) || !(n > 0) ? { compact: !1 } : o === "host" ? { compact: e < ds || n < ps } : { compact: e < us || n < fs };
}
function wo(e, n) {
  const o = Math.max(...e.map((t) => t.length)), i = e.length;
  let a = "";
  return e.forEach((t, c) => {
    let p = 0;
    for (; p < t.length; ) {
      const u = t[p];
      let v = p + 1;
      for (; v < t.length && t[v] === u; ) v++;
      const m = Ol[u];
      m && (a += `<rect x="${p}" y="${c}" width="${v - p}" height="1" style="fill:var(${m})"/>`), p = v;
    }
  }), `<svg class="${n}" style="--w:${o};--h:${i}" viewBox="0 0 ${o} ${i}" shape-rendering="crispEdges" aria-hidden="true">${a}</svg>`;
}
const ba = (e) => e === "live" || e === "liveArmed";
function hs(e, n) {
  return ba(e) ? `${e}:${n}` : e;
}
function ks(e, n) {
  return ba(e) ? wo($l(n, e === "liveArmed"), "p95-icon") : wo(Gl[e], "p95-icon");
}
function gs(e) {
  return wo(Vl[e], "p95-icon");
}
const Fr = "p95-paint-styles", vs = [
  { theme: "gray", label: "Standard" },
  { theme: "win95", label: "Classic" },
  { theme: "bw", label: "1-Bit" }
], bs = "For Help, click Help Topics on the Help Menu.", Pr = "Hides the controls. Esc brings them back.", Dr = "Only available on Chrome", ws = "Drag to pan, scroll to zoom. Hold Ctrl to do both with any tool.", Ir = "Closes Collect.", Br = "Minting limit reached", _s = "You won't be able to get this QR code back. Close it?", ys = "Are you sure? This will clear everything and start a new Sk3tch.", xs = 280, Es = 0.1;
function Ts(e = document) {
  if (e.getElementById(Fr)) return;
  const n = e.createElement("style");
  n.id = Fr, n.textContent = [bl, wl].join(`
`), e.head.appendChild(n);
}
function Ss(e) {
  const n = e;
  return n ? n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.tagName === "SELECT" || n.isContentEditable === !0 : !1;
}
function S(e, n = "", o = {}) {
  const i = document.createElement(e);
  n && (i.className = n);
  for (const [a, t] of Object.entries(o)) i.setAttribute(a, t);
  return i;
}
function fe(e, ...n) {
  for (const o of n) e.appendChild(o);
}
function Ur(e, n) {
  const o = S("tr"), i = S("td");
  i.textContent = e;
  const a = S("td");
  return a.textContent = n, fe(o, i, a), o;
}
function it(e) {
  return wo(Wl[e], "p95-glyph");
}
function Rs(e, n = 38) {
  if (e.length <= n) return e;
  const o = Math.floor((n - 3) / 2);
  return `${e.slice(0, o)}...${e.slice(e.length - o)}`;
}
const Uo = "http://www.w3.org/2000/svg";
function Ms(e) {
  const n = document.createElementNS(Uo, "svg");
  n.setAttribute("viewBox", `0 0 ${e.size} ${e.size}`), n.setAttribute("shape-rendering", "crispEdges"), n.setAttribute("role", "img"), n.setAttribute("aria-label", "QR code");
  const o = document.createElementNS(Uo, "rect");
  o.setAttribute("width", String(e.size)), o.setAttribute("height", String(e.size)), o.setAttribute("fill", "#fff");
  const i = document.createElementNS(Uo, "path");
  return i.setAttribute("d", e.d), i.setAttribute("fill", "#000"), n.append(o, i), n;
}
function ue(e, n, o) {
  e.getAttribute(n) !== o && (o === null ? e.removeAttribute(n) : e.setAttribute(n, o));
}
function Wt(e, n) {
  e.textContent !== n && (e.textContent = n);
}
function he(e, n) {
  e.hidden !== n && (e.hidden = n);
}
function Cs(e) {
  for (let n = e; n; n = n.parentElement) if (n.hidden) return !0;
  return !1;
}
function As(e, n, o) {
  e.classList.contains(n) !== o && e.classList.toggle(n, o);
}
function zr(e) {
  const n = document.createElement("canvas"), o = typeof n.getContext == "function" ? n.getContext("2d") : null;
  return o ? (n.className = e, { canvas: n, ctx: o }) : null;
}
function Or({ canvas: e, ctx: n }, o) {
  e.width !== o.width && (e.width = o.width), e.height !== o.height && (e.height = o.height), n.putImageData(o, 0, 0);
}
const Nr = /* @__PURE__ */ new WeakMap();
function un(e, n, o) {
  let i = Nr.get(e);
  i || Nr.set(e, i = /* @__PURE__ */ new Map()), i.get(n) !== o && (i.set(n, o), e.style.setProperty(n, o));
}
function Ps(e, n, o = {}) {
  Ts();
  const i = e.getDrawingManager(), a = e.getCanvas(), t = o.mode === "kiosk", c = o.frame === "host", p = window.self !== window.top || window.origin === "null", u = ls();
  let v = !1;
  const m = ss({
    panMode: !1,
    openDialog: null,
    // Host frame: the host shows the window, so it boots in window view.
    fullView: !c,
    theme: o.theme ?? "gray",
    isAdmin: o.isAdmin ?? !1,
    openMenu: null,
    recordingSupported: !0,
    ctrlHeld: !1
  }, ne), f = S("div", "p95-root", c ? { "data-p95-frame": "host" } : {}), y = S("div", "p95-screen"), T = S("div", "p95-window");
  c ? f.appendChild(T) : (f.appendChild(y), y.appendChild(T));
  const k = S("div", "p95-titlebar"), b = S("span", "p95-app-icon");
  b.innerHTML = it("app");
  const z = S("div", "p95-title-text"), I = S("div", "p95-title-btns"), Z = S("button", "p95-title-btn p95-raised", { disabled: "", tabindex: "-1", "aria-hidden": "true" });
  Z.innerHTML = it("minimize");
  const L = S("button", "p95-title-btn p95-raised", { "data-shell": "maximize", "data-help": Pr });
  L.title = "Full View", L.innerHTML = it("maximize");
  const B = S("button", "p95-title-btn p95-raised p95-gap", { disabled: "", tabindex: "-1", "aria-hidden": "true" });
  B.innerHTML = it("close"), fe(I, Z, L, B), fe(k, b, z, I), c || T.appendChild(k);
  const E = S("div", "p95-menubar", { role: "menubar" });
  T.appendChild(E);
  function J(r, s, d = "p95-menu-item") {
    const g = S("button", d, s), R = S("span", "p95-label");
    return R.textContent = r, g.appendChild(R), { btn: g, label: R };
  }
  const M = /* @__PURE__ */ new Map();
  function h(r, s = "p95-menu-item") {
    const d = J(Yt[r].name, { "data-cmd": r }, s);
    return d.btn.title = jn({ type: "command", id: r }), M.set(r, d), d.btn;
  }
  function W(r, s, d = !1) {
    const g = S("div", "p95-menu"), R = J(s, { "data-shell": `${r}-menu`, "aria-haspopup": "true", "aria-expanded": "false" }), C = S("div", d ? "p95-dropdown p95-raised" : "p95-dropdown p95-raised p95-no-checks", { role: "menu" });
    return C.hidden = !0, fe(g, R.btn, C), { wrapper: g, btn: R.btn, label: R.label, panel: C };
  }
  const G = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform ?? ""), ae = bo("undo", G), le = bo("redo", G), oe = J("Collect", { "data-shell": "mint" }, "p95-menu-item p95-primary").btn, q = {
    export: W("export", "Export"),
    edit: W("edit", "Edit"),
    view: W("view", "View", !0)
  }, Te = S("span", "p95-rec-count");
  fe(q.export.btn, Te);
  let Ne = "";
  fe(E, oe, q.export.wrapper, q.edit.wrapper, h("properties")), fe(E, q.view.wrapper, h("help")), o.about && E.appendChild(h("about"));
  function D(r, s, d, g) {
    const R = S("button", "p95-menu-item", { role: "menuitem", ...g }), C = S("span", "p95-check");
    C.innerHTML = it("check");
    const N = S("span", "p95-label");
    N.textContent = s;
    const re = S("span", "p95-shortcut");
    return re.textContent = d, fe(R, C, N, re), r.appendChild(R), { btn: R, label: N };
  }
  function U(r, s, d = da({ type: "command", id: s })) {
    const g = D(r, Yt[s].name, d, { "data-cmd": s, "data-help": Yt[s].help });
    M.set(s, g);
  }
  U(q.export.panel, "record"), U(q.export.panel, "screenshot"), U(q.edit.panel, "undo", ae), U(q.edit.panel, "redo", le), o.newSeed && (q.edit.panel.appendChild(S("div", "p95-separator")), U(q.edit.panel, "newSeedPrompt"));
  const K = q.view.panel, _ = () => {
    K.appendChild(S("div", "p95-separator"));
  };
  U(K, "zoomIn"), U(K, "zoomOut"), U(K, "zoomReset"), _(), U(K, "bloom"), U(K, "warp"), _();
  const $ = vs.map(({ theme: r, label: s }) => ({
    theme: r,
    btn: D(K, s, "", { "data-shell": `theme-${r}`, "data-help": `${s} theme.` }).btn
  }));
  _();
  const X = D(K, "Full View", "", { "data-shell": "full-view", "data-help": Pr }).btn, F = S("div", "p95-body"), Y = S("div", "p95-toolbox"), j = S("div", "p95-tools"), ie = /* @__PURE__ */ new Map();
  function se(r, s) {
    const d = S("button", s, { "data-tool": r, "aria-label": Yo[r].name, "data-help": Yo[r].help });
    return d.title = jn({ type: "tool", id: r }), ie.set(r, d), d;
  }
  const O = (r) => Jo(r).kind === "shape";
  Do.forEach((r, s) => {
    s > 0 && O(Do[s - 1]) && !O(r) && j.appendChild(S("div", "p95-separator p95-tools-divider")), j.appendChild(se(r, "p95-tool p95-raised"));
  });
  const Q = Array.from(j.children), V = S("div", "p95-size p95-sunken", {
    role: "slider",
    "aria-label": "Brush Size",
    "data-help": "Brush size. Tap top or bottom to step, or drag."
  });
  V.title = "Brush Size ([ ])";
  const Fe = S("span");
  Fe.innerHTML = it("up");
  const Ye = S("span", "p95-size-preview"), Be = S("span");
  Be.innerHTML = it("down"), fe(V, Fe, Ye, Be);
  const pe = S("div", "p95-toolbox-head"), _e = S("button", "p95-tool p95-raised", { "data-shell": "pan", "aria-label": "Pan", "data-help": ws });
  _e.title = "Pan (hold Ctrl)", fe(pe, se("pause", "p95-tool p95-raised p95-pause"), _e), fe(Y, pe, S("div", "p95-separator p95-toolbox-divider"), j, V);
  const Pe = S("div", "p95-frame p95-sunken"), Se = S("div", "p95-workspace");
  function ve(r, s, d, g) {
    const R = (ke) => {
      const me = S("button", "p95-scroll-btn p95-raised", {
        tabindex: "-1",
        "data-shell": `scroll-${ke}`,
        "data-help": `Scrolls the view ${ke}.`
      });
      return me.innerHTML = it(ke), me;
    }, C = r === "y" ? "v" : "h", N = S("div", `p95-scroll p95-${C}scroll p95-inactive`, { "data-scroll": C }), re = S("div", "p95-track p95-dither", { "data-help": g }), ee = S("div", "p95-thumb p95-raised");
    re.appendChild(ee);
    const Me = { axis: r, bar: N, back: R(s), track: re, thumb: ee, forward: R(d) };
    return fe(N, Me.back, re, Me.forward), Me;
  }
  const ce = [
    ve("y", "up", "down", "Click to page up or down, or drag the box."),
    ve("x", "left", "right", "Click to page left or right, or drag the box.")
  ], Ue = S("div", "p95-corner"), ye = S("button", "p95-scroll-btn p95-raised", {
    tabindex: "-1",
    "data-shell": "zoom-fit",
    "aria-label": "Zoom to Fit",
    "data-help": Yt.zoomReset.help
  });
  ye.title = jn({ type: "command", id: "zoomReset" }), Ue.appendChild(ye), fe(Pe, Se, ...ce.map((r) => r.bar), Ue), fe(F, Y, Pe), T.appendChild(F);
  const De = S("div", "p95-colorbox"), st = S("div", "p95-current p95-sunken", { "data-help": "The current paint or tool." }), $t = S("span", "p95-current-fill"), ze = S("span", "p95-current-tools p95-dither"), Jn = [S("span", "p95-current-slot"), S("span", "p95-current-slot")];
  fe(ze, ...Jn), fe(st, $t, ze), De.appendChild(st);
  const qe = /* @__PURE__ */ new Map();
  for (const r of ho) {
    const s = S("button", "p95-swatch p95-sunken", { "data-paint": r, "aria-label": qo[r].name, "data-help": qo[r].help });
    s.title = jn({ type: "paint", id: r });
    const d = S("span", "p95-swatch-fill");
    s.appendChild(d), De.appendChild(s), qe.set(r, { btn: s, fill: d });
  }
  let He;
  T.appendChild(De);
  const Ct = S("div", "p95-strip-tools"), ct = S("div", "p95-separator p95-separator-v p95-strip-divider"), $e = S("div", "p95-strip-paints"), ut = Do.filter((r) => !O(r)).map((r) => ie.get(r)), Ie = [...qe.values()].map((r) => r.btn);
  un(f, "--p95-strip-tool-cols", String(Math.ceil(ut.length / 2))), un(f, "--p95-strip-paint-cols", String(Math.ceil(Ie.length / 2)));
  function et(r) {
    if (r !== (Ct.parentNode === De))
      if (r)
        fe(Ct, ...ut), fe($e, st, ...Ie), fe(De, Ct, ct, $e);
      else {
        fe(j, ...Q), fe(De, st, ...Ie);
        for (const s of [Ct, ct, $e]) s.remove();
      }
  }
  const bt = S("div", "p95-statusbar"), wt = S("div", "p95-pane p95-pane-help p95-sunken"), _t = S("div", "p95-pane p95-pane-glitch p95-sunken"), Dn = S("div", "p95-pane p95-pane-coords p95-sunken"), mn = S("span");
  Dn.innerHTML = it("coords"), Dn.appendChild(mn);
  const In = S("div", "p95-grip");
  In.innerHTML = it("grip"), fe(bt, wt, _t, Dn, In), T.appendChild(bt);
  function be(r, s = {}) {
    const d = `Closes ${r}.`, g = S("div", "p95-dialog-overlay");
    g.hidden = !0;
    const R = S("div", `p95-dialog p95-raised ${s.className ?? ""}`.trim(), { role: "dialog", "aria-label": r }), C = S("div", "p95-titlebar"), N = S("div", "p95-title-text");
    N.textContent = r;
    const re = S("div", "p95-title-btns"), ee = S("button", "p95-title-btn p95-raised", { "data-shell": "dialog-close", "aria-label": "Close", "data-help": d });
    ee.innerHTML = it("close"), re.appendChild(ee), fe(C, N, re);
    const Me = S("div", "p95-dialog-body"), ke = S("div", "p95-dialog-actions");
    let me = null;
    return s.ok !== !1 && (me = S("button", "p95-btn p95-raised", { "data-shell": "dialog-close", "data-help": d }), me.textContent = "OK", ke.appendChild(me)), fe(R, C, Me, ke), g.appendChild(R), f.appendChild(g), { overlay: g, body: Me, actions: ke, okBtn: me, closeBtn: ee, onOpen: s.onOpen };
  }
  const eo = be("Help"), Bn = S("table"), te = S("tbody"), Un = [];
  for (const r of zl(G)) {
    const s = S("tr", "p95-help-heading"), d = S("th", "", { colspan: "2" });
    d.textContent = r.title, s.appendChild(d), te.appendChild(s), r.adminOnly && Un.push(s);
    for (const g of r.rows) {
      const R = Ur(g.label, g.text);
      te.appendChild(R), g.adminOnly && Un.push(R);
    }
  }
  Bn.appendChild(te), eo.body.appendChild(Bn);
  const Re = be("Properties", { className: "p95-props", onOpen: zn });
  function zn() {
    const r = [
      ["Name", Lr(e.getSeed())],
      ...La(e.getParams()).map((g) => [g.trait_type, g.value])
    ], s = S("tbody");
    for (const [g, R] of r) s.appendChild(Ur(g, R));
    const d = S("table");
    d.appendChild(s), Re.body.replaceChildren(d);
  }
  const yt = be("Collect", { className: "p95-mint", ok: !1 }), At = S("p", "p95-mint-text"), On = S("div", "p95-progress p95-sunken");
  On.appendChild(S("div", "p95-progress-fill"));
  const Kt = S("div", "p95-mint-qr"), hn = S("p", "p95-mint-url");
  fe(yt.body, At, On, Kt, hn);
  function ft(r, s, d, g) {
    const R = S("button", "p95-btn p95-raised", { "data-shell": d, "data-help": g });
    return R.textContent = s, r.actions.appendChild(R), R;
  }
  const dt = (r, s, d) => ft(yt, r, s, d), Lt = dt("Mint", "mint-confirm", "Mints the piece and shows its QR code."), Zt = dt("Retry", "mint-confirm", "Tries the mint again."), kn = dt("Cancel", "mint-close", Ir), jt = dt("Close", "mint-close", Ir), Ft = dt("Close", "mint-leave", "Closes the QR code for good."), Ke = dt("Back", "mint-back", "Goes back to the QR code."), gn = [Lt, Zt, kn, jt, Ft, Ke];
  let xe = { phase: "confirm" }, pt = !1;
  const mt = be("New Seed", { className: "p95-new-seed", ok: !1 }), vn = S("p", "p95-new-seed-text");
  vn.textContent = ys, mt.body.appendChild(vn);
  const Qt = ft(mt, "OK", "new-seed-confirm", Yt.newSeed.help), xt = ft(mt, "Cancel", "dialog-close", "Closes New Seed."), Pt = be("About", { className: "p95-about" });
  if (o.about) {
    const r = S("p", "p95-about-text");
    r.textContent = o.about.text;
    const s = S("p", "p95-about-text");
    s.textContent = "View the full standalone app ";
    const d = S("a", "p95-about-link", { href: o.about.url, target: "_blank", rel: "noopener noreferrer" });
    d.textContent = "here";
    const g = S("span");
    g.textContent = ".", fe(s, d, g), fe(Pt.body, r, s);
  }
  const Oe = {
    help: eo,
    properties: Re,
    mint: yt,
    newSeed: mt,
    about: Pt
  }, Nn = [
    ...Object.values(Oe).flatMap((r) => r.okBtn ? [r.closeBtn, r.okBtn] : [r.closeBtn]),
    ...gn,
    Qt,
    xt
  ];
  yt.closable = () => xe.phase !== "minting";
  function to() {
    const { openDialog: r } = m.get();
    return r !== null && Oe[r].closable?.() === !1;
  }
  function Et() {
    if (to()) return;
    const r = xe;
    if (m.get().openDialog === "mint" && (r.phase === "done" || r.phase === "leaving")) {
      xe = { ...r, phase: r.phase === "done" ? "leaving" : "done" }, m.schedule();
      return;
    }
    m.set({ openDialog: null });
  }
  let bn = null;
  function Ce() {
    switch (xe.phase) {
      case "confirm":
        return Lt;
      case "done":
        return jt;
      case "leaving":
        return Ke;
      case "error":
        return Zt;
      case "limit":
        return jt;
      case "minting":
        return null;
    }
  }
  function Dt() {
    if (xe === bn) return !1;
    bn = xe;
    const r = xe, s = r.phase === "done" && !r.claimed, d = r.phase === "confirm" ? "Mint this sketch and get its QR code." : r.phase === "minting" ? "Minting..." : r.phase === "error" ? r.message : r.phase === "limit" ? Br : r.phase === "leaving" ? _s : r.claimed ? "Minting..." : r.qr ? "" : "QR code could not be generated";
    return Wt(At, d), he(At, !d), he(On, r.phase !== "minting"), Kt.replaceChildren(), s && r.qr && Kt.appendChild(Ms(r.qr)), he(Kt, !(s && r.qr)), Wt(hn, s ? Rs(r.url) : ""), ue(hn, "title", s ? r.url : null), he(hn, !s), he(Lt, r.phase !== "confirm"), he(kn, r.phase !== "confirm"), he(Zt, r.phase !== "error"), he(jt, r.phase !== "done" && r.phase !== "error" && r.phase !== "limit"), he(Ft, r.phase !== "leaving"), he(Ke, r.phase !== "leaving"), he(yt.actions, r.phase === "minting"), ue(yt.closeBtn, "disabled", r.phase === "minting" ? "" : null), !0;
  }
  const It = a.parentNode, Bt = a.nextSibling;
  Se.appendChild(a), n.appendChild(f);
  const tt = fl(a, e, f);
  tt.setRotated(!1), u.add(() => tt.destroy());
  function Jt(r) {
    if ((t || p) && (r === "record" || r === "screenshot")) return !1;
    const s = e.getRecordingStatus();
    return r === "record" ? m.get().recordingSupported && s !== "finishing" : r === "screenshot" || r === "newSeed" || r === "newSeedPrompt" || r === "warp" ? s === "idle" : !0;
  }
  function Ut(r) {
    return r.type === "command" && !Jt(r.id) ? !1 : Bo(e, r);
  }
  let ht = null, wn = null;
  function Ze(r) {
    if (!Ut(r)) return;
    const s = Pl(e, r);
    s && !(s.type === "tool" && s.id === "pause") && (ht = s.type === "tool" ? ie.get(s.id) : qe.get(s.id).btn, wn = ht);
    const d = Fl(e, r, m.get());
    d.fullView !== void 0 ? je(d.fullView) : m.set(d), tt.refresh();
  }
  function je(r) {
    Qe.reset(), wn = ht, m.set(r ? { fullView: r, panMode: !1, openMenu: null } : { fullView: r, panMode: !1 });
  }
  function zt(r) {
    Qe.reset(), r && e.cancelRectDrag(), wn = r ? _e : ht, m.set({ panMode: r });
  }
  function Ee(r) {
    m.set({ openMenu: m.get().openMenu === r ? null : r });
  }
  function _n(r) {
    switch (r) {
      case "maximize":
      case "full-view":
        je(!0);
        break;
      case "mint":
        pt || o.onMint?.();
        break;
      case "export-menu":
        e.getRecordingStatus() === "idle" ? Ee("export") : (m.get().openMenu && m.set({ openMenu: null }), Ze({ type: "command", id: "record" }));
        break;
      case "edit-menu":
        Ee("edit");
        break;
      case "view-menu":
        Ee("view");
        break;
      case "dialog-close":
      case "mint-close":
      case "mint-back":
        Et();
        break;
      case "mint-leave":
        m.set({ openDialog: null });
        break;
      case "mint-confirm":
        o.onMintConfirm?.();
        break;
      case "new-seed-confirm":
        Et(), Ze({ type: "command", id: "newSeed" });
        break;
      case "scroll-up":
        Ot("y", -1, !1);
        break;
      case "scroll-down":
        Ot("y", 1, !1);
        break;
      case "scroll-left":
        Ot("x", -1, !1);
        break;
      case "scroll-right":
        Ot("x", 1, !1);
        break;
      case "pan":
        zt(!m.get().panMode);
        break;
      case "zoom-fit":
        Ze({ type: "command", id: "zoomReset" });
        break;
    }
  }
  for (const [r, s] of ie) u.listen(s, "click", () => Ze({ type: "tool", id: r }));
  for (const [r, { btn: s }] of qe) u.listen(s, "click", () => Ze({ type: "paint", id: r }));
  for (const [r, { btn: s }] of M)
    u.listen(s, "click", () => {
      m.get().openMenu && m.set({ openMenu: null }), Ze({ type: "command", id: r });
    });
  const yn = Object.values(q).map((r) => r.btn), kt = [
    L,
    oe,
    ...yn,
    X,
    ...Nn,
    ...ce.flatMap((r) => [r.back, r.forward]),
    _e,
    ye
  ];
  for (const r of kt)
    u.listen(r, "click", () => _n(r.getAttribute("data-shell")));
  for (const { theme: r, btn: s } of $) u.listen(s, "click", () => m.set({ theme: r, openMenu: null }));
  let nt = !1;
  u.listen(f, "pointerdown", (r) => {
    nt = !1;
    const { openMenu: s, openDialog: d } = m.get(), g = r.target;
    (s ? !q[s].wrapper.contains(g) && !yn.some((C) => C.contains(g)) : d !== null && g === Oe[d].overlay) && (r.preventDefault(), r.stopPropagation(), nt = !0, s ? m.set({ openMenu: null }) : Et());
  }, { capture: !0 }), u.listen(f, "click", (r) => {
    !nt || r.detail === 0 || (nt = !1, r.preventDefault(), r.stopPropagation());
  }, { capture: !0 });
  let Ae = null;
  u.listen(V, "pointerdown", (r) => {
    if (!(!Sr(e) || r.button !== 0)) {
      r.preventDefault();
      try {
        V.setPointerCapture(r.pointerId);
      } catch {
      }
      Ae = { id: r.pointerId, y: r.clientY, size: i.getBrushSize(), moved: 0 };
    }
  }), u.listen(V, "pointermove", (r) => {
    if (!Ae || r.pointerId !== Ae.id) return;
    const s = Ae.y - r.clientY;
    Ae.moved = Math.max(Ae.moved, Math.abs(s)), !Ar(Ae.moved) && (i.setBrushSize(Ql(i.getBrushSizeOptions(), Ae.size, s)), tt.refresh(), H());
  }), u.listen(V, "pointerup", (r) => {
    if (!Ae || r.pointerId !== Ae.id) return;
    const { y: s, moved: d } = Ae;
    if (Ae = null, !Ar(d)) return;
    const g = V.getBoundingClientRect();
    Ze({ type: "command", id: Jl(s, g.top, g.height) > 0 ? "sizeUp" : "sizeDown" });
  }), u.listen(V, "pointercancel", () => {
    Ae = null;
  });
  function no(r, s) {
    const d = e.getViewCenter();
    e.setViewCenter(r === "x" ? s : d.x, r === "y" ? s : d.y);
  }
  function Ot(r, s, d) {
    const g = e.getViewZoom();
    if (g <= 1) return;
    const R = e.getViewCenter();
    no(r, as(r, g, r === "x" ? R.x : R.y, s, d));
  }
  for (const { axis: r, track: s, thumb: d } of ce) {
    u.listen(s, "pointerdown", (C) => {
      if (C.target === d || C.button > 0 || e.getViewZoom() <= 1) return;
      C.preventDefault();
      const N = d.getBoundingClientRect();
      Ot(r, (r === "y" ? C.clientY < N.top : C.clientX < N.left) ? -1 : 1, !0);
    });
    let g = null;
    u.listen(d, "pointerdown", (C) => {
      if (C.button > 0 || e.getViewZoom() <= 1) return;
      C.preventDefault();
      try {
        d.setPointerCapture(C.pointerId);
      } catch {
      }
      const N = e.getViewCenter();
      g = r === "y" ? { id: C.pointerId, from: C.clientY, center: N.y, travel: s.clientHeight - d.clientHeight } : { id: C.pointerId, from: C.clientX, center: N.x, travel: s.clientWidth - d.clientWidth };
    }), u.listen(d, "pointermove", (C) => {
      const N = e.getViewZoom();
      if (!g || C.pointerId !== g.id || N <= 1) return;
      const re = (r === "y" ? C.clientY : C.clientX) - g.from;
      no(r, rs(r, N, g.center, re, g.travel));
    });
    const R = (C) => {
      g && C.pointerId === g.id && (g = null);
    };
    u.listen(d, "pointerup", R), u.listen(d, "pointercancel", R);
  }
  const en = (r, s) => e.toSimCoords(r, s, !1), Hn = () => {
    const { panMode: r, fullView: s } = m.get();
    return r && !s;
  }, Qe = vl(e, en, Hn, {
    active: () => m.get().fullView,
    onTap: () => je(!1)
  }, (r) => {
    m.get().fullView || Ze({ type: "command", id: r === 2 ? "undo" : "redo" });
  });
  u.add(() => Qe.destroy());
  let Tt = null;
  function tn() {
    let r = "0,0";
    if (Tt) {
      const { width: s, height: d } = e.getSimSize(), g = e.toSimCoords(Tt.x, Tt.y, !1), R = g.x >= 0 && g.x < s && g.y > 0 && g.y <= d, C = e.getViewZoom(), N = e.getViewCenter(), re = Math.floor((N.x + (g.x / s - 0.5) / C) * s), ee = Math.floor(d - (N.y + (g.y / d - 0.5) / C) * d);
      R && re >= 0 && re < s && ee >= 0 && ee < d && (r = `${re + 1},${ee + 1}`);
    }
    Wt(mn, r);
  }
  function xn(r) {
    Tt = { x: r.clientX, y: r.clientY }, tn();
  }
  const oo = (r) => {
    if (m.get().fullView)
      if (r.stopPropagation(), r.type === "pointerdown") {
        r.preventDefault();
        try {
          f.setPointerCapture(r.pointerId);
        } catch {
        }
        Qe.down(r);
      } else r.type === "pointermove" ? Qe.move(r) : Qe.up(r);
  };
  for (const r of ["pointerdown", "pointermove", "pointerup", "pointercancel"])
    u.listen(f, r, oo, { capture: !0 });
  u.listen(a, "pointerdown", (r) => {
    xn(r), a.setPointerCapture(r.pointerId), Qe.down(r);
  }), u.listen(a, "pointermove", (r) => {
    xn(r), Qe.move(r);
  }), u.listen(a, "pointerleave", () => {
    Tt = null, tn();
  });
  const ro = (r) => Qe.up(r);
  u.listen(a, "pointerup", ro), u.listen(a, "pointercancel", ro), u.listen(f, "contextmenu", (r) => {
    (r.target === a || m.get().fullView) && r.preventDefault();
  }), u.listen(a, "wheel", (r) => {
    if (m.get().fullView && !r.ctrlKey || r.deltaX === 0 && r.deltaY === 0) return;
    r.preventDefault();
    const s = pl(e, r, en, Hn());
    s && (tt.refresh(), s === "size" && H());
  }, { passive: !1 });
  function Xn(r, s, d) {
    const g = (C) => {
      C.key === r && d(C.type === "keydown");
    }, R = (C) => d(C[s]);
    u.listen(window, "keydown", g), u.listen(window, "keyup", g), u.listen(window, "blur", () => d(!1)), u.listen(f, "pointermove", R), u.listen(f, "pointerdown", R);
  }
  Xn("Control", "ctrlKey", (r) => {
    m.get().ctrlHeld !== r && m.set({ ctrlHeld: r });
  });
  function Gn(r) {
    e.getRectConstrain() !== r && (e.setRectConstrain(r), tt.setRectConstrain(r));
  }
  Xn("Shift", "shiftKey", Gn), u.add(() => Gn(!1));
  let ot = null;
  const Eo = [
    L,
    X,
    V,
    st,
    _e,
    ye,
    ...Nn,
    // Mint carries help only while disabled.
    oe,
    // Dropdown items only: the menu bar's own command buttons carry no help.
    ...[...M.values()].map((r) => r.btn).filter((r) => r.getAttribute("role") === "menuitem"),
    ...ie.values(),
    ...[...qe.values()].map((r) => r.btn),
    ...$.map((r) => r.btn),
    ...ce.flatMap((r) => [r.back, r.track, r.forward])
  ];
  for (const r of Eo)
    u.listen(r, "pointerenter", () => {
      ot !== r && (ot = r, m.schedule());
    }), u.listen(r, "pointerleave", () => {
      ot === r && (ot = null, m.schedule());
    });
  let rt = !0;
  u.listen(window, "keydown", (r) => {
    if (!rt || Ss(r.target)) return;
    const s = m.get(), d = r.key.toLowerCase();
    if (d === "escape" && e.cancelRectDrag()) {
      tt.refresh(), m.schedule();
      return;
    }
    if (d === "escape" && s.openMenu) {
      m.set({ openMenu: null });
      return;
    }
    if (d === "escape" && to()) return;
    if (d === "escape" && s.openDialog === "mint") {
      Et();
      return;
    }
    if ((r.ctrlKey || r.metaKey) && !r.altKey && d === "z") {
      if (s.openDialog) return;
      r.preventDefault(), r.repeat || Ze({ type: "command", id: r.shiftKey ? "redo" : "undo" });
      return;
    }
    if (Dl.includes(d)) {
      !r.metaKey && !r.ctrlKey && !r.altKey && !r.repeat && !s.openDialog && o.onHostKey?.(d);
      return;
    }
    const g = Bl(r, { isAdmin: s.isAdmin, dialogOpen: s.openDialog !== null });
    g && (g.preventDefault && r.preventDefault(), Ze(g.action));
  });
  let nn = { x: 0, y: 0 };
  function En() {
    const r = nn, s = m.get().fullView || r.x === 0 && r.y === 0 ? "" : `translate(${r.x}px, ${r.y}px)`;
    un(T, "transform", s);
  }
  let gt = null;
  const ge = (r) => {
    gt && r.pointerId === gt.id && (gt = null);
  }, ao = (r, s, d, g, R) => {
    const C = d - (r - R), N = g - (s - R);
    return C <= N ? [C, N] : [0, 0];
  }, To = (r, s) => {
    if (I.contains(r.target) || r.button !== 0 || m.get().fullView) return;
    r.preventDefault();
    try {
      s.setPointerCapture(r.pointerId);
    } catch {
    }
    const d = T.getBoundingClientRect(), g = f.getBoundingClientRect(), R = nn, [C, N] = ao(d.left, d.right, g.left, g.right, R.x), [re, ee] = ao(d.top, d.bottom, g.top, g.bottom, R.y);
    gt = { id: r.pointerId, x: r.clientX, y: r.clientY, from: R, min: { x: C, y: re }, max: { x: N, y: ee } };
  }, io = (r) => {
    const s = gt;
    if (!s || r.pointerId !== s.id) return;
    const d = Math.min(s.max.x, Math.max(s.min.x, Math.round(s.from.x + r.clientX - s.x))), g = Math.min(s.max.y, Math.max(s.min.y, Math.round(s.from.y + r.clientY - s.y)));
    nn = { x: d, y: g }, En();
  };
  if (!c && !t)
    for (const r of [k, In])
      u.listen(r, "pointerdown", (s) => To(s, r)), u.listen(r, "pointermove", io), u.listen(r, "pointerup", ge), u.listen(r, "pointercancel", ge);
  let lo = Number.NaN, Vn = -1, Tn = -1;
  function on() {
    if (v) return;
    (f.clientWidth !== Vn || f.clientHeight !== Tn) && (Vn = f.clientWidth, Tn = f.clientHeight, gt = null, nn = { x: 0, y: 0 }, En());
    const r = ms({ width: f.clientWidth, height: f.clientHeight, frame: o.frame });
    ue(f, "data-p95-layout", r.compact ? "compact" : "regular"), et(r.compact);
    const s = a.clientWidth * window.devicePixelRatio >= a.width;
    a.style.imageRendering = s ? "pixelated" : "";
    const d = a.clientWidth / a.width, g = a.clientHeight / a.height, R = g > 0 ? d / g : 1;
    R !== lo && (lo = R, i.setDisplayAspectCompensation(R));
  }
  on();
  const rn = new ResizeObserver(on);
  rn.observe(f), rn.observe(a), u.listen(window, "resize", on), u.add(() => {
    rn.disconnect(), a.style.imageRendering = "", i.setDisplayAspectCompensation(1);
  }), u.add(e.onModeStateChange(() => {
    tt.refresh(), m.schedule();
  })), u.add(e.onRecordingStateChange(() => m.schedule())), u.add(e.onRecordingCountdownChange(() => m.schedule())), u.add(e.onSeedChange(() => m.schedule())), u.add(e.onHistoryChange(() => m.schedule()));
  let so = !1;
  u.add(e.onViewChange(() => {
    A(), e.getViewZoom() > 1 !== so && m.schedule();
  }));
  const at = /* @__PURE__ */ new Map();
  let an = "";
  function Wn() {
    const r = `${a.width}x${a.height}`;
    if (r === an) return;
    const s = an !== "";
    an = r, on();
    let d = at.get(r);
    d || (d = Pi(a.width, a.height).catch(() => !1), at.set(r, d)), s && m.get().recordingSupported && m.set({ recordingSupported: !1 }), d.then((g) => {
      !v && an === r && m.get().recordingSupported !== g && m.set({ recordingSupported: g });
    });
  }
  Wn();
  let Nt = null;
  function So(r) {
    if (Nt?.cancel(), Nt = null, typeof a.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = a.getBoundingClientRect();
    if (!s.width || !s.height) return;
    const d = r.left - s.left, g = r.top - s.top, R = r.width / s.width, C = r.height / s.height;
    Se.classList.add("p95-zooming");
    const N = a.animate(
      [{ transform: `translate(${d}px, ${g}px) scale(${R}, ${C})` }, { transform: "none" }],
      { duration: xs, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    );
    Nt = N;
    const re = () => {
      Nt === N && (Nt = null), Se.classList.remove("p95-zooming");
    };
    N.onfinish = re, N.oncancel = re;
  }
  u.add(() => Nt?.cancel());
  const Sn = /* @__PURE__ */ new Map();
  function Rn(r, s) {
    const d = Kl(e), g = hs(s, d);
    Sn.get(r) !== g && (Sn.set(r, g), r.innerHTML = ks(s, d));
  }
  function St(r, s) {
    Sn.get(r) !== s && (Sn.set(r, s), r.innerHTML = gs(s));
  }
  let Yn = null, Mn = null, qn = null, ln = null;
  const sn = /* @__PURE__ */ new Map();
  let Cn = 0, Ht = null;
  const co = { solid1: 0, solid2: 1, solid3: 2 };
  function l(r) {
    const s = co[r];
    return s === void 0 ? "" : `rgb(${e.getParams().palette.colors[s].map((d) => Math.round(d * 255)).join(",")})`;
  }
  function x(r) {
    const s = e.renderPaintSamples(ho, Math.round(e.getSimSize().height * Es));
    if (s && (ln = r, Cn++, typeof ImageData == "function"))
      for (const d of s) {
        const g = new ImageData(d.data, d.width, d.height);
        sn.set(d.mode, g);
        const R = qe.get(d.mode);
        R && (R.sample === void 0 && (R.sample = zr("p95-swatch-sample"), R.sample && R.btn.appendChild(R.sample.canvas)), R.sample && Or(R.sample, g));
      }
  }
  function w() {
    const r = e.getSeed();
    if (r !== qn) {
      qn = r, sn.clear(), Cn++;
      for (const [ee, { fill: Me }] of qe) Me.style.background = l(ee);
    }
    r !== ln && x(r);
    for (const [ee, { btn: Me, fill: ke, sample: me }] of qe) {
      const de = !!me && sn.has(ee);
      he(ke, de), me && he(me.canvas, !de), ue(Me, "aria-pressed", String(Er(e, ee))), ue(Me, "aria-disabled", Bo(e, { type: "paint", id: ee }) ? null : "true");
    }
    const s = ho.find((ee) => Er(e, ee)) ?? null, { panMode: d, ctrlHeld: g } = m.get(), R = [];
    e.getFreezeLevel() > 0 && R.push("pause"), (d || g) && R.push("pan");
    const C = R.length ? R : Tl(e);
    if (ue(st, "data-current-paint", s), ue(st, "data-current-tool", C.length ? C.join(" ") : null), ue(ze, "data-count", C.length ? String(C.length) : null), he(ze, !C.length), Jn.forEach((ee, Me) => {
      const ke = C[Me];
      he(ee, !ke), ke === "pan" ? St(ee, "pan") : ke === "pause" ? Rn(ee, "pause") : ke && Rn(ee, Rr(e, ke));
    }), Ht && Ht.paint === s && Ht.version === Cn) return;
    Ht = { paint: s, version: Cn };
    const N = s ? sn.get(s) : void 0;
    N && He === void 0 && (He = zr("p95-current-sample"), He && st.appendChild(He.canvas)), N && He && Or(He, N);
    const re = !!N && !!He;
    he($t, re), He && he(He.canvas, !re), $t.style.background = s ? l(s) : "";
  }
  function A() {
    tn();
    const r = e.getViewZoom(), s = e.getViewCenter();
    for (const { axis: d, bar: g, thumb: R } of ce) {
      As(g, "p95-inactive", r <= 1);
      const C = os(d, r, d === "x" ? s.x : s.y);
      un(R, "--p95-thumb-pos", C.pos.toFixed(3)), un(R, "--p95-thumb-size", C.size.toFixed(3));
    }
    he(ye, r <= 1);
  }
  function H() {
    un(V, "--p95-size-f", Va(i.getBrushSizeOptions(), i.getBrushSize()).toFixed(3));
  }
  function ne() {
    if (v) return;
    Wn();
    const r = m.get(), s = e.getRecordingStatus();
    r.fullView && (Tt = null), A(), ue(f, "data-p95-theme", r.theme);
    const d = r.fullView ? "full" : "window";
    let g = null;
    d !== Yn && (g = Yn !== null ? a.getBoundingClientRect() : null, Yn = d, f.setAttribute("data-p95-view", d)), En(), g && (So(g), o.onViewChange?.(d));
    const R = Lr(e.getSeed());
    z.textContent !== R && (z.textContent = R, o.onTitle?.(R)), he(oe, !t), ue(oe, "aria-disabled", pt ? "true" : null), ue(oe, "data-help", pt ? Br : null), he(q.export.wrapper, t);
    const C = M.get("record"), N = q.export.btn;
    if (s === "idle") Ne = "";
    else if (!Ne) {
      const de = N.getBoundingClientRect().width;
      de > 0 && (Ne = `${de}px`);
    }
    un(N, "--p95-export-w", Ne || "auto"), ue(N, "data-recording", s === "idle" ? null : ""), Wt(C.label, s === "idle" ? Yt.record.name : "Stop"), Wt(q.export.label, s === "idle" ? "Export" : "Stop"), ue(N, "aria-disabled", s === "finishing" ? "true" : null);
    const re = e.getRecordingCountdown();
    he(Te, !re), Wt(Te, re ? String(re.seconds) : ""), ue(Te, "data-pulse", re?.pulse ? "" : null), ue(C.btn, "title", r.recordingSupported ? jn({ type: "command", id: "record" }) : Dr), ue(C.btn, "data-help", r.recordingSupported ? Yt.record.help : Dr);
    for (const [de, { btn: Je }] of M)
      ue(Je, "aria-disabled", Ut({ type: "command", id: de }) ? null : "true");
    ue(M.get("bloom").btn, "aria-checked", String(e.getBloomEnabled())), ue(M.get("warp").btn, "aria-checked", String(e.getWarpFx()));
    for (const { theme: de, btn: Je } of $) ue(Je, "aria-checked", String(r.theme === de));
    for (const de of Object.keys(q))
      he(q[de].panel, r.openMenu !== de), ue(q[de].btn, "aria-expanded", String(r.openMenu === de));
    for (const [de, Je] of ie)
      ue(Je, "aria-pressed", String(tr(e, de))), ue(Je, "aria-disabled", Bo(e, { type: "tool", id: de }) ? null : "true"), Rn(Je, Rr(e, de));
    ue(V, "aria-disabled", Sr(e) ? null : "true"), ue(V, "data-shape", e.getBrushShape()), H(), ue(_e, "aria-pressed", String(r.panMode || r.ctrlHeld)), St(_e, "pan"), tt.setPanMode(r.panMode), so = e.getViewZoom() > 1, St(ye, "zoomFit"), w();
    const ee = r.openDialog !== Mn ? r.openDialog : null, Me = Mn === "mint" && r.openDialog !== "mint";
    Mn = r.openDialog, ee && Oe[ee].onOpen?.();
    const ke = Dt();
    for (const de of Object.keys(Oe)) he(Oe[de].overlay, r.openDialog !== de);
    ue(T, "inert", r.openDialog ? "" : null);
    for (const de of Un) he(de, !r.isAdmin);
    ee && Oe[ee].okBtn?.focus(), ee === "newSeed" && xt.focus(), r.openDialog === "mint" && (ee === "mint" || ke) && Ce()?.focus(), Me && (o.onMintClose?.(), xe.phase === "leaving" && o.onMintDone?.()), ot && (r.fullView || Cs(ot)) && (ot = null), Wt(wt, ot?.getAttribute("data-help") || wn?.getAttribute("data-help") || bs);
    const me = Wr(e.getParams());
    Wt(_t, me === "None" ? "" : `Error: ${me}`);
  }
  return ne(), {
    destroy() {
      v || (v = !0, m.cancel(), u.run(), It && It.insertBefore(a, Bt && Bt.parentNode === It ? Bt : null), f.remove());
    },
    setAdmin(r) {
      v || m.set({ isAdmin: r });
    },
    setTheme(r) {
      v || m.set({ theme: r });
    },
    showUi() {
      v || je(!1);
    },
    showFullView() {
      v || je(!0);
    },
    setKeysEnabled(r) {
      rt = r;
    },
    setMint(r) {
      v || !t || (xe = r, m.set({ openDialog: "mint", openMenu: null }));
    },
    closeMint() {
      if (v || m.get().openDialog !== "mint") return;
      const r = xe;
      r.phase !== "done" && r.phase !== "leaving" || (xe = { ...r, phase: "leaving" }, m.set({ openDialog: null }));
    },
    setMintClaimed(r) {
      if (v || m.get().openDialog !== "mint") return;
      const s = xe;
      s.phase !== "done" && s.phase !== "leaving" || !!s.claimed !== r && (xe = { ...s, claimed: r }, m.schedule());
    },
    setMintDisabled(r) {
      v || !t || (pt = r, m.schedule());
    }
  };
}
const Ls = "W95FA";
function Ds(e) {
  return `@font-face {
  font-family: '${Ls}';
  src: url('${e}') format('woff2');
  size-adjust: 145.4545%;
}`;
}
export {
  Fs as createEngine,
  Ps as mountPaintUi,
  Ds as paintFontFaceRule,
  Vr as randomUserSeed
};

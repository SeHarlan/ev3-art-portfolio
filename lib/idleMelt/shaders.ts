// GLSL for the idle melt (SCOTT-1083 spike): one effect, started by the idle delay or a press.
// The sim runs one sim pixel per CSS pixel over a ping-pong pair; rgb holds captured content,
// alpha a pixel's life, 0 for one that hasn't moved, so the live page shows through it. Two
// phases:
// - running (mode 0): pixels within the radius move, each moved pixel live with a full life that
//   doesn't tick yet.
// - released (mode 1): every live pixel keeps moving and loses the same life a step, so pixels
//   sent out together run out together; at 0 it's back to the capture, transparent.
// A live pixel under a full life is released whatever the mode, so a press during a release
// leaves the pixels already on their way going.
// Edges wrap: distance and sampling run on a torus.

import { NOISE3D } from "@/lib/wallpaper/shaders"

/** The capture into the feedback: its content, nothing moved yet. */
export const RESET_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_capture;
in vec2 v_texCoord;
out vec4 fragColor;
void main() {
  fragColor = vec4(texture(u_capture, v_texCoord).rgb, 0.0);
}`

/**
 * One step. A moving pixel pulls from the pixel one step closer to the focal point, so content
 * flows outward. The step is never a straight ray:
 * - 0 maze: each block steps along one of its two outward axes, a hash picking which,
 *   weighted toward the axis it lies along, re-picked a few times a second.
 * - 1 flow: the outward heading turned by a noise field, at most u_deflect either way,
 *   rounded to whole pixels by a hash per block and step.
 * - 2 techtonic: Techtonic's movement mask cut to the block's outward directions: the
 *   outward horizontal and vertical each move where their own drifting noise is low.
 * Running, pixels inside u_radius move and come live. Released, a pixel moves wherever it is,
 * taking what's behind it, live or dead, so a patch empties from the inside as it goes, and a
 * live one loses u_decay a step. u_emit makes every pixel within u_emitRadius live where it
 * stands.
 */
export const SIM_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_prev;
uniform sampler2D u_capture;
uniform int u_mode;
uniform bool u_wrap;
uniform vec2 u_resolution;
uniform vec2 u_cursor;
uniform float u_radius;
uniform bool u_emit;
uniform float u_emitRadius;
uniform float u_decay;
uniform int u_method;
uniform float u_frame;
uniform float u_time;
uniform float u_speed;
uniform float u_blockSize;
uniform float u_coverage;
uniform float u_noiseScale;
uniform float u_noiseSpeed;
uniform float u_deflect;
in vec2 v_texCoord;
out vec4 fragColor;
${NOISE3D}

// Techtonic's stepped shift: a fractional rate becomes whole pixels on some frames.
float steppedShift(float v, float frame) {
  float whole = floor(v);
  float fr = v - whole;
  return whole + floor(frame * fr) - floor((frame - 1.0) * fr);
}

// An offset on the torus when wrapping: the shortest way round.
vec2 wrapOffset(vec2 o) {
  return u_wrap ? o - u_resolution * floor(o / u_resolution + 0.5) : o;
}

// Whether the pixel at p, offset o from the focal point, moves this step, and by how much.
bool moveStep(vec2 p, vec2 o, out vec2 d) {
  d = vec2(0.0);
  float t = u_time * u_noiseSpeed;
  vec2 cell = floor(p / u_blockSize);
  vec2 co = wrapOffset((cell + 0.5) * u_blockSize - u_cursor);
  vec2 outward = vec2(co.x >= 0.0 ? 1.0 : -1.0, co.y >= 0.0 ? 1.0 : -1.0);

  // The gate: which regions move now. Flow's is smooth per pixel, the others' per block.
  vec2 gateSt = u_method == 1 ? p / u_blockSize : cell;
  if (noise3D(vec3(gateSt * u_noiseScale, t)) > u_coverage) return false;

  float amount = steppedShift(u_speed, u_frame);
  if (amount == 0.0) return false;
  if (u_method == 0) {
    float alongX = abs(co.x) / (abs(co.x) + abs(co.y) + 1e-5);
    float pick = random3D(vec3(cell, floor(u_time * (0.5 + u_noiseSpeed * 4.0))));
    d = pick < alongX ? vec2(outward.x, 0.0) : vec2(0.0, outward.y);
  } else if (u_method == 1) {
    float n = noise3D(vec3(p / u_blockSize * u_noiseScale + 37.0, t + 17.0));
    float heading = atan(o.y, o.x) + (n * 2.0 - 1.0) * u_deflect;
    vec2 v = vec2(cos(heading), sin(heading));
    vec2 r = vec2(random3D(vec3(cell, u_frame)), random3D(vec3(cell + 91.0, u_frame)));
    d = floor(v + r);
  } else {
    vec2 st = cell * u_noiseScale;
    float h = noise3D(vec3(st + vec2(-outward.x * t, 0.0) + 11.31, t * 0.5 + 1.1));
    float v = noise3D(vec3(st + vec2(0.0, -outward.y * t) + 173.29, t * 0.5 + 2.2));
    d = vec2(h < 0.5 ? outward.x : 0.0, v < 0.5 ? outward.y : 0.0);
  }
  d *= amount;
  return d != vec2(0.0);
}

void main() {
  vec2 p = gl_FragCoord.xy;
  vec4 self = texture(u_prev, v_texCoord);
  vec3 capture = texture(u_capture, v_texCoord).rgb;
  vec2 o = wrapOffset(p - u_cursor);
  if (u_emit && dot(o, o) < u_emitRadius * u_emitRadius) { fragColor = vec4(capture, 1.0); return; }

  bool released = u_mode == 1 || (self.a > 0.0 && self.a < 1.0);
  bool caught = !released && dot(o, o) <= u_radius * u_radius;
  vec4 c = self;
  vec2 d;
  if ((released || caught) && moveStep(p, o, d)) {
    vec2 uv = (p - d) / u_resolution;
    if (u_wrap) uv = fract(uv);
    c = texture(u_prev, uv);
    if (caught) c.a = 1.0;
  }
  // Dead pixels follow the latest capture, so the next one moved is current.
  if (c.a <= 0.0) { fragColor = vec4(capture, 0.0); return; }
  if (released) {
    // Life is 8-bit: a decay that isn't whole levels a step rounds the same way for every
    // pixel, so equal lives stay equal.
    c.a -= floor(u_decay * 255.0 + random3D(vec3(0.0, 0.0, u_frame + 0.5))) / 255.0;
    if (c.a <= 0.0) { fragColor = vec4(capture, 0.0); return; }
  }
  fragColor = c;
}`

/**
 * To the canvas, premultiplied. A live pixel at full life shows; a released one drops out once
 * its life falls under its own threshold, the 8×8 Bayer value mixed with clump noise, scaled by
 * u_fizzle, the share of a life the drop-out takes.
 */
export const OUTPUT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_sim;
uniform vec2 u_simResolution;
uniform float u_fizzle;
uniform float u_bayer[64];
uniform float u_clump;
uniform float u_clumpSize;
in vec2 v_texCoord;
out vec4 fragColor;
${NOISE3D}
void main() {
  vec4 c = texture(u_sim, v_texCoord);
  float a = c.a > 0.0 ? 1.0 : 0.0;
  if (a > 0.0 && c.a < 1.0) {
    vec2 sp = floor(v_texCoord * u_simResolution);
    int x = int(sp.x);
    int y = int(u_simResolution.y - 1.0 - sp.y);
    float bayer = u_bayer[(y % 8) * 8 + (x % 8)];
    float threshold = mix(bayer, noise3D(vec3(sp / u_clumpSize, 3.0)), u_clump);
    a = c.a > threshold * u_fizzle ? 1.0 : 0.0;
  }
  fragColor = vec4(c.rgb * a, a);
}`

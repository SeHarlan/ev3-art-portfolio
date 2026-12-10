// GLSL for the idle melt (SCOTT-1083 spike): one effect, started by the idle delay or a press.
// The sim runs one sim pixel per CSS pixel over a ping-pong pair; rgb holds captured content,
// alpha a pixel's life, 0 for one that hasn't moved, so the live page shows through it. Two
// phases:
// - running (mode 0): every pixel moves; a dead one within the radius comes live. Nothing dies:
//   a live pixel's life holds its place in the order it came live, the first at 1 − stagger,
//   the newest at 1, rescaled each step as the run lengthens.
// - released (mode 1): every pixel keeps moving and a live one loses the same life a step, so
//   pixels drop out in the order they came live, and those that came live together run out
//   together; at 0 it's back to the capture, transparent.
// A press during a release holds every live pixel again, as older than any it catches.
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
 * flows outward, along Techtonic's movement mask cut to the block's outward directions: the
 * outward horizontal and vertical each move where their own drifting noise is low.
 * Every pixel moves, taking what's behind it, live or dead, so a patch empties from the inside
 * as it goes. Running, a dead pixel inside the live area comes live at full life and every
 * live one ages in the order. Released, a live one loses u_decay a step. u_emit makes every
 * pixel inside the start area live where it stands.
 * Both areas are discs with a ragged edge cut in blocks.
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
uniform float u_holdTime;
uniform float u_stepTime;
uniform float u_spawnStagger;
uniform float u_frame;
uniform float u_time;
uniform float u_speed;
uniform float u_blockSize;
uniform float u_coverage;
uniform float u_noiseScale;
uniform float u_noiseSpeed;
uniform float u_edgeRough;
uniform float u_edgeBlock;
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

// Whether p lies within radius r of the focal point, the edge ragged in blocks: an edge block is
// in when its centre is within r cut short by up to u_edgeRough, by noise and a hash per block.
bool inArea(vec2 p, float r) {
  vec2 cell = floor(p / u_edgeBlock);
  vec2 co = wrapOffset((cell + 0.5) * u_edgeBlock - u_cursor);
  float n = mix(noise3D(vec3(cell * 0.3, 5.0)), random3D(vec3(cell, 5.0)), 0.5);
  float reach = r * (1.0 - u_edgeRough * n);
  return dot(co, co) < reach * reach;
}

// Whether the pixel at p moves this step, and by how much.
bool moveStep(vec2 p, out vec2 d) {
  d = vec2(0.0);
  float t = u_time * u_noiseSpeed;
  vec2 cell = floor(p / u_blockSize);
  vec2 co = wrapOffset((cell + 0.5) * u_blockSize - u_cursor);
  vec2 outward = vec2(co.x >= 0.0 ? 1.0 : -1.0, co.y >= 0.0 ? 1.0 : -1.0);

  // The gate: which blocks move now.
  if (noise3D(vec3(cell * u_noiseScale, t)) > u_coverage) return false;

  float amount = steppedShift(u_speed, u_frame);
  if (amount == 0.0) return false;
  vec2 st = cell * u_noiseScale;
  float h = noise3D(vec3(st + vec2(-outward.x * t, 0.0) + 11.31, t * 0.5 + 1.1));
  float v = noise3D(vec3(st + vec2(0.0, -outward.y * t) + 173.29, t * 0.5 + 2.2));
  d = vec2(h < 0.5 ? outward.x : 0.0, v < 0.5 ? outward.y : 0.0) * amount;
  return d != vec2(0.0);
}

void main() {
  vec2 p = gl_FragCoord.xy;
  vec4 self = texture(u_prev, v_texCoord);
  vec3 capture = texture(u_capture, v_texCoord).rgb;
  if (u_emit && inArea(p, u_emitRadius)) { fragColor = vec4(capture, 1.0); return; }

  vec4 c = self;
  vec2 d;
  if (moveStep(p, d)) {
    vec2 uv = (p - d) / u_resolution;
    if (u_wrap) uv = fract(uv);
    c = texture(u_prev, uv);
    if (u_mode == 0 && c.a <= 0.0 && inArea(p, u_radius)) c.a = 1.0;
  }
  // Dead pixels follow the latest capture, so the next one moved is current.
  if (c.a <= 0.0) { fragColor = vec4(capture, 0.0); return; }
  // Life is 8-bit: a change that isn't whole levels a step rounds the same way for every pixel,
  // so equal lives stay equal.
  float r = random3D(vec3(0.0, 0.0, u_frame + 0.5));
  if (u_mode == 0) {
    // Age as a share of the run so far, 0 just come live, 1 live from the start, a step on.
    float age = u_spawnStagger > 0.0 ? (1.0 - c.a) / u_spawnStagger : 0.0;
    age = (age * u_holdTime + u_stepTime) / (u_holdTime + u_stepTime);
    c.a = max(1.0, floor((1.0 - u_spawnStagger * age) * 255.0 + r)) / 255.0;
  } else {
    c.a -= floor(u_decay * 255.0 + r) / 255.0;
    if (c.a <= 0.0) { fragColor = vec4(capture, 0.0); return; }
  }
  fragColor = c;
}`

/**
 * To the canvas, premultiplied. Running, every live pixel shows. Released, one drops out once
 * its life falls under its own threshold, the 8×8 Bayer value mixed with clump noise, scaled by
 * u_fizzle, the share of a life the drop-out takes.
 */
export const OUTPUT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_sim;
uniform int u_mode;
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
  if (a > 0.0 && u_mode == 1) {
    vec2 sp = floor(v_texCoord * u_simResolution);
    int x = int(sp.x);
    int y = int(u_simResolution.y - 1.0 - sp.y);
    float bayer = u_bayer[(y % 8) * 8 + (x % 8)];
    float threshold = mix(bayer, noise3D(vec3(sp / u_clumpSize, 3.0)), u_clump);
    a = c.a > threshold * u_fizzle ? 1.0 : 0.0;
  }
  fragColor = vec4(c.rgb * a, a);
}`

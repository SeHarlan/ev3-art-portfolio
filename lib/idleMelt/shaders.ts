// GLSL for the idle melt (SCOTT-1083 spike). The sim runs one sim pixel per CSS pixel over a
// ping-pong pair: rgb holds the capture's content, alpha marks a pixel that has moved, so
// unmoved pixels stay transparent and the live page shows through them.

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
 * One step. Inside the radius, where the gate noise lets a pixel move, it pulls from the pixel
 * one step closer to the cursor, so content flows outward. The step is never a straight ray:
 * - 0 maze: each block steps along one of its two outward axes, a hash picking which,
 *   weighted toward the axis it lies along, re-picked a few times a second.
 * - 1 flow: the outward heading turned by a noise field, at most u_deflect either way,
 *   rounded to whole pixels by a hash per block and step.
 * - 2 techtonic: Techtonic's movement mask cut to the block's outward directions: the
 *   outward horizontal and vertical each move where their own drifting noise is low.
 */
export const SIM_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_prev;
uniform vec2 u_resolution;
uniform vec2 u_cursor;
uniform float u_radius;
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

void main() {
  vec2 p = gl_FragCoord.xy;
  vec4 self = texture(u_prev, v_texCoord);
  vec2 o = p - u_cursor;
  if (dot(o, o) > u_radius * u_radius) { fragColor = self; return; }

  float t = u_time * u_noiseSpeed;
  vec2 cell = floor(p / u_blockSize);
  vec2 co = (cell + 0.5) * u_blockSize - u_cursor;
  vec2 outward = vec2(co.x >= 0.0 ? 1.0 : -1.0, co.y >= 0.0 ? 1.0 : -1.0);

  // The gate: which regions move now. Flow's is smooth per pixel, the others' per block.
  vec2 gateSt = u_method == 1 ? p / u_blockSize : cell;
  if (noise3D(vec3(gateSt * u_noiseScale, t)) > u_coverage) { fragColor = self; return; }

  float amount = steppedShift(u_speed, u_frame);
  vec2 d = vec2(0.0);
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
  if (amount == 0.0 || d == vec2(0.0)) { fragColor = self; return; }

  vec4 c = texture(u_prev, (p - d * amount) / u_resolution);
  fragColor = vec4(c.rgb, 1.0);
}`

/**
 * To the canvas, premultiplied. While dissolving, a moved pixel drops out once its threshold,
 * the 8×8 Bayer value mixed with clump noise, falls under the level.
 */
export const OUTPUT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_sim;
uniform vec2 u_simResolution;
uniform float u_level;
uniform float u_bayer[64];
uniform float u_clump;
uniform float u_clumpSize;
in vec2 v_texCoord;
out vec4 fragColor;
${NOISE3D}
void main() {
  vec4 c = texture(u_sim, v_texCoord);
  float a = c.a;
  if (u_level > 0.0 && a > 0.0) {
    vec2 sp = floor(v_texCoord * u_simResolution);
    int x = int(sp.x);
    int y = int(u_simResolution.y - 1.0 - sp.y);
    float bayer = u_bayer[(y % 8) * 8 + (x % 8)];
    float clump = noise3D(vec3(sp / u_clumpSize, 3.0));
    if (mix(bayer, clump, u_clump) < u_level) a = 0.0;
  }
  fragColor = vec4(c.rgb * a, a);
}`

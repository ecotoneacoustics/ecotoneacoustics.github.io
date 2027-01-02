/* The look of the hall. All light was baked in Blender (Cycles) from the approved scene, one layer for each group of lamps,
   so the lamps can be dimmed on their own. The last step uses Blender's own film look as a colour table. */

import * as THREE from 'three'
import type { Uniforms } from '@/engine/types'

const V3 = (a, b, c) => new THREE.Vector3(a, b, c),
  many = (n) => Array.from({ length: n }, () => new THREE.Vector4())
// one set of values shared by every material
const U: Uniforms = {
  uLook: { value: null },
  uTiles: { value: null },
  uEnv: { value: null },
  uExit: { value: null },
  uLamps: { value: new THREE.Vector4(0, 0, 0, 0) }, // house, walls, ceiling, stage
  uCeilFront: { value: 0 }, // how far the ceiling light has travelled, 0 stage to 1 back
  uTime: { value: 0 },
  uFocus: { value: new THREE.Vector4(0, 0, 0, 100) },
  uOutside: { value: 1 }, // everything outside this ball gets darker
  uHold: { value: new THREE.Vector4(0, 0, 0, 0) },
  uHoldSize: { value: new THREE.Vector4(1, 1, 1, 0.4) }, // the component that is told right now: middle and half size of a box, how much darker the rest gets (w of the first), how soft its edge is (w of the second)
  uSpot: { value: V3(0, 5, 0) },
  uSpotColor: { value: V3(0, 0, 0) },
  uSpotSize: { value: 4 },
  uFade: { value: 1 },
  uGloss: { value: 0 },
  uSoft: { value: null },
  uRoom: { value: 0 },
  uEnvAt: { value: V3(14, 2.4, -10) },
  uBoxA: { value: V3(-2.5, 0, -17.5) },
  uBoxB: { value: V3(27.9, 9, 9) },
  uEdge: { value: V3(0.62, 0.25, 0.085) },
  uEye: { value: V3(0, 0, 0) },
  uCloth: { value: V3(1.15, 1.09, 1.12) }, // colour of the hall's seats
  uFlip: { value: 1 },
  uGarden: { value: 1 },
  uRaw: { value: 0 },
  uMirror: { value: V3(0, 1, 1) },
  uMirrorMap: { value: null },
  uOpen: { value: new THREE.Vector4(-1e4, 0, 0, 0) },
  uPlot: { value: new THREE.Vector4(-1e4, 1e4, -1e4, 1e4) }, // for the model of all rooms (scene/model.ts). uOpen: two walls taken away down to a height, x of the one, z of the other, which side of z, height. uPlot: nothing outside of this piece of ground, x from and to, z from and to. uGarden: how bright the view outside the windows is
  uRun: { value: new THREE.Vector4(99, 99, 1, 0) },
  uRunAt: { value: V3(1, 0, 0) }, // lamps that come on one after the other along a room, see one() in scene/rooms.ts. uRun: how far the light has come (metres), the same for the low lines, the points of light in the walls (0 to 1), 0 = all lamps are on, 1 = passage, 2 = mini theatre. uRunAt: which way it runs (x, z) and where it begins
  uWave: { value: new THREE.Vector4(0, 0, 0, 1) },
  uWaveMix: { value: new THREE.Vector4(1, 1, 0, 1) },
  uMouths: { value: new THREE.Vector2() },
  uMouth: { value: many(8) },
  uMouthLook: { value: many(8) },
  uMouthSide: { value: many(8) },
  uMouthUp: { value: many(8) }, // sound that runs over the surfaces, see scene/acoustics.ts. uMirror and the three before it: the polished floor of the passage: the passage is drawn upside down first, as scene light, and the floor looks that picture up
}
export { U as uniforms }
const HEAD = /* glsl */ `
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp sampler2DArray;`
const COMMON = /* glsl */ `
uniform sampler3D uLook; uniform sampler2DArray uTiles; uniform sampler2D uEnv; uniform vec4 uLamps, uFocus; uniform float uCeilFront, uTime, uOutside, uSpotSize, uFade; uniform vec3 uSpot, uSpotColor, uEdge, uEye;
uniform vec4 uHold, uHoldSize; uniform vec3 uEnvAt, uBoxA, uBoxB; uniform float uGloss, uRoom; uniform vec4 uOpen, uPlot; uniform sampler2D uSoft;
uniform vec4 uRun; uniform vec3 uRunAt; float come(float front, vec3 p, float soft) { return smoothstep(0., soft, front - dot(p.xz, uRunAt.xy) - uRunAt.z); }
uniform float uGarden; float topOf(vec3 p, float m) { return p.x < uPlot.x - m || p.x > uPlot.y + m || p.z < uPlot.z - m || p.z > uPlot.w + m ? -1e5 : p.x < uOpen.x || (p.z - uOpen.y) * uOpen.z > 0. ? uOpen.w : 1e4; }
float topOf(vec3 p) { return topOf(p, 0.); }
float along(vec3 p) { return (13.6 + p.z) / 22.6; }                                   // 0 at the stage, 1 at the back wall
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec4 lampsAt(vec3 p) {
  return vec4(uLamps.xy, uLamps.z * smoothstep(0., .10, uCeilFront * 1.12 - along(p)), uLamps.w);
}
vec3 light(vec3 t) { return 12. * t * t * t; }
vec3 look(vec3 c) {                                                                    // scene light to screen colour
  vec3 t = clamp((log2(max(c, vec3(1e-5))) + 10.) / 16.5, 0., 1.); return texture(uLook, t * (31. / 32.) + .5 / 32.).rgb;
}
vec3 around(vec3 p, vec3 r, float rough) {                                             // reflection of the hall, corrected for where we stand
  r += vec3(lessThan(abs(r), vec3(1e-5))) * 2e-5; vec3 a = (uBoxA - p) / r, b = (uBoxB - p) / r, m = max(a, b); float d = min(min(m.x, m.y), m.z); r = normalize(p + r * max(d, .1) - uEnvAt);
  vec2 q = vec2(atan(r.z, r.x) / 6.2831853 + .5, asin(clamp(r.y, -1., 1.)) / 3.14159265 + .5); return light(textureLod(uEnv, q, rough * 6.).rgb);
}
vec2 toward(vec3 p, vec3 r) {
  r += vec3(lessThan(abs(r), vec3(1e-5))) * 2e-5; vec3 a = (uBoxA - p) / r, b = (uBoxB - p) / r, m = max(a, b); float d = min(min(m.x, m.y), m.z); r = normalize(p + r * max(d, .1) - uEnvAt); return vec2(atan(r.z, r.x) / 6.2831853 + .5, asin(clamp(r.y, -1., 1.)) / 3.14159265 + .5);
}
vec3 mirrored(vec3 p, vec3 r, float rough) {                                           // the same for surfaces that are not polished: four levels of blur, stacked in one picture
  vec2 q = toward(p, r); float k = clamp(rough < .45 ? (rough - .3) / .15 : 1. + (rough - .45) / .25, 0., 3.), i = min(floor(k), 2.), y = clamp(q.y, .008, .992);
  vec3 c = mix(light(textureLod(uSoft, vec2(q.x, (y + i) * .25), 0.).rgb), light(textureLod(uSoft, vec2(q.x, (y + i + 1.) * .25), 0.).rgb), k - i); return rough < .3 ? mix(light(textureLod(uEnv, q, rough * 6.).rgb), c, smoothstep(.1, .3, rough)) : c;
}
vec3 spot(vec3 p, vec3 n, vec3 v, vec3 albedo, float rough, float spec) {              // the one moving lamp
  vec3 l = uSpot - p; float d2 = dot(l, l), a = 1. / (1. + d2 / (uSpotSize * uSpotSize)); l *= inversesqrt(d2 + 1e-4); vec3 h = normalize(l + v); float nl = max(dot(n, l), 0.), nh = max(dot(n, h), 0.), r = rough * rough, k = nh * nh * (r * r - 1.) + 1.;
  return uSpotColor * a * a * nl * (albedo + spec * .02 * r * r / (k * k + 1e-4));
}
float focusOf(vec3 p) {
  float f = mix(uOutside, 1., smoothstep(1., .55, distance(p, uFocus.xyz) / uFocus.w)); if (uHold.w > .002) f *= mix(1., .30, uHold.w * smoothstep(0., uHoldSize.w, length(max(abs(p - uHold.xyz) - uHoldSize.xyz, 0.)))); return f;
}`

const SOUNDS = /* glsl */ `
uniform vec4 uWave, uWaveMix, uMouth[8], uMouthLook[8], uMouthSide[8], uMouthUp[8]; uniform vec2 uMouths;
vec3 sound(vec3 p, vec3 px, vec3 py, vec3 n, float soak, float spread, float seed, float many) {                     // where a front of sound runs over a surface: a line of light, one for every loudspeaker and every mirror image. soak: the surface takes sound in, and the line sinks into it slowly; spread: it breaks the front up; many: how many of them are looked at; px, py: from this point to its neighbours on the screen
  vec3 sum = vec3(0.); float off = spread * uWaveMix.w * .9 * (hash(seed) - .5), step = 1. / uWave.w, deep = mix(22., 8., soak), least = min(60., 1.2 / max((length(px) + length(py)) * step, .004));
  for (int i = 0; i < int(many + .5); i++) {
    vec3 v = p - uMouth[i].xyz; float d = length(v), way = d + off, near = uWave.y - way, far = uMouth[i].w, x = fract((uWave.z - way) * step); if (near < 0. || d > far || (x * deep > 5.3 && (1. - x) * least > 5.3)) continue;      // between two fronts there is nothing to be seen
    if (dot(v, uMouthLook[i].xyz) <= 0.) continue; v /= d; float a = dot(v, uMouthSide[i].xyz), u = dot(v, uMouthUp[i].xyz), cover = 1. - a * a - u * u; if (cover <= 0.) continue;
    float w = (abs(dot(px, v)) + abs(dot(py, v))) * step, crest = (exp(-x * deep) + exp(-(1. - x) * min(60., 1.2 / max(w, .004)))) / (1. + 9. * min(w, .5)), face = .25 + .75 * max(0., -dot(n, v)), fresh = near * step; d /= far;
    sum += (uMouthLook[i].w > .5 ? vec3(.80, .74, .64) : vec3(1., .66, .32)) * uMouthSide[i].w * cover * cover * crest * face * min(1., fresh * fresh * 1.6) * (.62 + .75 / (1. + fresh * (.6 + .5 * fresh))) * smoothstep(1., .45, d) / (1. + d * 1.82);
  }
  return sum * uWave.x * mix(1., .72, soak);
}
vec3 sound(vec3 p, vec3 n, float soak, float spread, float seed, float many) { return sound(p, dFdx(p), dFdy(p), n, soak, spread, seed, many); }
float answer(vec3 a, vec3 c) { return 1. / (1. + .25 * dot(a, vec3(1.)) / max(dot(c, vec3(1.)), 1e-4)); }      // how strongly a front would light up this surface, compared with the light that is there. uWave.x below 0: no sound is drawn, this number is kept beside the colour instead, for scene/still.ts
`
// ---- surfaces: tile picture, colour, roughness, reflection, tone variation, and lamps that shine by themselves
const M: Record<string, any> = {
  Oak_Wall: { tile: 1, tint: [0.9, 1.12, 1.45], rough: 0.46, spec: 0.7, vary: 0.05 },
  Oak_Fin: { tile: 0, tint: [0.84, 0.95, 1.24], rough: 0.56, spec: 0.6, vary: 0.07 },
  Oak_Stage: { tile: 1, tint: [1.55, 1.75, 2.35], rough: 0.26, spec: 1.5 },
  Oak_Perforated: { tile: 1, tint: [1, 1.15, 1.35], rough: 0.46, spec: 0.7, kind: 2 },
  Walnut: { tile: 2, tint: [1.15, 1.95, 2.9], rough: 0.42, spec: 0.8 },
  Walnut_Stage: { tile: 2, tint: [1.6, 2.2, 2.9], rough: 0.4, spec: 0.8 },
  Paint_Soffit: { color: [0.04, 0.042, 0.049], rough: 0.62, spec: 0.5 },
  Paint_Wall: { color: [0.06, 0.08, 0.114], rough: 0.7, spec: 0.4 },
  Paint_Upper: { color: [0.036, 0.036, 0.04], rough: 0.75, spec: 0.3 },
  Paint_Slot: { color: [0.2, 0.215, 0.26], rough: 0.7, spec: 0.4 },
  Black: { color: [0.006, 0.006, 0.006], rough: 0.85, spec: 0.1, flat: 1 },
  Black_Trim: { color: [0.012, 0.011, 0.011], rough: 0.4, spec: 0.5, flat: 1 },
  Concrete: { color: [0.1, 0.095, 0.09], rough: 0.9, spec: 0.1, flat: 1 },
  Carpet: { tile: 3, tint: [1.35, 1.38, 1.46], rough: 0.97, spec: 0 },
  Curtain_Velvet: { color: [0.05, 0.058, 0.076], rough: 0.92, spec: 0.1 },
  Steel: { color: [0.35, 0.33, 0.31], rough: 0.28, spec: 6, flat: 1 },
  Edge_Trim: { color: [0.035, 0.032, 0.03], rough: 0.38, spec: 2, flat: 1 },
  LED_Ceiling: { glow: [9, 3.87, 1.62], lamp: 2 },
  LED_Stage: { glow: [1.3, 0.585, 0.17], lamp: 3 },
  LED_Wall: { glow: [3, 1.32, 0.57], lamp: 1 },
  LED_Alcove: { glow: [2.4, 1.0, 0.41], lamp: 1 },
  LED_Door: { glow: [3, 1.41, 0.63], lamp: 1 },
  LED_Step: { glow: [2.2, 1.1, 0.44], lamp: 3 },
  LED_Step_Line: { glow: [0.55, 0.29, 0.13], lamp: 3 },
  LED_Slot: { glow: [0.8, 0.86, 1], lamp: 0 },
  Lens: { glow: [40, 32.8, 24.8], lamp: 0 },
  Exit_Sign: { glow: [0.0, 1.6, 0.85], lamp: 0, kind: 3 },
  // the partition room
  Room_Floor: { tile: 1, tint: [0.8, 0.96, 1.24], rough: 0.3, spec: 1.3 },
  Room_Oak: { tile: 1, tint: [0.95, 1.12, 1.4], rough: 0.44, spec: 0.8, vary: 0.06 },
  Room_Walnut: { tile: 2, tint: [1.15, 1.95, 2.9], rough: 0.34, spec: 1.2 },
  Room_Fabric: { tile: 4, tint: [1.55, 1.42, 1.32], rough: 0.95, spec: 0 },
  Room_Fabric_Light: { tile: 4, tint: [9.6, 7.9, 6.1], rough: 0.95, spec: 0, vary: 0.04 },
  Room_Fabric_Seat: { tile: 4, tint: [2.7, 2.3, 1.9], rough: 0.95, spec: 0 },
  Room_Fabric_Sofa: { tile: 4, tint: [5.4, 4.6, 3.7], rough: 0.95, spec: 0 },
  Room_Fabric_Amber: { tile: 4, tint: [12.4, 5.0, 1.35], rough: 0.95, spec: 0 },
  Room_Rug: { tile: 4, tint: [6.4, 5.7, 4.9], rough: 0.98, spec: 0 },
  Room_Cap: { color: [0.022, 0.024, 0.029], rough: 0.7, spec: 0.3 },
  Alu: { color: [0.4, 0.385, 0.36], rough: 0.36, spec: 1.6 },
  Room_Screen: { glow: [0.075, 0.06, 0.044], lamp: 0 },
  LED_Room: { glow: [1.7, 0.82, 0.36], lamp: 0 },
  LED_Room_Wash: { glow: [4, 1.92, 0.8], lamp: 0 },
  // the hall before any finish. Its tile 0 is cast concrete, from a set of its own
  Bare: { tile: 0, tint: [1, 1, 1], rough: 0.85, spec: 0.25, vary: 0.05 },
  Site_Lamp: { glow: [14, 13, 11.6], lamp: 0 },
  LED_Room_Low: { glow: [2, 1, 0.44], lamp: 0 },
  // pieces that get a material of their own on the VR page (engine/vr/viewer.ts): the slats and felts of the ceilings, and the other ceilings one can choose there
  Top_Timber: { tile: 2, tint: [1, 1, 1], rough: 0.4, spec: 0.8 },
  Top_A: { color: [0.275, 0.366, 0.333], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Top_B: { color: [0.584, 0.604, 0.571], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Top_C: { color: [0.815, 0.807, 0.768], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Top_D: { color: [0.694, 0.61, 0.445], rough: 0.98, spec: 0, kind: 4 },
  Top_New: { color: [0.6, 0.6, 0.58], rough: 0.9, spec: 0.1 },
  Top_New_B: { color: [0.6, 0.6, 0.58], rough: 0.9, spec: 0.1 },
  Top_Void: { color: [0.012, 0.012, 0.013], rough: 0.95, spec: 0 },
  Chair_A: { color: [0.863, 0.815, 0.716], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Chair_B: { color: [0.565, 0.323, 0.091], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Chair_C: { color: [0.397, 0.509, 0.497], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  // the three rooms of chapter 1. kind 4: felt, a colour with a little of the weave in it. 5: a picture that shines, 6: the view outside a window
  Oak_Light: { tile: 0, tint: [1.32, 1.98, 2.9], rough: 0.5, spec: 0.7, vary: 0.05 },
  Oak_Warm: { tile: 0, tint: [1.12, 1.6, 2.25], rough: 0.5, spec: 0.7, vary: 0.05 },
  Oak_Floor: { tile: 1, tint: [1.18, 1.66, 2.3], rough: 0.36, spec: 1 },
  Walnut_Room: { tile: 2, tint: [1, 1, 1], rough: 0.4, spec: 0.8 },
  Carpet_Dark: { tile: 3, tint: [0.55, 0.5, 0.48], rough: 0.97, spec: 0 },
  Carpet_Office: { tile: 3, tint: [1.75, 1.75, 1.7], rough: 0.97, spec: 0 },
  Fabric_Sand: { tile: 4, tint: [1.15, 0.95, 0.78], rough: 0.95, spec: 0.1, cloth: 0.3 },
  Fabric_Brown: { tile: 4, tint: [0.8, 0.68, 0.6], rough: 0.95, spec: 0.1, cloth: 0.3 },
  Felt_Sage: { color: [0.275, 0.366, 0.333], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Felt_Grey: { color: [0.584, 0.604, 0.571], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Felt_Pale: { color: [0.815, 0.807, 0.768], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Felt_Cream: { color: [0.863, 0.815, 0.716], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Felt_Ochre: { color: [0.565, 0.323, 0.091], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Felt_Mist: { color: [0.397, 0.509, 0.497], rough: 0.95, spec: 0.1, kind: 4, cloth: 0.4 },
  Wood_Wool: { color: [0.694, 0.61, 0.445], rough: 0.98, spec: 0, kind: 4 },
  Felt_Dark: { color: [0.055, 0.059, 0.056], rough: 0.95, spec: 0.1 },
  Seat_Petrol: { color: [0.048, 0.102, 0.117], rough: 0.8, spec: 0.3, kind: 4, cloth: 0.3 },
  Seat_Sand: { color: [0.578, 0.497, 0.381], rough: 0.8, spec: 0.2, kind: 4, cloth: 0.3 },
  Seat_White: { color: [0.807, 0.776, 0.701], rough: 0.5, spec: 0.7 },
  Leather: { color: [0.147, 0.0704, 0.0423], rough: 0.44, spec: 1.7 },
  Paint_White: { color: [0.847, 0.831, 0.784], rough: 0.85, spec: 0.2 },
  Paint_Dark: { color: [0.0194, 0.0203, 0.0242], rough: 0.9, spec: 0.2 },
  Black_Matt: { color: [0.0075, 0.008, 0.0103], rough: 0.45, spec: 0.7 },
  Metal_Dark: { color: [0.012, 0.0125, 0.014], rough: 0.35, spec: 3 },
  Steel_Light: { color: [0.52, 0.51, 0.48], rough: 0.4, spec: 2 },
  Brass: { color: [0.17, 0.1, 0.035], rough: 0.3, spec: 6 },
  Whiteboard: { color: [0.93, 0.93, 0.905], rough: 0.2, spec: 0.9 },
  Clock_Face: { color: [0.905, 0.896, 0.863], rough: 0.5, spec: 0.5 },
  Paper: { color: [0.863, 0.831, 0.745], rough: 0.9, spec: 0.1 },
  Leaf: { color: [0.05, 0.105, 0.045], rough: 0.42, spec: 0.8 },
  Leaf_Light: { color: [0.078, 0.156, 0.065], rough: 0.42, spec: 0.8 },
  Leaf_Deep: { color: [0.036, 0.08, 0.042], rough: 0.42, spec: 0.8 },
  Stem: { color: [0.105, 0.082, 0.037], rough: 0.8, spec: 0.2 },
  Soil: { color: [0.024, 0.017, 0.014], rough: 0.95, spec: 0 },
  Pot_White: { color: [0.694, 0.658, 0.578], rough: 0.7, spec: 0.4 },
  Pot_Grey: { color: [0.258, 0.275, 0.262], rough: 0.7, spec: 0.4 },
  Cover_Slate: { color: [0.0144, 0.0203, 0.0262], rough: 0.7, spec: 0.4 },
  Cover_Petrol: { color: [0.0467, 0.1248, 0.147], rough: 0.7, spec: 0.4 },
  Cover_Brown: { color: [0.254, 0.102, 0.048], rough: 0.7, spec: 0.4 },
  Cover_Mist: { color: [0.462, 0.558, 0.54], rough: 0.7, spec: 0.4 },
  Cover_Sand: { color: [0.635, 0.542, 0.4], rough: 0.7, spec: 0.4 },
  Cover_White: { color: [0.839, 0.807, 0.731], rough: 0.7, spec: 0.4 },
  Cover_Sage: { color: [0.275, 0.366, 0.333], rough: 0.7, spec: 0.4 },
  Cover_Ochre: { color: [0.565, 0.323, 0.091], rough: 0.7, spec: 0.4 },
  LED_Warm: { glow: [35.7, 20.8, 9.07], lamp: 0 },
  LED_White: { glow: [11.9, 9.5, 6.9], lamp: 0 },
  Picture: { glow: [4.33, 4.33, 4.33], lamp: 3, kind: 5 },
  Window: { glow: [1.7, 1.7, 1.7], lamp: 0, kind: 6 },
  Glass: { color: [0.8, 0.87, 0.855], rough: 0.05, spec: 1.6, flat: 1 },
  Glass_Edge: { color: [0.112, 0.262, 0.216], rough: 0.12, spec: 3 },
  Alu_Panel: { color: [0.42, 0.425, 0.425], rough: 0.36, spec: 1.8 },
  // the inside of a wall or a ceiling. kind 10: loose fibers. It has no baked light: flat is how bright it stands in the room
  Wool: { color: [0.6, 0.54, 0.43], rough: 0.98, spec: 0, kind: 10, flat: 3 },
  Wool_Light: { color: [0.6, 0.54, 0.43], rough: 0.98, spec: 0, kind: 10, flat: 5 },
  Wool_Dark: { color: [0.115, 0.125, 0.115], rough: 0.98, spec: 0, kind: 10, flat: 6 },
  Hollow: { color: [0.085, 0.08, 0.075], rough: 0.9, spec: 0, flat: 3 },
  Underlay: { color: [0.205, 0.2, 0.185], rough: 0.98, spec: 0, kind: 10 },
  Screed: { color: [0.3, 0.29, 0.27], rough: 0.9, spec: 0.1 },
  Wall_Raw: { color: [0.52, 0.5, 0.46], rough: 0.9, spec: 0.1, flat: 3 },
  // loudspeakers. kind 9: a metal sheet full of small holes
  Speaker_Body: { color: [0.0135, 0.014, 0.0155], rough: 0.55, spec: 0.9 },
  Speaker_Grille: { color: [0.019, 0.0195, 0.021], rough: 0.5, spec: 1, kind: 9 },
  Speaker_Array: { color: [0.019, 0.0195, 0.021], rough: 0.5, spec: 1, kind: 9 },
  Speaker_Metal: { color: [0.03, 0.03, 0.031], rough: 0.42, spec: 2.4 },
  // the passage behind the double door. kind 7: a dark lining with fine points of light in it, 8: the polished floor
  Pass_Wall: { color: [0.0242, 0.0144, 0.0097], rough: 0.62, spec: 0.6, kind: 7 },
  Pass_Vault: { color: [0.0144, 0.0103, 0.008], rough: 0.38, spec: 0.8 },
  Pass_Floor: { color: [0.0086, 0.0075, 0.0103], rough: 0.16, spec: 1, kind: 8 },
  Pass_Bronze: { color: [0.0423, 0.0252, 0.016], rough: 0.34, spec: 2.6 },
  Pass_Door: { color: [0.011, 0.0086, 0.0075], rough: 0.42, spec: 1 },
  Pass_LED: { glow: [22, 10.3, 3.1], lamp: 0 },
  Pass_LED_Low: { glow: [9, 3.9, 1.05], lamp: 1 },
}
export { M as surfaces }
// what a surface does with sound: how much it takes in, how much it breaks up and spreads. Everything else sends it on
const SOUND: [RegExp, number, number][] = [
  [/Perforated/, 0.8, 0.15],
  [/Oak_Fin|Walnut_Room|Oak_Warm|Oak_Light/, 0.35, 1],
  [/Fabric|Felt|Wool|Curtain/, 0.85, 0.1],
  [/Carpet|Seat|Leather/, 0.6, 0],
  [/Oak_Wall/, 0.2, 0.45],
]
const names = Object.keys(M)
names.forEach((n, i) => {
  M[n].id = i
})
export const surfaceTable = () => {
  const d = new Float32Array(names.length * 4 * 4)
  names.forEach((n, i) => {
    const m = M[n],
      c = m.tint || m.color || m.glow
    d.set(
      [
        c[0],
        c[1],
        c[2],
        m.tile ?? -1,
        m.rough || 0,
        m.spec || 0,
        m.vary || 0,
        m.kind || 0,
        m.glow ? 1 : 0,
        m.lamp || 0,
        m.flat || 0,
        m.cloth || 0,
        ...(SOUND.find((q) => q[0].test(n)) || [0, 0.1, 0]).slice(1),
        0,
        0,
      ],
      i * 16,
    )
  })
  const t = new THREE.DataTexture(d, 4, names.length, THREE.RGBAFormat, THREE.FloatType)
  t.needsUpdate = true
  return t
}

// ---- hall parts: many objects in one draw, each still free to move, turn, grow, dim and light up
const PART_VERT =
  HEAD +
  /* glsl */ `
in vec3 position, normal; in vec2 uv, uv1; in vec3 aId; uniform mat4 viewMatrix, projectionMatrix; uniform sampler2D uParts, uSurf; uniform float uFlip;
out vec3 vP, vN, vRest; out vec2 vUv, vLm; out float vGrow, vReveal; flat out vec4 vA, vB, vC; flat out vec3 vState; flat out float vSeed; flat out vec2 vSoak;
vec3 turn(vec3 v, vec4 q) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() {
  int p = int(aId.x + .5), m = int(aId.y + .5); vec4 a = texelFetch(uParts, ivec2(0, p), 0), q = texelFetch(uParts, ivec2(1, p), 0), c = texelFetch(uParts, ivec2(2, p), 0);
  vA = texelFetch(uSurf, ivec2(0, m), 0); vB = texelFetch(uSurf, ivec2(1, m), 0); vC = texelFetch(uSurf, ivec2(2, m), 0); vSoak = texelFetch(uSurf, ivec2(3, m), 0).xy;
  vec3 w = turn(position - c.xyz, q) + c.xyz + a.xyz; vRest = position; vP = w; vN = turn(normal, q); vUv = uv; vLm = uv1; vGrow = aId.z; vReveal = a.w; vSeed = float(p);
  vState = texelFetch(uParts, ivec2(3, p), 0).xyz; gl_Position = a.w <= .0005 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(w.x, w.y * uFlip, w.z, 1.);
}`
const PART_FRAG =
  HEAD +
  COMMON +
  SOUNDS +
  /* glsl */ `
in vec3 vP, vN, vRest; in vec2 vUv, vLm; in float vGrow, vReveal; flat in vec4 vA, vB, vC; flat in vec3 vState; flat in float vSeed; flat in vec2 vSoak;
uniform sampler2D uLight, uWhich, uLightBare, uExit; uniform float uBare; uniform vec4 uView; uniform vec2 uViewY; uniform float uRaw; uniform vec3 uMirror; uniform sampler2D uMirrorMap; out vec4 o;      // uView, uViewY: where the picture outside the windows stands: distance, left edge, width, which way the windows look (0 along x, 1 along z), and height
vec3 bumped(vec3 n, float h, float k) {                                                // fine relief of weave and grain, from the brightness of the picture itself (M. Mikkelsen)
  vec3 dx = dFdx(vP), dy = dFdy(vP), a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); return normalize((abs(det) + 1e-14) * n - k * sign(det) * (dFdx(h) * a + dFdy(h) * b));
}
float points(vec2 q, float pitch, float r, out float lod) {                            // rows of round holes, every second row shifted
  vec2 g = vec2(pitch, pitch * .866); float row = floor(q.y / g.y); q.x += mod(row, 2.) * .5 * g.x; vec2 c = (fract(q / g) - .5) * g; float e = length(fwidth(q)); lod = smoothstep(pitch * .28, pitch * .75, e); return smoothstep(r + e * .6, r - e * .6, length(c)) * min(1., r * r / (r * r + e * e * .35));
}
vec3 floorMirror() { vec2 q = gl_FragCoord.xy * uMirror.yz; return min(texture(uMirrorMap, vec2(q.x, (q.y + .25) / 1.25)).rgb, vec3(14.)); }             // softened beforehand, see mirror() in scene/rooms.ts
vec3 even(sampler2D map, vec2 at) {                                                    // the light is packed in 8 bits. On a calm wall that leaves faint blotches; neighbours that differ by no more than that are averaged
  vec3 c = texture(map, at).rgb, s = c; float sum = 1.; for (int i = 0; i < 8; i++) { float a = float(i) * .7854 + .3, r = i % 2 == 0 ? 6.5 : 3.6; vec3 t = texture(map, at + vec2(cos(a), sin(a)) * r / 2048.).rgb, d = abs(t - c); float w = 1. - smoothstep(.010, .022, max(d.x, max(d.y, d.z))); s += t * w; sum += w; }
  return s / sum;
}
float slot(vec2 q) { q.y -= clamp(q.y, -.031, .031); return length(q) - .028; }           // one hole of the perforated board
void main() {
  float edge = 0., keep = 1.;
  if (vReveal < .999) { float f = vReveal * 1.06 - vGrow; if (f < 0.) discard; float w = max(.0045, 1.6 * fwidth(vGrow)); edge = ((1. - smoothstep(w * .5, w, f)) + .16 * (1. - smoothstep(0., .07, f))) * (1. - smoothstep(.86, 1., vReveal)); }
  if (vP.y > topOf(vP, vC.x > .5 && vB.w > 5.5 && uGarden > .003 ? .6 : 0.)) discard;
  vec3 n = normalize(vN), v = normalize(uEye - vP); if (!gl_FrontFacing) n = -n; vec4 L = lampsAt(vRest); vec3 c;
  if (vC.x > .5) {                                                                       // a lamp
    float k = vC.y < .5 ? L.x : vC.y < 1.5 ? L.y : vC.y < 2.5 ? L.z : L.w; vec3 g = vA.rgb; if (vB.w > 5.5) { g *= uGarden; vec3 w = vP - uEye; w = uEye + w * (uView.w > .5 ? (uView.x - uEye.z) / w.z : (uView.x - uEye.x) / w.x); float a = ((uView.w > .5 ? w.x : w.z) - uView.y) / uView.z; g *= pow(textureGrad(uExit, vec2(1. - abs(mod(a, 2.) - 1.), 1. - (w.y - uViewY.x) / uViewY.y), vec2(dFdx(a), 0.), vec2(0., dFdy(w.y) / uViewY.y)).rgb, vec3(2.2)); k = 1.; }
    else if (vB.w > 4.5) g *= pow(texture(uExit, vUv).rgb, vec3(2.2)); else if (vB.w > 2.5) { g = texture(uExit, vUv).rgb; g = g * g * 1.15 + .01; }
    else if (uRun.w > .5) { float f = vC.y < .5 ? uRun.x : uRun.y, d = f - dot(vP.xz, uRunAt.xy) - uRunAt.z, end = uRun.w < 1.5 ? smoothstep(15.2, 16.2, dot(vP.xz, uRunAt.xy) + uRunAt.z) * .8 : 0.; k *= max(end, smoothstep(0., .5, d) * (1. + 1.6 * exp(-d * .9))); }      // the light runs along the line, brightest at its tip
    c = g * k + vec3(.01, .009, .008);
  } else {
    vec3 albedo = vA.a < 0. ? vA.rgb : texture(uTiles, vec3(vUv, vA.a)).rgb * vA.rgb, m = n, shine = vec3(0.); float lit = 1., dark = 0.; if (uRun.w > .5) { float a = come(uRun.x + 1.6, vP, 4.2), b = come(uRun.y + 1.6, vP, 4.2); lit = uRun.w < 1.5 ? max(.012 + .70 * a + .288 * b, .55 * smoothstep(12.6, 17.4, dot(vP.xz, uRunAt.xy) + uRunAt.z)) : max(a, .055 * (1. - smoothstep(1., 7.5, dot(vP.xz, uRunAt.xy) + uRunAt.z)) * uLamps.w); dark = 1. - lit; } albedo *= 1. + vB.z * (hash(vSeed) * 2. - 1.); float shade = 1.;
    if (uRaw > .5 && vB.w > 7.5 && vB.w < 8.5) discard;                                      // the floor is not in its own mirror
    float close = 1. - smoothstep(1.5, 6., distance(uEye, vP)); if (close > 0. && vA.a > -.5) m = bumped(n, texture(uTiles, vec3(vUv, vA.a)).g / max(.02, vA.a > 3.5 ? .075 : .2), close * (vB.x > .8 ? .0016 : .0005));
    if (vB.w > 9.5) { vec2 q = vUv * .9; float t = texture(uTiles, vec3(q, 3.)).g * 6. + texture(uTiles, vec3(q.yx * 2.7 + .37, 3.)).g * 4.; albedo *= clamp(.30 + t, .35, 1.5); m = bumped(n, t, .004); }      // loose wool: the pile of the carpet picture, twice over
    else if (vB.w > 8.5) { float lod, hole = points(vUv, .0062, .0021, lod); hole = mix(hole, .36, lod); albedo *= 1. - .9 * hole; shade = 1. - .8 * hole; }
    else if (vB.w > 7.5) shade = 1.;
    else if (vB.w > 6.5) { float lod, q = points(vUv, .052, .0055, lod); vec2 id = floor(vUv / .052); float some = .35 + .65 * hash(id.x * 7.3 + id.y * 31.7), far = .5 + .5 * sin(vUv.x * 1.7 + sin(vUv.y * 2.3)); q = mix(q * some, .021, lod); shine = vec3(.74, .34, .115) * q * (.35 + .65 * far) * smoothstep(.15, .6, vRest.y); albedo *= 1. - .6 * q;
      if (uRun.w > .5) { vec2 s = vec2(dot(vP.xz, uRunAt.xy) + uRunAt.z, vRest.y); float patch_ = .5 + .28 * sin(s.x * 1.1 + 2. * sin(s.y * 1.7)) + .22 * sin(s.x * 2.7 - s.y * 3.1 + 1.3); shine *= smoothstep(0., .22, uRun.z * 1.7 - patch_ * .75 - s.x * .035 - .05 * hash(id.x * 3.1 + id.y * 17.)) * (1. + 2.2 * dark); } }
    else if (vB.w > 3.5) albedo *= mix(1., texture(uTiles, vec3(vUv, 4.)).g * 13.7, .16);
    else if (vB.w > 1.5) {                                                                    // real depth for the holes, without extra geometry
      vec2 g = vec2(.109, .2), q = vec2(vUv.x, vRest.y) - vec2(-.436, .025); vec2 inR = step(vec2(0.), q) * step(q, vec2(.872, 11.2)); vec2 cell = mod(q, g) - g * .5; float e = fwidth(q.x) + fwidth(q.y), d = slot(cell), hole = smoothstep(e * .5, -e * .5, d) * inR.x * inR.y;
      float lod = smoothstep(.02, .07, e); hole = mix(hole, .30 * inR.x * inR.y, lod); vec3 T = vec3(0., 0., -1.); float nv = max(abs(dot(v, n)), .12); vec2 q2 = cell - vec2(dot(v, T), v.y) * .018 / nv; float through = smoothstep(e * .5, -e * .5, slot(q2));
      vec3 inside = mix(albedo * .42, vec3(.004), max(through, lod)); albedo = mix(albedo, inside, hole); shade = 1. - hole; float rim = smoothstep(.006, 0., abs(d)) * (1. - lod) * inR.x * inR.y; albedo *= 1. + .12 * rim;
    }
    vec3 E;
    if (vC.z > .5 || vLm.x < 0.) E = (vec3(.16, .13, .11) * (.35 + .65 * max(n.y, 0.)) + .05) * dot(L, uRoom > .5 ? vec4(.5, 0., 0., 0.) : vec4(.5, .3, .3, .2)) * (vC.z > 1.5 ? vC.z * (.35 + .75 * max(dot(m, v), 0.)) : 1.);
    else { vec3 w = texture(uWhich, vLm).rgb; vec4 k = vec4(w, max(0., 1. - w.x - w.y - w.z)); vec3 t = uRoom > .5 ? even(uLight, vLm) : texture(uLight, vLm).rgb; if (uBare > .5) t = mix(texture(uLightBare, vLm).rgb, t, vState.y); E = light(t) * dot(k, L); E = max(E, vec3(.42, .36, .33) * vState.z * dot(L, vec4(.5, .1, .1, .3))); }
    E *= lit * clamp(1. + 1.3 * dot(m - n, vec3(.35, .8, .45)), .6, 1.4); c = albedo * E + shine * L.x;
    if (uRoom > .5) {                                                                      // the rooms of chapter 1: how much a surface mirrors at every angle, and the soft bloom of cloth seen from the side
      float nv = clamp(dot(n, v), 0., 1.), cloth = vC.w * pow(1. - nv, 3.); vec4 r = vB.x * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y, F = .04 * (-1.04 * a + r.z) + 1.04 * a + r.w;
      c = c * (1. - cloth) + E * cloth + (uMirror.x > .5 && vB.w > 7.5 && vB.w < 8.5 ? floorMirror() * .85 * max(F, 0.) : mirrored(vP, reflect(-v, m), vB.x) * max(F, 0.) * max(vB.y, .8 + .2 * vB.y) * clamp(dot(E, vec3(.5)) + .3 * lit, 0., 1.)) * shade * uGloss;
    } else if (vB.y > .01) { float nv = clamp(dot(n, v), 0., 1.), fr = .04 + .96 * pow(1. - nv, 5.) * (1. - vB.x) * (1. - vB.x); float lum = clamp(dot(E, vec3(.33)) * 1.4 + .12, 0., 1.); c += around(vP, reflect(-v, m), vB.x) * fr * vB.y * lum * shade * uGloss; }
    c += spot(vP, n, v, albedo, vB.x, vB.y * shade);
    if (uWave.x > .002) c += (albedo * 5. + .02) * shade * mix(1., .5, uRoom) * sound(vP, n, vSoak.x, vSoak.y, vSeed, uMouths.x); else if (uWave.x < 0.) keep = answer((albedo * 5. + .02) * shade, c);
    c *= 1. + vState.x * 1.1; c += albedo * vState.x * vec3(.10, .062, .032);
  }
  if (uRaw > .5) { o = vec4(min(c, vec3(30.)), 1.); return; }
  c *= focusOf(vP); c += uEdge * edge; c *= uFade; o = vec4(look(c) + (grain(gl_FragCoord.xy) - .5) / 255., keep);
}`
// ---- clear glass, 12 mm: two surfaces that mirror the room, green where the way through it is long, and a trace of the cloth that wiped it
const CLEAR_FRAG =
  HEAD +
  COMMON +
  /* glsl */ `
in vec3 vP, vN, vRest; in vec2 vUv, vLm; in float vGrow, vReveal; flat in vec4 vA, vB, vC; flat in vec3 vState; flat in float vSeed; uniform float uAir; out vec4 o;
float cloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(12.99, 78.23)), dot(i + vec2(1., 0.), vec2(12.99, 78.23)), dot(i + vec2(0., 1.), vec2(12.99, 78.23)), dot(i + 1., vec2(12.99, 78.23)))) * 43758.5); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
void main() {
  if (vP.y > topOf(vP)) discard; vec3 n = normalize(vN), v = normalize(uEye - vP); if (!gl_FrontFacing) n = -n; float nv = clamp(dot(n, v), .02, 1.), one = .04 + .96 * pow(1. - nv, 5.), two = 2. * one / (1. + one), through = 1. / sqrt(1. - (1. - nv * nv) / 2.31);
  vec2 at = vec2(abs(n.x) > .5 ? vP.z : vP.x, vP.y); float wiped = smoothstep(.42, .85, cloud(at * vec2(2.1, 1.3) + 7.) * .6 + cloud(at * vec2(9., 3.4) + at.yx * 2.) * .4), rough = .015 + .20 * wiped;
  vec3 r = reflect(-v, n), t = normalize(cross(n, vec3(0., 1., .001))), mirror = mix(around(vP, r, rough), around(vP - n * .012 + t * .010, normalize(r + t * .006), rough + .03), .45);
  float veil = .018 + .030 * wiped, tint = 1. - exp(-.075 * through), a = clamp(two + tint + veil, 0., .92);
  vec3 c = (mirror * two + vA.rgb * vec3(.55, .82, .74) * uAir * tint * .55 + vec3(.9, .93, .92) * uAir * veil * .55) / a; if (uRun.w > 1.5) c *= .03 + .97 * come(uRun.x + 1.6, vP, 4.2); o = vec4(look(c * uLamps.x * uFade) + (grain(gl_FragCoord.xy) - .5) / 255., a);
}`
export const clearMaterial = (own) =>
  new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: PART_VERT,
    fragmentShader: CLEAR_FRAG,
    uniforms: Object.assign(shared(), { uAir: { value: 0.5 } }, own),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
const shared = () => {
  const u: Record<string, any> = {}
  for (const k in U) u[k] = U[k]
  return u
}
type MakeMaterial = (own: Record<string, THREE.IUniform>) => THREE.RawShaderMaterial
const builtIn: MakeMaterial = (own) =>
  new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: PART_VERT,
    fragmentShader: PART_FRAG,
    uniforms: Object.assign(shared(), own),
  })

let chosen = builtIn
/** the material of everything that is built: walls, floors, ceilings */
export const partMaterial: MakeMaterial = (own) => chosen(own)
/** the VR page has a richer one, with every product in it. Nothing given: the one of the film again */
export const usePartMaterial = (make: MakeMaterial | null): void => {
  chosen = make ?? builtIn
}

// ---- seats: one shape drawn 533 times; each has its own light, taken from a small cube of light above it
const SEAT_VERT =
  HEAD +
  /* glsl */ `
in vec3 position, normal; in vec2 uv, uv1; in vec4 iAt; in vec4 iId; uniform mat4 viewMatrix, projectionMatrix; uniform sampler2D uCube; uniform float uSeats, uFrame;
out vec3 vP, vN, vE; out vec2 vUv, vLm; flat out float vSeed;
void main() {
  float s = sin(iAt.w), c = cos(iAt.w); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); float t = clamp((uSeats * (1. + .16) - iId.x) / .16, 0., 1.); t = 1. - pow(1. - t, 3.);
  vec3 w = R * position + iAt.xyz - vec3(0., 1.08 * (1. - t), 0.), n = R * normal; vP = w; vN = n; vUv = uv; vLm = uv1; vSeed = iId.y; int i = int(iId.y + .5); vec3 q = n * n;
  vE = q.x * texelFetch(uCube, ivec2(i, n.x > 0. ? 0 : 1), 0).rgb + q.z * texelFetch(uCube, ivec2(i, n.z < 0. ? 2 : 3), 0).rgb + q.y * texelFetch(uCube, ivec2(i, n.y > 0. ? 4 : 5), 0).rgb;
  gl_Position = t <= .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(w, 1.);
}`
const SEAT_FRAG =
  HEAD +
  COMMON +
  SOUNDS +
  /* glsl */ `
in vec3 vP, vN, vE; in vec2 vUv, vLm; flat in float vSeed; uniform sampler2D uShade; uniform float uFrame, uRaw; uniform vec3 uCloth; out vec4 o;
void main() {
  if (vP.y > topOf(vP)) discard; if (uRaw > 1.5) { o = vec4(9. / 255., 0., 0., 1.); return; } vec3 n = normalize(vN), v = normalize(uEye - vP); float ao = texture(uShade, vLm).r; ao *= ao; vec3 albedo, c; float keep = 1.;
  if (uFrame > .5) albedo = vec3(.022, .019, .018); else albedo = texture(uTiles, vec3(vUv, 4.)).rgb * uCloth * (.96 + .08 * hash(vSeed));
  float rim = pow(1. - clamp(dot(n, v), 0., 1.), 3.); c = albedo * vE * ao * 1.35 + (uFrame > .5 ? 0. : .055) * rim * vE * ao; c += spot(vP, n, v, albedo, .8, 0.) * ao; if (uWave.x > .002) c += (albedo * 11. + .03) * ao * sound(vP, normalize(n + vec3(0., 1.2, 0.)), .45, 0., 0., uMouths.y); else if (uWave.x < 0.) keep = answer((albedo * 11. + .03) * ao, c);
  c *= focusOf(vP) * uFade; o = vec4(look(c) + (grain(gl_FragCoord.xy) - .5) / 255., keep);
}`
export const seatMaterial = (own) =>
  new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: SEAT_VERT,
    fragmentShader: SEAT_FRAG,
    uniforms: Object.assign(shared(), own),
  })
export const glsl = { HEAD, COMMON, SOUNDS, shared, PART_VERT, PART_FRAG }

/* How sound travels through a room, drawn as continuous wavefronts.
   Every wave starts at a real loudspeaker of the model and runs in the direction its grille looks. A front is a piece of a sphere around that loudspeaker, as wide as the loudspeaker
   covers, so it is strong straight ahead and gets lost towards the sides. All fronts keep the same distance from each other and the same speed.
   A wall or a ceiling sends a front back: that is a front around the mirror image of the loudspeaker behind this surface (the image source method of room acoustics). It is there only
   inside the room, it has come the longer way, and it has lost what the surface keeps. A slatted surface breaks it up and spreads it.
   Two things are drawn: the fronts in the air (this file) and the line of light where a front runs over seats, walls and ceiling (sound() in engine/materials/surfaces.ts). Both follow the same numbers.
   This is an illustration of the principles, not a calculated simulation.
   The sound is played once when it comes into view. Then it rests and nothing is drawn any more, until the visitor leaves it and comes back (tick()).
   Where the bare hall is compared with the finished one (Before and after), each half has waves of its own, see SIDES.
   Only what can be seen is drawn. Seen from the front a wave is nearly invisible, it shows where one looks along it: at its edge. Those that come back are drawn as exactly this edge (RIM), a narrow ring that turns with the camera,
   instead of a whole sphere for each of them, and a front that stands around the camera is left out. So a hundred of them cost about as much as a few, on every screen.
   Time is taken in even steps (Even), so the waves run smoothly whatever the refresh rate of the screen is.
   The film sends: sound (how visible), reach (metres the first front has come), calm (0 = bare room, 1 = finished room), echoes (how much of what comes back is shown),
   paths (a few straight ways of the sound as thin lines) g1, g2, g3 (the groups of loudspeakers) and gap (1, less when the camera is close to a loudspeaker, so more than one front fits into the picture) */

import * as THREE from 'three'
import { device } from '@/engine/core/device'
import { uniforms } from '@/engine/materials/surfaces'

const RAD = Math.PI / 180,
  U = uniforms,
  MOST = U.uMouth.value.length
/* A place. step: metres between two fronts, speed: metres in a second, unit: size of small things (1 = a hall). room: x0 x1 y0 y1 z0 z1. top: height of the ceiling as GLSL, p = a point.
     mouths: the loudspeakers. at = where the sound starts, look = where the grille looks, wide = how far it covers to the side and up and down (degrees from the middle), group 1 to 3,
             gain, far = metres until it has faded, wait = metres the main sound has come when this one joins in (loudspeakers further back are delayed, so everything arrives together)
     walls:  the surfaces that send sound back: axis and place of the plane, share that comes back in the bare and in the finished room, spread = how much it is broken up
     echoes: which loudspeaker is seen in which walls, one after the other
     paths:  straight ways: loudspeaker, walls on the way, listener
     more:   further fronts that spring back from a hard surface, each from its own place
     crisp:  those that come back are drawn as thin edges only, so that many of them can cross without a haze */
const side = (x, z, y, k) => ({
    at: [x, y, z],
    look: [k, -0.1, (-1.6 - z) * 0.045],
    wide: [52, 40],
    group: 3,
    gain: 0.5,
    far: 6.2,
    wait: Math.hypot(7.5, z + 9.62),
  }),
  HEIGHT = [3.92, 4.57, 5.23, 5.9, 6.56, 7.02],
  DEPTH = [-5, -2.66, -0.33, 2.02, 4.36, 6.7]
const HALL = {
  step: 2.6,
  speed: 1.9,
  unit: 1,
  room: [-2.3, 27.75, 0.1, 12, -14.9, 8.95],
  top: '7.15 + max(0., p.x - 18.) * .34 * smoothstep(-11., 4., p.z)',
  mouths: [
    { at: [5.68, 5.72, -9.62], look: [0.38, -0.13, 0.92], wide: [66, 33], group: 1, gain: 1, far: 27 },
    { at: [22.33, 5.72, -9.62], look: [-0.42, -0.13, 0.9], wide: [66, 33], group: 1, gain: 1, far: 27 },
    { at: [4.62, 0.72, -8.72], look: [0.66, 0.06, 0.75], wide: [52, 34], group: 2, gain: 0.62, far: 13 },
    { at: [23.08, 0.72, -8.92], look: [-0.68, 0.06, 0.74], wide: [52, 34], group: 2, gain: 0.62, far: 13 },
    ...HEIGHT.map((y, i) => side(-1.8, DEPTH[i], y, 1)),
    ...HEIGHT.map((y, i) => side(27.2, DEPTH[i], y, -1)),
  ],
  walls: {
    ceiling: { axis: 1, at: 7.5, back: [0.8, 0.5], spread: [0, 1] },
    right: { axis: 0, at: 27.7, back: [0.86, 0.34], spread: [0, 0.35] },
    left: { axis: 0, at: -2.3, back: [0.86, 0.34], spread: [0, 0.35] },
    back: { axis: 2, at: 8.95, back: [0.86, 0.22], spread: [0, 0] },
  },
  echoes: [
    [0, 'ceiling'],
    [1, 'ceiling'],
    [0, 'right'],
    [1, 'left'],
    [0, 'back'],
    [1, 'back'],
    [0, 'right', 'back'],
    [1, 'left', 'back'],
    [0, 'back', 'ceiling'],
    [1, 'right', 'left'],
  ],
  paths: [
    [0, [8.6, 1.35, -3.6]],
    [0, [13.6, 3.1, 2.6]],
    [0, [18.2, 4.55, 6.9]],
    [1, [19.4, 1.35, -3.6]],
    [1, [14.4, 3.1, 2.6]],
    [1, [9.8, 4.55, 6.9]],
    [0, 'ceiling', [12.2, 2.3, 0.4]],
    [1, 'ceiling', [15.8, 2.3, 0.4]],
    [0, 'right', [17.6, 3.3, 3.4]],
    [1, 'left', [10.4, 3.3, 3.4]],
  ],
}
const mirrored = (o, m, names) => {
  const at = m.at.slice(),
    look = m.look.slice()
  let bare = 1,
    done = 1,
    sb = 0,
    sd = 0
  for (const n of names) {
    const w = o.walls[n]
    at[w.axis] = 2 * w.at - at[w.axis]
    look[w.axis] *= -1
    bare *= w.back[0]
    done *= w.back[1]
    sb = Math.max(sb, w.spread[0])
    sd = Math.max(sd, w.spread[1])
  }
  const last = o.walls[names[names.length - 1]]
  return { ...m, at, look, bare, done, spread: [sb, sd], turns: names.length, least: Math.abs(at[last.axis] - last.at) }
}
/* The same waves in the same hall, for the comparison: bare and finished. Both use the loudspeakers and the drawing of the hall, only what the room does with the sound differs.
   Someone speaks in the middle of the stage, and the sound spreads in domes.
   Bare: wherever it meets concrete a new front springs back at the moment it arrives, orange, so fronts from all sides cross each other.
   How many there are decides how much the picture costs: step (fewer, further apart), the list of bounces, and lines (how many of them run over seats and walls, worked out for every point of the picture).
   Finished: the same domes in calm blue, one after the other, and nothing comes back. */
const VOICE = {
  at: [14, 1.62, -10.35],
  look: [0, 0, 1],
  wide: [90, 90],
  group: 1,
  gain: 1,
  far: 60,
  /** it spreads to all sides. It fades before it reaches the camera, so no haze lies over the picture */
  dome: true,
}
/** a front that springs back from a hard surface: where, which way, how strong and how far. It starts when the first sound has reached this place */
const bounce = (at: number[], look: number[], gain: number, far: number) => ({
  at,
  look,
  gain,
  far,
  wide: [66, 60],
  group: 1,
  turns: 1,
  wait: Math.hypot(...VOICE.at.map((v, c) => v - at[c])),
})
const BARE = {
    ...HALL,
    step: 4.4,
    crisp: true,
    lines: 4,
    tone: { body: [1, 0.66, 0.34], edge: [1, 0.9, 0.74], back: [1, 0.36, 0.03] },
    room: [-2.43, 27.95, 0.1, 12, -18.4, 8.9],
    top: '8.55',
    mouths: [VOICE],
    echoes: [],
    paths: [],
    // one place on each surface is enough to see that the sound comes back. More of them cover the hall, and every one costs time
    more: [
      // the ceiling
      bounce([14, 8.5, -8.4], [0, -1, 0.1], 1.3, 17),
      // the walls on the right and on the left
      bounce([27.9, 4.4, -7.4], [-1, -0.05, 0.1], 1.9, 26),
      bounce([-2.4, 4.4, -7.4], [1, -0.05, 0.1], 1.9, 26),
      // the wall behind the stage
      bounce([14, 4.4, -18.3], [0, 0.05, 1], 1.1, 18),
    ],
  },
  FINISHED = {
    ...HALL,
    step: 2.9,
    crisp: true,
    tone: { body: [0.1, 0.38, 1], edge: [0.36, 0.72, 1], back: [0.1, 0.38, 1] },
    body: 0.2,
    mouths: [VOICE],
    echoes: [],
    paths: [],
  }
/** long: seconds until the waves rest, from: metres the first front has come at the beginning, so something is seen at once, way: metres it has come at the end. Both halves run at the same calm speed */
const SIDES = [
  { place: BARE, long: 11, from: 3, way: 32 },
  { place: FINISHED, long: 9, from: 3, way: 25.6 },
]
/** how the waves come to rest: 1 = they stop at once, 2 = quick at first and slower all the time */
const REST = 1.4
/** seconds until the waves of every other place rest */
const LONG = 5
/** a half begins when this much of it is seen */
const PART = 0.25
/** seconds until the finished half begins, when both halves come into view at once */
const LATER = 0.9
const num = (n) => Number(n).toFixed(4)
const HEAD = `precision highp float; precision highp int; precision highp sampler2D; uniform mat4 viewMatrix, projectionMatrix; uniform vec4 uWave; uniform vec4 uWaveMix; uniform vec3 uGroups, uEye;` // uWave: how visible, reach, how far the newest front is, distance of two fronts. uWaveMix: calm, echoes, paths
/** the colours of a place: body and edge of a front, and of those that come back */
const TONE = { body: [1, 0.7, 0.36], edge: [1, 0.8, 0.55], back: [0.93, 0.885, 0.8] }
const hue = (o, k: keyof typeof TONE) => `vec3(${(o.tone || TONE)[k].map(num).join(', ')})`
/** how strong the edge of a front that comes back is, and the veil beside it */
const EDGED = (o) => (o.tone ? [1.5, 1.15] : [1.15, 0.1])
const LEVEL = (o) => `
float group(float g) { return g < 1.5 ? uGroups.x : g < 2.5 ? uGroups.y : uGroups.z; }
float level(float way, float r, float far) {                                        // how strong a front still is: way = metres since the start, r = metres from its own loudspeaker
  float ahead = uWave.y - way; return smoothstep(0., ${num(o.step * 0.8)}, ahead) * (.62 + .75 * exp(-ahead / ${num(o.step * 1.3)})) * smoothstep(0., ${num(0.55 * o.unit)}, r) * smoothstep(far, far * .45, r) / (1. + r / (far * .55));
}`
const CLOUD = `
float cloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(12.99, 78.23)), dot(i + vec2(1., 0.), vec2(12.99, 78.23)), dot(i + vec2(0., 1.), vec2(12.99, 78.23)), dot(i + 1., vec2(12.99, 78.23)))) * 43758.5); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }`
/** only inside the room, softly at its walls and close to the camera */
const INSIDE = (o) => `
  vec2 x = vec2(p.x - ${num(o.room[0])}, ${num(o.room[1])} - p.x), z = vec2(p.z - ${num(o.room[4])}, ${num(o.room[5])} - p.z); float inside = min(min(min(x.x, x.y), min(z.x, z.y)), min(p.y - ${num(o.room[2])}, ${o.top} - p.y)); if (inside <= 0.) discard;
  dim *= smoothstep(0., ${num(0.7 * o.unit)}, inside) * smoothstep(${num(0.7 * o.unit)}, ${num(3.2 * o.unit)}, far);`
/** a whole front: the sound that comes straight from a loudspeaker */
const SHELL = (o) =>
  HEAD +
  LEVEL(o) +
  `
in vec2 position; in vec4 iAt, iLook, iWide, iGain; in vec2 iSpread;                // position: across the front, 0 its middle to 1 its edge, and once around
out vec3 vP, vN; out vec2 vAt; out float vCover; flat out float vGain, vTurns, vSpread;
void main() {
  float way = uWave.z + iWide.w * uWave.w, r = way - iAt.w, calm = uWaveMix.x; vTurns = iLook.w; vSpread = mix(iSpread.x, iSpread.y, calm);
  vGain = uWave.x * mix(iGain.x, iGain.y, calm) * group(iWide.z) * level(way, r, iGain.z) * (iLook.w > .5 ? uWaveMix.y : 1.);
  if (vGain < .008 || r <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float a = position.y * 6.2831853, h = position.x * cos(a) * iWide.x, v = position.x * sin(a) * iWide.y; vec3 f = iLook.xyz, s = normalize(cross(vec3(0., 1., 0.), f)), u = cross(f, s);
  vN = cos(v) * (cos(h) * f + sin(h) * s) + sin(v) * u; vP = iAt.xyz + vN * r; vAt = vec2(h, v); vCover = pow(max(0., cos(min(position.x, 1.) * 1.5708)), 1.5); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`
const SKIN = (o) =>
  HEAD +
  CLOUD +
  `
in vec3 vP, vN; in vec2 vAt; in float vCover; flat in float vGain, vTurns, vSpread; out vec4 o;
void main() {
  float q = vAt.y * ${num(57.2958 / 2.5)}, w = fwidth(q); vec3 p = vP, e = uEye - p; float far = length(e), edge = 1. - abs(dot(vN, e / far)), e2 = edge * edge, limb = .45 * e2 + .75 * e2 * e2 * e2 * edge, dim = vGain * vCover, most = dim * (.07 + 1.3 * limb); if (most < .010) discard;${INSIDE(o)}
  dim *= smoothstep(.010, .022, most); float line = (1. - smoothstep(0., 1.5 * w + .03, abs(fract(q) - .5) - .012)) * (1. - smoothstep(.22, .5, w));                // seen from the side a front is a thin edge, from the front hardly there: only its fine lines
  float broken = vSpread < .02 ? 1. : mix(1., smoothstep(.30, .78, cloud(vAt * 9. + vTurns * 5.)) * 1.25, vSpread), a = dim * broken * (vTurns > .5 ? ${o.crisp ? '.003 + 1.15 * e2 * e2 * e2 * e2 + .10 * e2 * e2' : '.018 + .50 * limb + .16 * line * limb'} : .030 + .86 * limb + .40 * line * limb);
  o = vec4((vTurns > .5 ? vec3(.93, .885, .80) : mix(vec3(1., .70, .36), vec3(1., .80, .55), limb)) * min(a, .8), 1.);
}`
/* The edge of a front. position: across the ring, -1 its outer border, 0 the edge itself, 1 its inner border, and once around.
   C = where the front comes from, E = the camera. Seen from a point on the sphere, i is the angle between its normal and the way to the camera: at 90 degrees one looks along the front.
   Only the part where i is close enough to 90 degrees to be seen is drawn: from i0 to 180 - i0. least = the smallest light that is still worth drawing, so weak fronts are narrower than strong ones */
const RIM = (o) =>
  HEAD +
  LEVEL(o) +
  `
in vec2 position; in vec4 iAt, iLook, iWide, iGain; in vec2 iSpread;
out vec3 vP; flat out vec3 vC, vF; flat out vec2 vW; flat out float vGain, vTurns, vSpread, vFrom;
void main() {
  float way = uWave.z + iWide.w * uWave.w, r = way - iAt.w, calm = uWaveMix.x; vTurns = iLook.w; vSpread = mix(iSpread.x, iSpread.y, calm); vC = iAt.xyz; vF = iLook.xyz; vW = iWide.xy;
  vGain = uWave.x * mix(iGain.x, iGain.y, calm) * group(iWide.z) * level(way, r, iGain.z) * (iLook.w > .5 ? uWaveMix.y : 1.); gl_Position = vec4(2., 2., 2., 1.);
  if (vGain < .008 || r <= 0.) return;
  float D = max(length(uEye - iAt.xyz), 1e-3); bool dome = vW.x > 9.; if (dome) vGain *= 1. - smoothstep(.80 * D, D, r); if (vGain < .008) return;
  float least = .006 / vGain; vFrom = vTurns > .5 ? sqrt(sqrt((sqrt(${num(EDGED(o)[1] ** 2)} + ${num(4 * EDGED(o)[0])} * least) - ${num(EDGED(o)[1])}) / ${num(2 * EDGED(o)[0])})) : max(dome ? .03 : .16, sqrt(least * 2.6)); if (vFrom > .96) return;
  vec3 e = uEye - iAt.xyz; float i0 = acos(1. - vFrom), s0 = r / D * sin(i0); if (s0 >= 1.) return;      // the front stands around the camera: nothing of it is seen from the side
  e /= D; float p0 = asin(s0), from = abs(i0 - p0), to = 3.14159265 - i0 - p0, mid = acos(min(r / D, D / r)), a = position.x < 0. ? mix(mid, from, -position.x) : mix(mid, to, position.x);
  float g = clamp(dot(e, vF), -.9999, .9999), wide = cos(min(max(vW.x, vW.y), 3.1)); vec3 s = normalize(vF - e * g), u = cross(e, s), q = vec3(from, mid, to), c = (wide - cos(q) * g) / max(sin(q) * sqrt(1. - g * g), vec3(1e-4));      // the ring is only as long as the loudspeaker covers
  float b = (position.y * 2. - 1.) * min(3.14159265, acos(clamp(min(min(c.x, c.y), c.z), -1., 1.)) + .05); vP = iAt.xyz + r * (cos(a) * e + sin(a) * (cos(b) * s + sin(b) * u)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`
const EDGE = (o) =>
  HEAD +
  CLOUD +
  `
in vec3 vP; flat in vec3 vC, vF; flat in vec2 vW; flat in float vGain, vTurns, vSpread, vFrom; out vec4 o;
float mesh(vec3 n) { vec2 q = vec2(asin(clamp(n.y, -1., 1.)), atan(n.x, n.z)) * 11.4592, w = vec2(length(vec2(dFdx(q.x), dFdy(q.x))), length(vec2(dFdx(q.y), dFdy(q.y)))), l = (1. - smoothstep(vec2(0.), 1.5 * w + .02, abs(fract(q) - .5))) * (1. - smoothstep(vec2(.16), vec2(.4), w)); return max(l.x, l.y); }      // fine lines around a dome, every five degrees
void main() {
  vec3 p = vP, n = normalize(p - vC), s = normalize(vec3(vF.z, 0., -vF.x)), u = cross(vF, s), e = uEye - p; vec2 at = vec2(atan(dot(n, s), dot(n, vF)), asin(clamp(dot(n, u), -1., 1.))); float across = length(at / vW); if (across >= 1.) discard;
  float far = length(e), edge = 1. - abs(dot(n, e / far)), e2 = edge * edge, dim = vGain * pow(cos(across * 1.5708), 1.5);${INSIDE(o)}
  float limb = .45 * e2 + .75 * e2 * e2 * e2 * edge, broken = vSpread < .02 ? 1. : mix(1., smoothstep(.30, .78, cloud(at * 9. + vTurns * 5.)) * 1.25, vSpread), a = dim * broken * smoothstep(vFrom, vFrom + .09, edge) * (vTurns > .5 ? ${o.crisp ? `${num(EDGED(o)[0])} * e2 * e2 * e2 * e2 + ${num(EDGED(o)[1])} * e2 * e2` : '.018 + .50 * limb'} : ${o.tone ? `${num(o.body || 0.1)} + 1.15 * limb + .12 * mesh(n)` : '.030 + .86 * limb'});
  o = vec4((vTurns > .5 ? ${hue(o, 'back')} : mix(${hue(o, 'body')}, ${hue(o, 'edge')}, min(limb, 1.))) * min(a, .8), 1.);
}`
const WAY = (o) =>
  HEAD +
  LEVEL(o) +
  `
in vec3 position; in vec4 aWay; out float vWay; flat out float vGain, vTurns;       // aWay: metres from the loudspeaker, share left in the bare and in the finished room, surfaces met
void main() { vWay = aWay.x; vTurns = aWay.w; vGain = uWave.x * uWaveMix.z * mix(aWay.y, aWay.z, uWaveMix.x) * uGroups.x; gl_Position = vGain < .004 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(position, 1.); }`
const STROKE = (o) =>
  HEAD +
  `
in float vWay; flat in float vGain, vTurns; out vec4 o;
void main() {
  float ahead = uWave.y - vWay; if (ahead < 0.) discard; float x = fract((uWave.z - vWay) / uWave.w), crest = exp(-x * 9.) + exp(-(1. - x) * 30.), a = vGain * smoothstep(0., ${num(o.step * 0.5)}, ahead) * smoothstep(0., ${num(o.unit)}, vWay) * ((vTurns > .5 ? .13 : .20) + .5 * crest);
  o = vec4((vTurns > .5 ? vec3(.93, .885, .80) : vec3(1., .76, .46)) * a, 1.);
}`
/** a piece of a sphere: 0 its middle to 1 its border, and once around */
function cap(rings: number, turns: number): Flat {
  const at = [0, 0]
  const faces: number[] = []
  for (let r = 1; r <= rings; r++) for (let t = 0; t <= turns; t++) at.push(r / rings, t / turns)
  const n = (r: number, t: number) => 1 + (r - 1) * (turns + 1) + t
  for (let t = 0; t < turns; t++) {
    faces.push(0, n(1, t), n(1, t + 1))
    for (let r = 1; r < rings; r++)
      faces.push(n(r, t), n(r + 1, t), n(r + 1, t + 1), n(r, t), n(r + 1, t + 1), n(r, t + 1))
  }
  return { at, faces }
}
/** a ring: -1 its outer border, 0 its middle, 1 its inner border, and once around */
function ring(half: number, turns: number): Flat {
  const at: number[] = []
  const faces: number[] = []
  for (let r = -half; r <= half; r++) for (let t = 0; t <= turns; t++) at.push(r / half, t / turns)
  const n = (r: number, t: number) => r * (turns + 1) + t
  for (let r = 0; r < half * 2; r++)
    for (let t = 0; t < turns; t++)
      faces.push(n(r, t), n(r + 1, t), n(r + 1, t + 1), n(r, t), n(r + 1, t + 1), n(r, t + 1))
  return { at, faces }
}
interface Flat {
  at: number[]
  faces: number[]
}
/** many fronts of one shape, in the order in which they set off */
class Fronts {
  readonly shape = new THREE.InstancedBufferGeometry()
  private order: number[]

  constructor({ at, faces }: Flat, list: { m: any; k: number; far: number }[]) {
    this.order = list.map((q) => q.k)
    const g = this.shape
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 2))
    g.setIndex(faces)
    const give = (name: string, size: number, of: (q: { m: any; k: number; far: number }) => number[]) =>
      g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(of)), size))
    give('iAt', 4, ({ m }) => [...m.at, m.wait])
    give('iLook', 4, ({ m }) => [...m.look, m.turns])
    give('iWide', 4, ({ m, k }) => [
      m.dome ? 99 : Math.min(m.wide[0] * 1.5, 100) * RAD,
      m.dome ? 99 : Math.min(m.wide[1] * 1.6, 80) * RAD,
      m.group,
      k,
    ])
    give('iGain', 4, ({ m, far }) => [m.gain * m.bare, m.gain * m.done, far, 0])
    give('iSpread', 2, ({ m }) => m.spread)
    g.instanceCount = 0
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100)
  }
  /** only those that have set off already. steps: how many distances between two fronts the first one has come */
  upTo(steps: number): void {
    let n = 0
    while (n < this.order.length && this.order[n] < steps) n++
    this.shape.instanceCount = n
  }
}
/** Time in even steps. The pictures do not come in exactly the same distance from each other, and the time measured between them jumps by a few thousandths of a second.
    Waves that follow it directly tremble. So each step is close to the ones before it, and what is missing is made up for little by little */
class Even {
  private left = 0
  private step = 1 / 60

  take(dt: number): number {
    if (!(dt > 0)) return 0
    this.left += dt
    this.step += (dt - this.step) * 0.12
    const now = Math.min(this.left, Math.max(0, this.step + (this.left - this.step) * 0.1))
    this.left -= now
    return now
  }
}
export class Acoustics {
  o: any
  /** the fronts that are drawn as a whole, and those of which only the edge is drawn */
  private whole: Fronts
  private edges: Fronts
  own!: {
    uWave: { value: THREE.Vector4 }
    uWaveMix: { value: THREE.Vector4 }
    uGroups: { value: THREE.Vector3 }
    uEye: { value: THREE.Vector3 }
  }
  mesh!: THREE.Group<THREE.Object3DEventMap>
  lines!: THREE.LineSegments<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >
  mouths: any
  phase!: number
  /** the fronts in the air of this place itself */
  private air!: THREE.Mesh[]
  /** the bare and the finished hall, for the comparison. Only the hall has them */
  private sides: Acoustics[] = []
  /** their waves, which are drawn on their own (scene/still.ts) */
  get halves(): THREE.Object3D[] {
    return this.sides.map((half) => half.mesh)
  }
  /** what is played now, and for how many seconds already, in each half */
  private playing: 'nothing' | 'room' | 'both' = 'nothing'
  private time = [0, 0]
  private even = new Even()
  /** has the finished half a right to begin? */
  private next = false

  constructor(place: any = HALL) {
    const o = (this.o = place),
      small = device.phone,
      unit = (v) => {
        const l = Math.hypot(...v)
        return v.map((q) => q / l)
      }
    const heard = o.mouths.map((m) => ({ ...m, bare: 1, done: 1, spread: [0, 0], turns: 0 })),
      back = o.echoes.slice(0, small ? 4 : 99).map(([i, ...names]) => mirrored(o, o.mouths[i], names)),
      more = (o.more || []).map((m) => ({ ...m, bare: 1, done: 1, spread: [0, 0] })),
      all = [...heard, ...back, ...more].map((m) => ({ wait: 0, least: 0, ...m, look: unit(m.look) }))
    // ---- fronts in the air: one curved piece for those that come straight from a loudspeaker, one narrow ring for the edges of all others, each drawn once for every front
    const list: any[] = []
    for (const m of all) {
      const far = m.far * (m.turns ? 1.25 : 1)
      for (let k = Math.floor((m.wait + m.least) / o.step); k <= Math.ceil((far + m.wait) / o.step); k++)
        list.push({ m, k, far })
    } // a front that comes back is not in the room before it has reached the wall
    list.sort((a, b) => a.k - b.k)
    const rim = (q) => q.m.turns > 0 || !!o.crisp
    this.whole = new Fronts(
      cap(small ? 10 : 12, small ? 32 : 40),
      list.filter((q) => !rim(q)),
    )
    this.edges = new Fronts(ring(o.tone ? 5 : 3, o.tone ? (small ? 96 : 128) : small ? 44 : 64), list.filter(rim))
    const own = { uWave: U.uWave, uWaveMix: U.uWaveMix, uGroups: { value: new THREE.Vector3(1, 1, 1) }, uEye: U.uEye },
      material = (vertexShader, fragmentShader) =>
        new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader,
          fragmentShader,
          uniforms: own,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          forceSinglePass: true,
          blending: THREE.CustomBlending,
          blendEquation: THREE.AddEquation,
          blendSrc: THREE.OneFactor,
          blendDst: 203,
        }) // 203: one minus the new color. So light laid over the picture never gets brighter than white
    this.own = own
    this.mesh = new THREE.Group()
    this.mesh.name = 'Sound'
    this.air = [
      new THREE.Mesh(this.whole.shape, material(SHELL(o), SKIN(o))),
      new THREE.Mesh(this.edges.shape, material(RIM(o), EDGE(o))),
    ]
    // ---- a few straight ways of the sound, mirrored at the surfaces they meet
    const V: any[] = [],
      D: any[] = []
    for (const [i, ...rest] of (o.paths || []) as any[][]) {
      const ear = rest.pop(),
        m = o.mouths[i],
        images: any[] = [m.at]
      for (const w of rest) {
        const p = images[images.length - 1].slice(),
          q = o.walls[w]
        p[q.axis] = 2 * q.at - p[q.axis]
        images.push(p)
      }
      const points = [ear]
      for (let k = rest.length; k > 0; k--) {
        const q = o.walls[rest[k - 1]],
          a = images[k],
          b = points[0],
          t = (q.at - a[q.axis]) / (b[q.axis] - a[q.axis])
        points.unshift(a.map((v, c) => v + (b[c] - v) * t))
      }
      points.unshift(m.at)
      let far = 0,
        bare = 1,
        done = 1
      for (let k = 1; k < points.length; k++) {
        const a = points[k - 1],
          b = points[k],
          l = Math.hypot(...a.map((v, c) => v - b[c]))
        V.push(...a, ...b)
        D.push(far, bare, done, k - 1, far + l, bare, done, k - 1)
        far += l
        if (rest[k - 1]) {
          bare *= o.walls[rest[k - 1]].back[0]
          done *= Math.sqrt(o.walls[rest[k - 1]].back[1])
        }
      }
    }
    const l = new THREE.BufferGeometry()
    l.setAttribute('position', new THREE.Float32BufferAttribute(V, 3))
    l.setAttribute('aWay', new THREE.Float32BufferAttribute(D, 4))
    this.lines = new THREE.LineSegments(l, material(WAY(o), STROKE(o)))
    for (const m of [this.lines, ...this.air]) {
      m.frustumCulled = false
      m.renderOrder = 9
      this.mesh.add(m)
    }
    this.mesh.visible = false
    // ---- the same loudspeakers and mirror images for the light on the surfaces
    const main = all.filter((m) => m.group < 3 || o.unit < 1),
      mouths = [...main.filter((m) => !m.turns), ...main.filter((m) => m.turns === 1)].slice(
        0,
        Math.min(MOST, o.lines ?? MOST, small ? 6 : MOST),
      ),
      v4 = (...a) => new THREE.Vector4(...a)
    this.mouths = {
      at: mouths.map((m) => v4(...m.at, m.far)),
      look: mouths.map((m) => (m.dome ? v4(0, 0, 0, 0) : v4(...m.look, m.turns))), // nothing: to all sides
      // across the front, to the side and upwards, each as long as the loudspeaker covers
      ...(() => {
        const side: any[] = [],
          up: any[] = []
        for (const m of mouths) {
          const f = new THREE.Vector3(...m.look),
            s = new THREE.Vector3(0, 1, 0).cross(f).normalize(),
            u = f.clone().cross(s)
          s.multiplyScalar(1 / Math.sin(Math.min(m.wide[0] * 1.4, 89) * RAD))
          u.multiplyScalar(1 / Math.sin(Math.min(m.wide[1] * 1.6, 80) * RAD))
          if (m.dome) {
            s.set(0, 0, 0)
            u.set(0, 0, 0)
          }
          side.push(v4(s.x, s.y, s.z, 0))
          up.push(v4(u.x, u.y, u.z, 0))
        }
        return { side, up }
      })(),
      list: mouths,
    }
    this.phase = 0
    if (place === HALL) this.sides = SIDES.map((half) => new Acoustics(half.place))
  }
  alive(s) {
    return s.sound > 0.002
  }
  /** is the bare hall compared with the finished one? Then everything that comes back is shown and all loudspeakers play */
  compared(s) {
    return this.alive(s) && this.sides.length > 0 && s.echoes > 0.5 && s.g3 > 0.5 && !(s.near > 0.002) && !s.place
  }
  /** The sound runs once and comes to rest softly. here: is this the place one is in? Returns whether the picture has to be drawn again */
  tick(dt, s, here) {
    dt = this.even.take(dt)
    if (!here || !this.alive(s)) {
      this.playing = 'nothing'
      return false
    }
    const t = this.time,
      now = this.compared(s) ? 'both' : 'room'
    if (now !== this.playing) {
      this.playing = now
      t.fill(0)
      this.next = false
    }
    if (now === 'room') {
      if (t[0] >= LONG) return false
      t[0] = Math.min(LONG, t[0] + dt)
      this.phase = (this.o.speed * t[0] * (1 - t[0] / LONG / 2)) % this.o.step
      return true
    }
    // the finished half follows when the bare one has been seen: at once if that has filled the screen, otherwise a moment later
    const finished = s.calm > 0.5
    if (finished || s.split >= 0.9995) this.next = true
    const seen = [!finished && s.split > PART, finished || (s.split < 1 - PART && (this.next || t[0] > LATER))]
    let more = false
    SIDES.forEach(({ long }, i) => {
      if (!seen[i] || t[i] >= long) return
      t[i] = Math.min(long, t[i] + dt)
      more = true
    })
    return more
  }
  /** shows the waves of the half that is drawn now */
  private compare(s) {
    const half = s.calm > 0.5 ? 1 : 0
    this.sides.forEach((side, i) => {
      side.mesh.visible = false
      if (i !== half) return
      const { long, from, way } = SIDES[i],
        left = Math.max(0, 1 - this.time[i] / long),
        reach = way - (way - from) * left ** REST
      side.phase = reach % side.o.step
      side.set({ ...s, reach, gap: 1, paths: 0 })
    })
  }
  set(s) {
    const both = this.compared(s)
    this.mesh.visible = this.alive(s) && !both
    if (both) return this.compare(s)
    if (!this.mesh.visible) return
    const o = this.o,
      g = [s.g1, s.g2, s.g3],
      M = this.mouths,
      step = o.step * s.gap
    this.whole.upTo(s.reach / step)
    this.edges.upTo(s.reach / step)
    this.lines.visible = s.paths > 0.002
    this.own.uGroups.value.fromArray(g)
    U.uWave.value.set(s.sound, s.reach, this.phase * s.gap, step)
    U.uWaveMix.value.set(s.calm, s.echoes, s.paths, o.unit)
    let k = 0,
      direct = 0
    M.list.forEach((m, i) => {
      const gain = m.gain * (m.bare + (m.done - m.bare) * s.calm) * g[m.group - 1] * (m.turns ? s.echoes : 1)
      if (gain < 0.01) return
      U.uMouth.value[k].copy(M.at[i])
      U.uMouthLook.value[k].copy(M.look[i])
      U.uMouthSide.value[k].copy(M.side[i]).w = gain
      U.uMouthUp.value[k++].copy(M.up[i])
      if (!m.turns) direct = k
    })
    U.uMouths.value.set(k, direct) // only those that are heard now
  }
}

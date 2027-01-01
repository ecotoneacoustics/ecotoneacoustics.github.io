/* One camera for the three reels. Each has its own path; how it gets from one room to the next, by way of the model of all rooms, is in scene/model.ts.
   A path is a list of places on the clock of its reel (1 = one screen of scrolling). Between two places it follows a smooth curve; at a "hold" it comes to rest. Nothing else may move the camera. */

import * as THREE from 'three'
import { PLACES, filmTime, storyKeys, BEATS } from '@/engine/film/stories'
import { uniforms } from '@/engine/materials/surfaces'
import { clamp, smooth, lerp } from '@/lib/math'

/* All rooms stand in one building, see engine/film/stories.ts: metres along the passage, or from a corner of the room, and from its floor.
     The way in and the way out of a room begin and end in the corner that is open in the model, looking the same way as one looks at the model. So both are one straight flight. */
const { passage, theatre, office, classroom } = PLACES
// at: time on the clock of the reel, in walk time, to which the stories are added (engine/film/stories.ts). eye, to: metres (x right wall, y up, -z stage). fov: height of view in degrees. sx, sy: lens shift, keeps verticals straight.
const HALL = [
  { at: 0, eye: [-1.7, 10.4, 8.4], to: [14.5, 0.6, -7.2], fov: 47, sx: -0.17, sy: 0.05, hold: 1 },
  { at: 1.5, eye: [-1.6, 9.5, 6.8], to: [14.6, 0.6, -8.2], fov: 48, sx: -0.03 },
  { at: 3, eye: [-1.6, 8.6, 3.8], to: [16.6, 2.1, -7.0], fov: 53 },
  { at: 4.4, eye: [-1.7, 8.0, 1.9], to: [14.6, 1.4, -2.9], fov: 58 },
  { at: 5.3, eye: [0.7, 4.7, -0.4], to: [14.0, 4.4, -9.4], fov: 57 },
  { at: 6.3, eye: [2.7, 2.9, -1.9], to: [14.4, 5.9, -11.4], fov: 54 },
  { at: 7.5, eye: [0, 3.3, 0], to: [15.5, 3.3, -12.64], fov: 49.6, sy: 0.127, hold: 1 },
  // here the walk stops, and the hall is told: loudspeakers, ceiling, walls, seats, floor (engine/film/stories.ts)
  { at: 8.6, eye: [0, 3.3, 0], to: [15.5, 3.3, -12.64], fov: 49.6, sy: 0.127, hold: 1 },
  // from above the rows: the same hall without any treatment
  { at: 9.05, eye: [2.9, 4.5, -0.6], to: [15.4, 2.4, -8.4], fov: 58 },
  { at: 9.55, eye: [6.6, 5.4, 6.4], to: [16.4, 3.2, -8.2], fov: 66, hold: 1 },
  { at: 13.5, eye: [6.6, 5.4, 6.4], to: [16.4, 3.2, -8.2], fov: 66, hold: 1 },
  { at: 14.1, eye: [6.2, 3.9, -1.0], to: [23.0, 2.5, -8.2], fov: 58 },
  { at: 14.55, eye: [10.4, 2.7, -6.5], to: [27.0, 2.4, -7.7], fov: 53 },
  { at: 14.9, eye: [17.4, 2.7, -8.2], to: [28.4, 2.2, -8.5], fov: 54 },
  // through the double door and down the passage. At its end the exit, on the left the way into the home theatre
  { at: 15.45, eye: [21.9, 2.1, -8.5], to: [30.6, 1.95, -8.58], fov: 54 },
  { at: 15.95, eye: [25.6, 1.74, -8.58], to: passage(9.0, 0, 1.72), fov: 55 },
  { at: 16.5, eye: passage(1.5, 0, 1.68), to: passage(17.6, 0.05, 1.78), fov: 57 },
  { at: 17.45, eye: passage(8.0, -0.32, 1.66), to: passage(17.6, 0.15, 1.66), fov: 56 },
  { at: 18.05, eye: passage(11.3, -0.55, 1.64), to: passage(17.6, 0.7, 1.56), fov: 56 },
  { at: 18.55, eye: passage(13.55, -0.2, 1.64), to: theatre(-1.1, 2.6, 1.85), fov: 56 },
  { at: 18.9, eye: passage(14.2, 1.3, 1.66), to: theatre(-0.9, 5.4, 1.75), fov: 56 },
  { at: 19.4, eye: theatre(-2.42, 0.42, 1.96), to: theatre(1.0, 7.0, 1.62), fov: 56, hold: 1 },
  { at: 20.25, eye: theatre(-2.52, 1.0, 1.94), to: theatre(1.2, 7.0, 1.56), fov: 56, hold: 1 },
  // back to the last row, and out through the open ceiling
  { at: 21, eye: theatre(-1.2, 3.1, 1.85), to: theatre(1.2, 7.4, 1.35), fov: 56 },
  { at: 21.75, eye: theatre(-2.42, 0.45, 1.96), to: theatre(1.0, 7.0, 1.5), fov: 57, hold: 1 },
  { at: 23.5, eye: theatre(-2.42, 0.45, 1.96), to: theatre(1.0, 7.0, 1.5), fov: 57, hold: 1 },
]
const OFFICE = [
  { at: 0, eye: office(9.42, 0.5, 1.55), to: office(3.6, 7.4, 1.72), fov: 56, hold: 1 },
  { at: 0.85, eye: office(9.3, 0.7, 1.55), to: office(3.65, 7.5, 1.71), fov: 56 },
  // the ceiling comes down
  { at: 1.55, eye: office(9.05, 0.95, 1.38), to: office(4.4, 5.6, 3.0), fov: 59, hold: 1 },
  { at: 2.2, eye: office(8.9, 1.1, 1.38), to: office(4.4, 5.6, 3.0), fov: 59, hold: 1 },
  // after the stories: the movable wall comes out of its pocket, then close to it, and back to the corner
  { at: 2.65, eye: office(8.6, 3.2, 1.62), to: office(5.4, 6.6, 1.62), fov: 58 },
  { at: 3.15, eye: office(9.7, 0.62, 1.62), to: office(4.6, 4.6, 1.62), fov: 60, sx: -0.1, hold: 1 },
  { at: 4.55, eye: office(9.6, 0.75, 1.62), to: office(4.7, 4.6, 1.62), fov: 60, sx: -0.1, hold: 1 },
  { at: 5.3, eye: office(8.4, 1.5, 1.66), to: office(5.0, 4.4, 1.85), fov: 56, sx: -0.12 },
  { at: 5.9, eye: office(8.0, 1.8, 1.7), to: office(5.0, 4.4, 2.0), fov: 56, sx: -0.12, hold: 1 },
  { at: 6.3, eye: office(8.0, 1.8, 1.7), to: office(5.0, 4.4, 2.0), fov: 56, sx: -0.12, hold: 1 },
  { at: 7.0, eye: office(9.42, 0.5, 1.6), to: office(3.6, 7.4, 1.66), fov: 57, hold: 1 },
  { at: 8.8, eye: office(9.42, 0.5, 1.6), to: office(3.6, 7.4, 1.66), fov: 57, hold: 1 },
]
const CLASS = [
  { at: 0, eye: classroom(8.88, 0.5, 1.72), to: classroom(3.6, 8.0, 1.92), fov: 56, hold: 1 },
  { at: 0.85, eye: classroom(8.7, 0.75, 1.72), to: classroom(3.55, 8.1, 1.9), fov: 56 },
  // the round panels come down
  { at: 1.55, eye: classroom(8.3, 1.0, 1.5), to: classroom(4.3, 5.8, 3.0), fov: 60, hold: 1 },
  { at: 2.2, eye: classroom(8.15, 1.2, 1.5), to: classroom(4.25, 5.9, 3.0), fov: 60, hold: 1 },
  // after the stories: back to the last row
  { at: 2.8, eye: classroom(5.3, 4.6, 1.75), to: classroom(4.9, 9.6, 1.62), fov: 56 },
  { at: 3.4, eye: classroom(8.75, 0.7, 1.34), to: classroom(3.9, 8.6, 1.72), fov: 56, hold: 1 },
  { at: 4.3, eye: classroom(8.75, 0.7, 1.34), to: classroom(3.9, 8.6, 1.72), fov: 56, hold: 1 },
  { at: 6.1, eye: classroom(8.75, 0.7, 1.34), to: classroom(3.9, 8.6, 1.72), fov: 56, hold: 1 },
]
// the upright phone picture has its own places
const TALL_HALL = {
  0: { eye: [-1.7, 11.2, 8.6], to: [12.5, -1.5, -5.5], fov: 62, sx: 0, sy: -0.1 },
  1.5: { eye: [-1.6, 10.6, 7.6], to: [13.4, -0.6, -7.4], fov: 64, sx: 0 },
  3: { eye: [-1.6, 9.2, 4.6], to: [16, 1.4, -6.6], fov: 68 },
  4.4: { eye: [-1.7, 9.0, 2.6], to: [13.6, 0.6, -3.0], fov: 72 },
  5.3: { fov: 72 },
  6.3: { fov: 70 },
  7.5: { eye: [-0.6, 3.5, 0.6], to: [17.4, 4.1, -9.6], fov: 68, sy: 0.02 },
  8.6: { eye: [-0.6, 3.5, 0.6], to: [17.4, 4.1, -9.6], fov: 68, sy: 0.02 },
  9.05: { fov: 64, sy: -0.04 },
  9.55: { eye: [6.6, 5.4, 6.4], to: [17.2, 3.4, -8.2], fov: 60 },
  13.5: { eye: [6.6, 5.4, 6.4], to: [17.2, 3.4, -8.2], fov: 60 },
  14.1: { fov: 66, sy: -0.03 },
  14.55: { fov: 68, sy: -0.05 },
  14.9: { fov: 70, sy: -0.05 },
  15.95: { fov: 70, sy: -0.05 },
  15.45: { fov: 70, sy: -0.05 },
  16.5: { fov: 72, sy: -0.03 },
  17.45: { fov: 72, sy: -0.03 },
  18.05: { fov: 72, sy: -0.03 },
  18.55: { fov: 72, sy: -0.04 },
  18.9: { fov: 73, sy: -0.05 },
  19.4: { eye: theatre(-2.3, 0.5, 1.98), to: theatre(0.1, 7.6, 1.42), fov: 74, sy: -0.05 },
  20.25: { eye: theatre(-2.4, 1.0, 1.96), to: theatre(0.5, 7.5, 1.38), fov: 74, sy: -0.05 },
  21: { fov: 72, sy: -0.05 },
  21.75: { eye: theatre(-2.3, 0.5, 1.98), to: theatre(0.1, 7.6, 1.42), fov: 74, sy: -0.05 },
  23.5: { eye: theatre(-2.3, 0.5, 1.98), to: theatre(0.1, 7.6, 1.42), fov: 74, sy: -0.05 },
}
const TALL_OFFICE = {
  0: { eye: office(9.45, 0.5, 1.6), to: office(5.4, 7.4, 1.42), fov: 74, sy: -0.05 },
  0.85: { eye: office(9.3, 0.7, 1.6), to: office(5.3, 7.5, 1.42), fov: 74, sy: -0.05 },
  1.55: { to: office(5.2, 5.8, 2.7), fov: 76, sy: -0.05 },
  2.2: { to: office(5.2, 5.8, 2.7), fov: 76, sy: -0.05 },
  2.65: { fov: 74, sy: -0.08 },
  3.15: { to: office(5.0, 5.2, 1.5), fov: 77, sx: 0, sy: -0.12 },
  4.55: { to: office(5.0, 5.2, 1.5), fov: 77, sx: 0, sy: -0.12 },
  5.3: { fov: 72, sx: 0, sy: -0.12 },
  5.9: { fov: 70, sx: 0, sy: -0.12 },
  6.3: { fov: 70, sx: 0, sy: -0.12 },
  7: { eye: office(9.45, 0.5, 1.6), to: office(5.4, 7.4, 1.42), fov: 74, sy: -0.05 },
  8.8: { eye: office(9.45, 0.5, 1.6), to: office(5.4, 7.4, 1.42), fov: 74, sy: -0.05 },
}
const TALL_CLASS = {
  0: { eye: classroom(8.88, 0.5, 1.76), to: classroom(5.2, 8.6, 1.58), fov: 76, sy: -0.05 },
  0.85: { eye: classroom(8.7, 0.75, 1.76), to: classroom(5.1, 8.7, 1.57), fov: 76, sy: -0.05 },
  1.55: { to: classroom(5.0, 6.2, 2.7), fov: 77, sy: -0.05 },
  2.2: { to: classroom(5.0, 6.3, 2.7), fov: 77, sy: -0.05 },
  2.8: { fov: 72, sy: -0.06 },
  3.4: { to: classroom(5.4, 8.8, 1.45), fov: 76, sy: -0.05 },
  4.3: { to: classroom(5.4, 8.8, 1.45), fov: 76, sy: -0.05 },
  6.1: { to: classroom(5.4, 8.8, 1.45), fov: 76, sy: -0.05 },
}
const WALKS = [
  [HALL, TALL_HALL],
  [OFFICE, TALL_OFFICE],
  [CLASS, TALL_CLASS],
]
const flat = (k) => [...k.eye, ...k.to, k.fov, k.sx || 0, k.sy || 0]
const DEG = 180 / Math.PI,
  aim = (v) => {
    const x = v[3] - v[0],
      y = v[4] - v[1],
      z = v[5] - v[2],
      l = Math.hypot(x, y, z)
    return [Math.atan2(x, -z) * DEG, Math.asin(y / l) * DEG, l]
  } // which way it looks: round the compass, up or down, how far
export class Path {
  keys: any
  t: any
  v: any
  m: any
  out!: Float64Array<ArrayBuffer>
  aims!: any[]
  turn: any

  constructor(keys) {
    this.keys = keys
    this.t = keys.map((k) => k.at)
    this.v = keys.map(flat)
    const n = keys.length
    this.m = this.v.map((v, i) =>
      v.map((_, c) => {
        // slopes: none at a hold, never overshooting in between
        if (keys[i].hold || i === 0 || i === n - 1) return 0
        const a = (this.v[i][c] - this.v[i - 1][c]) / (this.t[i] - this.t[i - 1]),
          b = (this.v[i + 1][c] - this.v[i][c]) / (this.t[i + 1] - this.t[i])
        if (a * b <= 0) return 0
        const w1 = 2 * (this.t[i + 1] - this.t[i]) + this.t[i] - this.t[i - 1],
          w2 = this.t[i + 1] - this.t[i] + 2 * (this.t[i] - this.t[i - 1])
        return (w1 + w2) / (w1 / a + w2 / b)
      }),
    )
    this.out = new Float64Array(9)
    // to and from the places of a story the camera turns evenly on the spot it flies over. If only the point it looks at moved, that point would pass close by the camera and whirl it round
    this.aims = []
    for (let i = 0; i < n; i++)
      if (keys[i].told || (keys[i - 1] || {}).told || (keys[i + 1] || {}).told) {
        const a = aim(this.v[i]),
          b = this.aims[i - 1]
        if (b) a[0] += 360 * Math.round((b[0] - a[0]) / 360)
        this.aims[i] = a
      }
    this.turn = this.aims.map((a, i) => {
      const b = this.aims[i - 1],
        d = this.aims[i + 1],
        k = keys[i]
      if (k.hold || (k.told && !k.pass)) return [0, 0, 0]
      if (k.pass)
        return a.map((_, c) => {
          const p = (a[c] - b[c]) / (this.t[i] - this.t[i - 1]),
            q = (d[c] - a[c]) / (this.t[i + 1] - this.t[i])
          return p * q <= 0 ? 0 : (2 * p * q) / (p + q)
        })
      const e = 1e-3,
        x = this.at(this.t[i] + e).slice(),
        y = aim(x),
        z = aim(this.at(this.t[i] + 2 * e))
      return y.map((v, c) => (z[c] - v) / e) // back on the walk: at the pace the walk goes on with
    })
  }
  at(t) {
    const T = this.t,
      n = T.length
    let i = 0
    t = clamp(t, T[0], T[n - 1])
    while (i < n - 2 && t > T[i + 1]) i++
    const h = T[i + 1] - T[i],
      s = (t - T[i]) / h,
      s2 = s * s,
      s3 = s2 * s,
      a = this.v[i],
      b = this.v[i + 1],
      ma = this.m[i],
      mb = this.m[i + 1]
    const w = 2 * s3 - 3 * s2 + 1,
      x = (s3 - 2 * s2 + s) * h,
      y = -2 * s3 + 3 * s2,
      z = (s3 - s2) * h,
      o = this.out
    for (let c = 0; c < 9; c++) o[c] = w * a[c] + x * ma[c] + y * b[c] + z * mb[c]
    if (this.turn && (this.keys[i].told || this.keys[i + 1].told)) {
      const p = this.aims[i],
        q = this.aims[i + 1],
        u = this.turn[i],
        v = this.turn[i + 1],
        f = (c) => w * p[c] + x * u[c] + y * q[c] + z * v[c],
        yaw = f(0) / DEG,
        up = f(1) / DEG,
        far = Math.max(0.5, f(2)),
        k = Math.cos(up) * far
      o[3] = o[0] + Math.sin(yaw) * k
      o[4] = o[1] + Math.sin(up) * far
      o[5] = o[2] - Math.cos(yaw) * k
    }
    return o
  }
}
export class Rig {
  camera!: THREE.PerspectiveCamera
  target!: THREE.Vector3
  pointer!: { x: number; y: number; tx: number; ty: number; on: number }
  sway!: number
  opening: any
  paths!: Path[][]
  right!: THREE.Vector3
  up!: THREE.Vector3
  dir!: THREE.Vector3
  h: any
  raise: any
  aspect!: number
  mix!: number
  tops: any
  planning!: boolean;
  in!: { of: any; x: any[]; v: number[] }
  v!: Float64Array<ArrayBuffer>
  near: any

  constructor() {
    this.camera = new THREE.PerspectiveCamera(50, 1.78, 0.06, 90)
    this.target = new THREE.Vector3()
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0 }
    this.sway = 1
    this.opening = null
    const upright = (w, t) => w.map((k) => ({ ...k, ...t[k.at] })),
      whole = (keys, own, reel) =>
        [...keys.map((k) => ({ ...k, at: filmTime(k.at, reel) })), ...own].sort((a, b) => a.at - b.at)
    this.paths = WALKS.map(([w, t], i) => {
      const told = storyKeys(i + 1)
      return [new Path(whole(w, told.wide, i + 1)), new Path(whole(upright(w, t), told.tall, i + 1))]
    })
    this.right = new THREE.Vector3()
    this.up = new THREE.Vector3(0, 1, 0)
    this.dir = new THREE.Vector3()
  }
  size(w, h) {
    this.h = h
    this.raise = null
    this.aspect = w / h
    this.camera.aspect = this.aspect
    this.mix = smooth((1.15 - this.aspect) / 0.45)
  }
  fit(tops) {
    this.tops = tops
    this.raise = null
  }
  /** upright screens: where the end of a thin line or a small number would lie behind the words, the whole picture slides up, like the shift of an architect's lens. By how much is worked out once for every annotation */
  lift(path, t) {
    if (!this.tops || this.mix < 0.5 || this.planning) return 0
    if (!this.raise) {
      this.raise = [[], [], []]
      this.planning = true
      const v = new THREE.Vector3(),
        px = 1 / this.h
      for (const b of BEATS) {
        const top = this.tops[b.i],
          K = this.raise[b.reel - 1],
          told = !!b.eye
        if (!top) continue
        let low = 0,
          high = 1
        for (const k of told ? [0.15, 0.95] : [0.1, 0.3, 0.5, 0.7, 0.9]) {
          this.apply(b.first + (b.last - b.first) * k, b.reel - 1)
          for (const p of [b.tall.point || b.point]) {
            v.fromArray(p).project(this.camera)
            if (v.z < 1 && Math.abs(v.x) < 1) {
              low = Math.max(low, (1 - v.y) / 2)
              high = Math.min(high, (1 - v.y) / 2)
            }
          }
        }
        const much = clamp(low - top + 30 * px, 0, clamp(high - 84 * px, 0, 0.22)),
          last = K[K.length - 1],
          from = Math.max(last ? last[0] + 0.01 : 0, told ? b.start : b.first - 0.5)
        if (last && last[0] > b.start - 0.3 && last[1] === 0 && K.length > 1) K.pop()
        else K.push([from, 0])
        K.push([b.first, much], [b.last, much])
        K.push([b.last + 0.5, 0])
      }
      this.planning = false
    }
    const K = this.raise[path]
    if (!K || !K.length || t <= K[0][0]) return 0
    let i = 1
    while (i < K.length && t > K[i][0]) i++
    if (i === K.length) return 0
    return lerp(K[i - 1][1], K[i][1], smooth((t - K[i - 1][0]) / Math.max(0.001, K[i][0] - K[i - 1][0])))
  }
  /** the camera of an open annotation (features/film/legend.ts), in the shape of a path: eye, to, fov, lens shift. It follows its goal like a camera on a rail, from wherever it is, so one can change one's mind on the way */
  inside(s, dt) {
    const b = BEATS[s.nearOf],
      k = b.inside.parts[s.part].view,
      m = this.mix,
      goal = k.wide.map((v, i) => v + (k.tall[i] - v) * m),
      a = aim(goal),
      want = [goal[0], goal[1], goal[2], a[0], a[1], a[2], goal[6], goal[7], goal[8]],
      I = this.in
    if (!I || I.of !== s.nearOf || s.near < 0.02) {
      this.in = { of: s.nearOf, x: want, v: want.map(() => 0) }
      return true
    }
    want[3] += 360 * Math.round((I.x[3] - want[3]) / 360)
    const far = Math.hypot(want[0] - I.x[0], want[1] - I.x[1], want[2] - I.x[2]),
      w = 3.4 / (1 + far / 16)
    let moves = false,
      left = Math.min(dt, 0.1)
    while (left > 1e-4) {
      const h = Math.min(left, 1 / 60)
      left -= h
      for (let i = 0; i < 9; i++) {
        const d = I.x[i] - want[i],
          c = I.v[i] + (-w * w * d - 2 * w * I.v[i]) * h
        I.v[i] = c
        I.x[i] += c * h
        if (Math.abs(d) > 1e-4) moves = true
      }
    }
    return moves
  }
  /** follow the pointer a little, like leaning in a chair */
  lean(dt) {
    const p = this.pointer,
      k = 1 - Math.exp(-dt * 3.2),
      a = p.x,
      b = p.y
    p.x += (p.tx - p.x) * k
    p.y += (p.ty - p.y) * k
    return Math.abs(p.x - a) + Math.abs(p.y - b) > 1e-5
  }
  /** the camera of a reel. path: 0 auditorium, 1 office, 2 classroom. pane: shape of the part of the window this picture gets, if it is not all of it */
  apply(t, path = 0, pane = 0) {
    const [wide, tall] = this.paths[path],
      a = wide.at(t),
      b = this.mix > 0 ? tall.at(t) : a,
      m = this.mix,
      c = this.camera,
      v = this.v || (this.v = new Float64Array(9)),
      g = (i) => v[i]
    for (let i = 0; i < 9; i++) v[i] = a[i] + (b[i] - a[i]) * m
    if (this.near > 0 && this.in) {
      // between the walk and the open annotation: the place moves in a straight line, the view turns evenly
      const n = this.near,
        x = this.in.x,
        p = aim(v)
      let yaw = x[3] - p[0]
      yaw -= 360 * Math.round(yaw / 360)
      const Y = (p[0] + yaw * n) / DEG,
        H = (p[1] + (x[4] - p[1]) * n) / DEG,
        D = p[2] + (x[5] - p[2]) * n,
        c = Math.cos(H) * D
      for (const i of [0, 1, 2, 6, 7, 8]) v[i] += (x[i] - v[i]) * n
      v[3] = v[0] + Math.sin(Y) * c
      v[4] = v[1] + Math.sin(H) * D
      v[5] = v[2] - Math.cos(Y) * c
    }
    const o = path === 0 ? this.opening : null,
      h = o ? o.camera(v, t, m) : 0 // the blueprint has its own place to stand and hands over before the building starts
    const inside = path === 0 ? smooth((v[0] - 24) / 5) : 1 // rooms are small: lean less
    c.position.set(g(0), g(1), g(2))
    this.target.set(g(3), g(4), g(5))
    this.dir.subVectors(this.target, c.position)
    const d = this.dir.length()
    this.right.crossVectors(this.dir, this.up).normalize()
    const s =
      this.sway * (1 - 0.72 * inside) * Math.min(d, 12) * 0.022 * (h > 0 ? 1 + ((o.s.pointer ? 2.1 : 0) - 1) * h : 1)
    c.position.addScaledVector(this.right, this.pointer.x * s)
    c.position.y -= this.pointer.y * s * 0.6
    c.lookAt(this.target)
    c.updateMatrixWorld(true)
    let fov = g(6)
    if (this.aspect > 1.9)
      fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * Math.pow(1.9 / this.aspect, 0.55)) * 180) / Math.PI // very wide windows: keep the ceiling in the picture
    else if (this.aspect < 1.62 && m < 1)
      fov =
        (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * lerp(Math.pow(1.62 / this.aspect, 0.7), 1, m)) * 180) / Math.PI
    c.fov = fov
    c.aspect = pane || this.aspect
    c.updateProjectionMatrix()
    const e = c.projectionMatrix.elements
    e[8] = g(7) * 2 * (1 - m)
    e[9] = (g(8) - (pane ? 0 : this.lift(path, t) * (1 - (this.near || 0)))) * 2
    if (m > 0) e[8] = 0
    if (h > 0) o.place(e, h, m)
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    uniforms.uEye.value.copy(c.position)
  }
}

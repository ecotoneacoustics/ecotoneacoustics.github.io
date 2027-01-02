/* Loads the hall from its separate .glb files and joins the objects into four draws.
   Every object keeps its name and stays movable: hall.part('Wave_B_Fin_07'). */

import * as THREE from 'three'
import { assets } from '@/engine/core/assets'
import { device } from '@/engine/core/device'
import {
  surfaces,
  surfaceTable,
  clearMaterial,
  partMaterial,
  uniforms,
  seatMaterial,
} from '@/engine/materials/surfaces'
import { clamp, smoother, lerp, smooth } from '@/lib/math'
import type { Dict } from '@/engine/types'

const HALL_FILES = {
  structure: 30,
  stage: 134,
  seating: 66,
  staircases: 56,
  'acoustic-wall': 16,
  'wood-paneling': 22,
  ceiling: 202,
  audio: 62,
} // KB, for the loading number
const HALL_ATLAS = ['floor', 'stage', 'wall', 'ceiling', 'audio']
const growth = (group, name, x, y, z) => {
  if (name.startsWith('Lid_')) return clamp((z + 18.3) / 6.2) // pieces that are cut open in a story: the ceiling of the home theatre along the room, the slats of the office from below
  if (name.startsWith('Baffle')) return clamp((60.6 - x) / 6.9) // the felt baffles of the office, across the room
  if (name.startsWith('Wall_Slat')) return clamp((y + 0.3) / 2.95)
  if (group === 'Shell') return clamp((18.6 + z) / 27.6)
  if (group.startsWith('05') || group.startsWith('04') || name === 'Ceiling_Void') return clamp((13.6 + z) / 22.6)
  if (group.startsWith('03')) return clamp(1 - y / 7.45)
  if (group.startsWith('01') && name.startsWith('Floor')) return clamp(Math.hypot(x - 14, z + 12) / 17)
  if (
    group.startsWith('01') ||
    group.startsWith('06') ||
    group.startsWith('07') ||
    group.startsWith('08') ||
    name.startsWith('Left_Dado')
  )
    return clamp(y / 11.3)
  return 0
}
export class Hall {
  files!: Record<string, number>
  atlases!: string[]
  own!: Record<string, any>
  group!: THREE.Group<THREE.Object3DEventMap>
  parts!: any[]
  byName!: Map<any, any>
  batches!: Record<string, any>
  bins!: Dict
  cuts!: any[]
  dirty!: boolean
  leaf!: THREE.Quaternion
  leafAxis!: THREE.Vector3
  leafAt!: THREE.Vector3
  twins!: { id: any[]; from: any; to: any; up: any }
  state: any
  table: any
  set: any
  sets!: { state: any; table: any }[]
  surf!: THREE.DataTexture

  constructor(files: Record<string, number> = HALL_FILES, atlases: string[] = HALL_ATLAS, own: Dict = {}) {
    this.files = files
    this.atlases = atlases
    this.own = own
    this.group = new THREE.Group()
    this.parts = []
    this.byName = new Map()
    this.batches = {}
    this.bins = {}
    this.cuts = []
    this.dirty = true
  }
  part(n) {
    return this.byName.get(n)
  }
  match(re) {
    return this.parts.filter((p) => re.test(p.name))
  }
  add(name, group, atlas, geo, surface, matrix) {
    const part = this.piece(name, group),
      bin = this.bins[atlas] || (this.bins[atlas] = [])
    bin.push({ part, geo, surface: surfaces[surface].id, matrix })
  }
  /** an object of the model once more at another place. turn: around its own middle, at: where the middle of its foot stands */
  again(from: string, name: string, turn: number, at: [number, number, number]) {
    const box = new THREE.Box3(),
      parts: { atlas: string; q: any }[] = []
    for (const atlas in this.bins)
      for (const q of this.bins[atlas])
        if (q.part.name === from) {
          q.geo.computeBoundingBox()
          box.union(q.geo.boundingBox.clone().applyMatrix4(q.matrix))
          parts.push({ atlas, q })
        }
    const c = box.getCenter(new THREE.Vector3()),
      m = new THREE.Matrix4()
        .makeTranslation(...at)
        .multiply(new THREE.Matrix4().makeRotationY(turn))
        .multiply(new THREE.Matrix4().makeTranslation(-c.x, -box.min.y, -c.z))
    for (const { atlas, q } of parts)
      this.bins[atlas].push({ ...q, part: this.piece(name, q.part.group), matrix: m.clone().multiply(q.matrix) })
  }
  /** a plain block that is not in the model: what lies inside a component and only shows when the component is taken apart. a, b: two corners in metres */
  slab(name, group, atlas, surface, a, b) {
    const P: any[] = [],
      N: any[] = [],
      T: any[] = [],
      I: any[] = []
    for (let axis = 0; axis < 3; axis++)
      for (const side of [0, 1]) {
        const u = (axis + 1) % 3,
          v = (axis + 2) % 3,
          k = P.length / 3
        for (const [s, t] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          const p = [0, 0, 0],
            n = [0, 0, 0]
          p[axis] = side ? b[axis] : a[axis]
          p[u] = s ? b[u] : a[u]
          p[v] = t ? b[v] : a[v]
          n[axis] = side ? 1 : -1
          P.push(...p)
          N.push(...n)
          T.push(p[v], p[u])
        }
        I.push(...(side ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).map((i) => i + k))
      }
    const g = new THREE.BufferGeometry(),
      put = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s))
    put('position', P, 3)
    put('normal', N, 3)
    put('uv', T, 2)
    g.setIndex(I)
    this.add(name, group, atlas, g, surface, new THREE.Matrix4())
  }
  /** a flat piece cut out of a floor, with the light and the pattern of the floor at this place, so nobody sees it until it is lifted. from: the object, was: the surface of the floor there, surface: what the piece is made of, a, b: its corners, floor: about how high the floor lies */
  sheet(name, from, was, surface, a, b, floor = 0) {
    const v = new THREE.Vector3(),
      id = surfaces[was].id,
      x = (a[0] + b[0]) / 2,
      z = (a[2] + b[2]) / 2
    let hit: { uv: (X: any, Z: any) => any[]; uv1: (X: any, Z: any) => any[]; y: number } | null = null,
      atlas = ''
    for (const k in this.bins)
      for (const q of this.bins[k])
        if (q.part.name === from && q.surface === id && !hit) {
          const { position, uv, uv1 } = q.geo.attributes,
            I = q.geo.index,
            at = (i) => v.fromBufferAttribute(position, i).applyMatrix4(q.matrix).toArray()
          for (let i = 0; i < I.count && !hit; i += 3) {
            const t = [0, 1, 2].map((j) => I.getX(i + j)),
              [p, o, r] = t.map(at)
            if (Math.abs(p[1] - o[1]) + Math.abs(p[1] - r[1]) > 0.01 || Math.abs(p[1] - floor) > 0.12) continue
            const d = (o[0] - p[0]) * (r[2] - p[2]) - (r[0] - p[0]) * (o[2] - p[2])
            if (Math.abs(d) < 1e-6) continue
            const s = (X, Z) => {
                const m = ((X - p[0]) * (r[2] - p[2]) - (r[0] - p[0]) * (Z - p[2])) / d,
                  n = ((o[0] - p[0]) * (Z - p[2]) - (X - p[0]) * (o[2] - p[2])) / d
                return [m, n]
              },
              [m, n] = s(x, z)
            if (m < -0.001 || n < -0.001 || m + n > 1.001) continue
            const map = (q) => (X, Z) => {
              const [m, n] = s(X, Z)
              return ['getX', 'getY'].map(
                (f) => q[f](t[0]) + (q[f](t[1]) - q[f](t[0])) * m + (q[f](t[2]) - q[f](t[0])) * n,
              )
            }
            hit = { uv: map(uv), uv1: map(uv1), y: p[1] }
            atlas = k
          }
        }
    if (!hit) {
      console.warn('no floor for', name)
      return
    }
    const y = hit.y
    this.slab(name, 'Sheets', atlas, surface, [a[0], y + a[1], a[2]], [b[0], y + b[1], b[2]])
    this.part(name).grow = [2, b[2], a[2]] // cut back from its near edge
    const g = this.bins[atlas][this.bins[atlas].length - 1].geo,
      P = g.attributes.position,
      n = P.count,
      T = g.attributes.uv,
      L = new Float32Array(n * 2)
    for (let i = 0; i < n; i++) {
      const X = P.getX(i),
        Z = P.getZ(i),
        side = g.attributes.normal.getY(i) === 0 ? P.getY(i) - y : 0,
        t = surface === was ? hit.uv(X, Z) : [X, Z]
      T.setXY(i, t[0] + side, t[1] + side)
      L.set(hit.uv1(X, Z), i * 2)
    }
    g.setAttribute('uv1', new THREE.BufferAttribute(L, 2))
  }
  /** a round block, lying flat: middle, half width, lower and upper side */
  disc(name, group, atlas, surface, x, z, r, y0, y1, n = 72) {
    const P: any[] = [],
      N: any[] = [],
      T: any[] = [],
      I: any[] = [],
      put = (p, q) => {
        P.push(...p)
        N.push(...q)
        T.push(p[0] + (q[1] ? 0 : p[2]), q[1] ? p[2] : p[1] * 1.7)
      }
    for (const [y, s] of [
      [y0, -1],
      [y1, 1],
    ]) {
      const k = P.length / 3
      put([x, y, z], [0, s, 0])
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * 2 * Math.PI
        put([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [0, s, 0])
      }
      for (let i = 1; i <= n; i++) I.push(k, s > 0 ? k + i + 1 : k + i, s > 0 ? k + i : k + i + 1)
    }
    const k = P.length / 3
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 2 * Math.PI,
        c = Math.cos(a),
        s = Math.sin(a)
      put([x + c * r, y0, z + s * r], [c, 0, s])
      put([x + c * r, y1, z + s * r], [c, 0, s])
      if (i < n) {
        const q = k + i * 2
        I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2)
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2))
    g.setIndex(I)
    this.add(name, group, atlas, g, surface, new THREE.Matrix4())
  }
  /** a floor opens: the upper layer is cut back and lifts off, the one below it a little less, so all three can be seen. on: 0 to 1 */
  leaves(on) {
    const q = this.leaf || (this.leaf = new THREE.Quaternion()),
      X = this.leafAxis || (this.leafAxis = new THREE.Vector3(1, 0, 0)),
      at = this.leafAt || (this.leafAt = new THREE.Vector3())
    for (let i = 0; i < 3; i++) {
      const p = this.part('Leaf_' + (i + 1))
      if (!p) return
      const t = smoother(clamp(on * 1.35 - 0.17 * i))
      this.put(
        p,
        0,
        [0.15, 0.05, 0.0015][i] * (i < 2 ? t : 1) + (i < 2 ? 0.003 - 0.001 * i : 0),
        0,
        on > 0.0005 ? lerp(1, [0.54, 0.78, 1][i], smooth(t * 1.3)) : 0,
      )
      this.turn(p, q.setFromAxisAngle(X, [0.3, 0.11, 0][i] * t), at.set(0, p.box.min.y, p.grow[1]))
    }
  }
  /** gives pieces of a large object a name of their own, so they can move. from: the object, a, b: the box they lie in, surface: what they are made of; axis, first, pitch, n: for a row of equal pieces; as: { surface: surface }, another material for them */
  cut(c) {
    this.cuts.push(c)
    const p = this.byName.get(c.from)
    c.id = Object.values(surfaces)
      .filter((m, i) => c.surface.test(Object.keys(surfaces)[i]))
      .map((m) => m.id)
    c.index = Array.from({ length: c.n || 1 }, (_, i) => this.piece(c.n ? `${c.name}_${i}` : c.name, p.group).index)
  }
  /** flat pieces that were only made to be seen from below get an upper side: the same faces again, turned over. surface: what they are made of; from, to: heights where the lower side is; up: height of the upper one */
  twin(surface, from, to, up) {
    this.twins = {
      id: Object.keys(surfaces)
        .filter((n) => surface.test(n))
        .map((n) => surfaces[n].id),
      from,
      to,
      up,
    }
  }
  piece(name, group) {
    let part = this.byName.get(name)
    if (!part) {
      part = { name, group, index: this.parts.length, box: new THREE.Box3() }
      this.parts.push(part)
      this.byName.set(name, part)
    }
    return part
  }
  async load() {
    const list = await Promise.all(
      Object.keys(this.files).map((f) => assets.model(`assets/models/${f}.glb`, this.files[f] * 1024)),
    )
    for (const g of list) {
      g.scene.updateMatrixWorld(true)
      g.scene.traverse((m: any) => {
        if (!m.isMesh) return
        const node = m.userData.atlas ? m : m.parent
        this.add(node.name, node.userData.group, node.userData.atlas, m.geometry, m.material.name, m.matrixWorld)
      })
      await assets.breathe()
    }
  }
  async build(light) {
    const v = new THREE.Vector3(),
      n = new THREE.Vector3(),
      nm = new THREE.Matrix4()
    this.state = new Float32Array(this.parts.length * 16)
    for (const atlas of this.atlases) {
      const bin = this.bins[atlas]
      let nv = 0,
        ni = 0
      if (this.twins && atlas === 'room') this.double(bin)
      for (const b of bin) {
        nv += b.geo.attributes.position.count
        ni += b.geo.index.count
      }
      const P = new Float32Array(nv * 3),
        N = new Int8Array(nv * 4),
        T = new Float32Array(nv * 2),
        L = new Float32Array(nv * 2),
        A = new Float32Array(nv * 3),
        I = new Uint32Array(ni)
      let k = 0,
        j = 0
      for (const b of bin) {
        const { position, normal, uv, uv1 } = b.geo.attributes,
          ix = b.geo.index,
          c = position.count,
          cuts = this.cuts.filter((q) => q.from === b.part.name && q.id.includes(b.surface)),
          steps = /^Stair_.*_Step/.test(b.part.name) && b.surface === surfaces.Carpet.id
        const made = Object.keys(surfaces)[b.surface]
        nm.extractRotation(b.matrix)
        for (let i = 0; i < c; i++) {
          v.fromBufferAttribute(position, i).applyMatrix4(b.matrix)
          n.fromBufferAttribute(normal, i).transformDirection(nm)
          const q = k + i
          P[q * 3] = v.x
          P[q * 3 + 1] = v.y
          P[q * 3 + 2] = v.z
          N[q * 4] = n.x * 127
          N[q * 4 + 1] = n.y * 127
          N[q * 4 + 2] = n.z * 127
          T[q * 2] = uv ? uv.getX(i) : 0
          T[q * 2 + 1] = uv ? uv.getY(i) : 0
          L[q * 2] = uv1 ? uv1.getX(i) : -1
          L[q * 2 + 1] = uv1 ? uv1.getY(i) : -1
          if (steps) {
            T[q * 2] = (v.z - v.y) * 0.62
            T[q * 2 + 1] = v.x * 0.62
          } // short pile runs up the stairs
          let part = b.part,
            own = b.surface
          for (const o of cuts)
            if (v.x > o.a[0] && v.x < o.b[0] && v.y > o.a[1] && v.y < o.b[1] && v.z > o.a[2] && v.z < o.b[2]) {
              part =
                this.parts[
                  o.index[o.n ? clamp(Math.round((v.getComponent(o.axis) - o.first) / o.pitch), 0, o.n - 1) : 0]
                ]
              if (o.as && o.as[made]) own = surfaces[o.as[made]].id
              break
            }
          A[q * 3] = part.index
          A[q * 3 + 1] = own
          A[q * 3 + 2] = part.grow
            ? clamp((v.getComponent(part.grow[0]) - part.grow[1]) / (part.grow[2] - part.grow[1]))
            : growth(part.group, part.name, v.x, v.y, v.z)
          part.box.expandByPoint(v)
        }
        for (let i = 0; i < ix.count; i++) I[j++] = ix.getX(i) + k
        k += c
        b.geo.dispose()
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(P, 3))
      g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true))
      g.setAttribute('uv', new THREE.BufferAttribute(T, 2))
      g.setAttribute('uv1', new THREE.BufferAttribute(L, 2))
      g.setAttribute('aId', new THREE.BufferAttribute(A, 3))
      g.setIndex(new THREE.BufferAttribute(I, 1))
      this.batches[atlas] = { geometry: g }
      await assets.breathe()
    }
    this.bins = {}
    this.table = new THREE.DataTexture(this.state, 4, this.parts.length, THREE.RGBAFormat, THREE.FloatType)
    this.set = 0
    this.sets = [{ state: this.state, table: this.table }]
    const surf = (this.surf = surfaceTable())
    for (const atlas of this.atlases) {
      const b = this.batches[atlas]
      b.material = (atlas === 'clear' ? clearMaterial : partMaterial)(
        Object.assign(
          {
            uParts: { value: this.table },
            uSurf: { value: surf },
            uLight: { value: light[atlas].all },
            uWhich: { value: light[atlas].which },
            uLightBare: { value: light[atlas].bare || light[atlas].all },
            uBare: { value: light[atlas].bare ? 1 : 0 },
            uExit: uniforms.uExit,
          },
          this.own,
        ),
      )
      const m = (b.mesh = new THREE.Mesh(b.geometry, b.material))
      m.frustumCulled = false
      if (atlas === 'clear') m.renderOrder = 4
      m.name = 'Parts_' + atlas
      m.matrixAutoUpdate = false
      this.group.add(m)
    }
    for (const p of this.parts) {
      p.center = p.box.getCenter(new THREE.Vector3())
      p.size = p.box.getSize(new THREE.Vector3())
      this.put(p, 0, 0, 0, 1)
      this.turn(p, null)
      this.state[p.index * 16 + 13] = 1
    }
    this.flush()
  }
  double(bin) {
    const { id, from, to, up } = this.twins,
      v = new THREE.Vector3(),
      more: any[] = []
    for (const b of bin)
      if (id.includes(b.surface)) {
        const g = b.geo,
          { position, normal, uv, uv1 } = g.attributes,
          I = g.index,
          map = new Map(),
          P: any[] = [],
          N: any[] = [],
          T: any[] = [],
          L: any[] = [],
          J: any[] = []
        for (let i = 0; i < I.count; i += 3) {
          const t = [0, 1, 2].map((k) => I.getX(i + k))
          if (
            !t.every((k) => {
              v.fromBufferAttribute(position, k).applyMatrix4(b.matrix)
              return v.y > from && v.y < to
            }) ||
            t.some((k) => normal.getY(k) > -0.5)
          )
            continue
          for (const k of [t[0], t[2], t[1]]) {
            if (!map.has(k)) {
              map.set(k, P.length / 3)
              v.fromBufferAttribute(position, k).applyMatrix4(b.matrix)
              P.push(v.x, up, v.z)
              N.push(0, 1, 0)
              T.push(uv ? uv.getX(k) : 0, uv ? uv.getY(k) : 0)
              L.push(uv1 ? uv1.getX(k) : -1, uv1 ? uv1.getY(k) : -1)
            }
            J.push(map.get(k))
          }
        }
        if (!J.length) continue
        const o = new THREE.BufferGeometry(),
          put = (n, a, s) => o.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s))
        put('position', P, 3)
        put('normal', N, 3)
        put('uv', T, 2)
        put('uv1', L, 2)
        o.setIndex(J)
        more.push({ part: b.part, geo: o, surface: b.surface, matrix: new THREE.Matrix4() })
      }
    bin.push(...more)
  }
  /** two pictures of the hall can stand side by side, untreated and treated. Each has its own table of places */
  use(k) {
    if (k === this.set) return
    this.flush()
    if (!this.sets[k]) {
      const state = this.sets[0].state.slice(),
        table = new THREE.DataTexture(state, 4, this.parts.length, THREE.RGBAFormat, THREE.FloatType)
      table.needsUpdate = true
      this.sets[k] = { state, table }
    }
    this.set = k
    this.state = this.sets[k].state
    this.table = this.sets[k].table
    for (const a in this.batches) this.batches[a].material.uniforms.uParts.value = this.table
  }
  /** place one part: how far it stands from its home, and how much of it is there (0 to 1) */
  put(p, x, y, z, reveal) {
    const s = this.state,
      k = p.index * 16
    s[k] = x
    s[k + 1] = y
    s[k + 2] = z
    s[k + 3] = reveal
    this.dirty = true
  }
  turn(p, q, about = p.center) {
    const s = this.state,
      k = p.index * 16
    s[k + 4] = q ? q.x : 0
    s[k + 5] = q ? q.y : 0
    s[k + 6] = q ? q.z : 0
    s[k + 7] = q ? q.w : 1
    s[k + 8] = about.x
    s[k + 9] = about.y
    s[k + 10] = about.z
    this.dirty = true
  }
  lift(p, v) {
    const k = p.index * 16 + 12
    if (this.state[k] !== v) {
      this.state[k] = v
      this.dirty = true
    }
  }
  seated(p, v) {
    const k = p.index * 16 + 13
    if (this.state[k] !== v) {
      this.state[k] = v
      this.dirty = true
    }
  }
  bareFloor(p, v) {
    const k = p.index * 16 + 14
    if (this.state[k] !== v) {
      this.state[k] = v
      this.dirty = true
    }
  }
  flush() {
    if (this.dirty) {
      this.table.needsUpdate = true
      this.dirty = false
    }
  }
  solidOnly(on) {
    for (const k in this.batches) this.batches[k].mesh.visible = on
  }
}

// ---------------------------------------------------------------- seats
export class Seats {
  gltf: any
  probe!: Float32Array<ArrayBuffer>
  group!: THREE.Group<THREE.Object3DEventMap>
  n: any
  uCube!: { value: THREE.Texture | null }
  sets!: any[]
  uSeats!: { value: number }
  meshes!: any[]
  now: any

  async load() {
    this.gltf = await assets.model('assets/models/seat.glb', 31 * 1024)
    this.probe = new Float32Array(await assets.packed('assets/light/seats.bin', 82 * 1024))
  }
  build(list, shade) {
    this.group = new THREE.Group()
    this.n = list.length
    const rows = 13
    this.uCube = { value: null }
    this.sets = []
    this.use(0)
    // finer seats close to the places where the camera stops, simple ones elsewhere
    const near = (x, z) => {
      const a = Math.hypot(x - 0, z - 0)
      return a < (device.phone ? 0 : 8.5)
    }
    const sets: Dict<any[]> = { SeatHigh: [], SeatLow: [] }
    list.forEach((s, i) => {
      sets[near(s[2], s[4]) ? 'SeatHigh' : 'SeatLow'].push([s, i])
    })
    this.uSeats = { value: 0 }
    this.meshes = []
    this.gltf.scene.updateMatrixWorld(true)
    this.gltf.scene.traverse((m) => {
      if (!m.isMesh) return
      const name = /High/.test(m.name) || /High/.test(m.parent.name) ? 'SeatHigh' : 'SeatLow',
        set = sets[name]
      if (!set.length) return
      const g = new THREE.InstancedBufferGeometry(),
        src = m.geometry,
        count = src.attributes.position.count,
        P = new Float32Array(count * 3),
        N = new Float32Array(count * 3),
        v = new THREE.Vector3()
      for (let i = 0; i < count; i++) {
        v.fromBufferAttribute(src.attributes.position, i)
          .applyMatrix4(m.matrixWorld)
          .toArray(P, i * 3)
        v.fromBufferAttribute(src.attributes.normal, i).toArray(N, i * 3)
      }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3))
      g.setAttribute('normal', new THREE.BufferAttribute(N, 3))
      g.setAttribute('uv', src.attributes.uv)
      g.setAttribute('uv1', src.attributes.uv1)
      g.setIndex(src.index)
      const at = new Float32Array(set.length * 4),
        id = new Float32Array(set.length * 4)
      set.forEach(([s, i], k) => {
        const [row, seat, x, y, z, a] = s
        at.set([x, y, z, a], k * 4)
        const order = (rows - row) / rows,
          side = Math.abs(seat - 21) / 20
        id.set([(order * 0.84 + side * 0.16) * 0.999, i, row, seat], k * 4)
      })
      g.setAttribute('iAt', new THREE.InstancedBufferAttribute(at, 4))
      g.setAttribute('iId', new THREE.InstancedBufferAttribute(id, 4))
      g.instanceCount = set.length
      const mat = seatMaterial({
        uCube: this.uCube,
        uShade: { value: shade[name] },
        uFrame: { value: /Frame/.test(m.material.name) ? 1 : 0 },
        uSeats: this.uSeats,
      })
      const mesh = new THREE.Mesh(g, mat)
      mesh.frustumCulled = false
      mesh.matrixAutoUpdate = false
      this.group.add(mesh)
      this.meshes.push(mesh)
    })
    this.gltf = null
  }
  use(k) {
    if (!this.sets[k]) {
      const mix = new Float32Array(this.n * 6 * 4)
      this.sets[k] = {
        mix,
        cube: new THREE.DataTexture(mix, this.n, 6, THREE.RGBAFormat, THREE.FloatType),
        level: [-1, -1, -1, -1],
      }
    }
    this.now = this.sets[k]
    this.uCube.value = this.now.cube
  }
  /** new light for all seats, only when a lamp level has changed */
  relight(lamps) {
    const l = [lamps.x, lamps.y, lamps.z, lamps.w]
    let same = true
    for (let i = 0; i < 4; i++) if (Math.abs(l[i] - this.now.level[i]) > 0.002) same = false
    if (same) return
    this.now.level = l
    const m = this.now.mix,
      p = this.probe,
      c = this.n * 6
    for (let i = 0; i < c; i++)
      for (let k = 0; k < 3; k++)
        m[i * 4 + k] =
          p[i * 3 + k] * l[0] +
          p[(c + i) * 3 + k] * l[1] +
          p[(2 * c + i) * 3 + k] * l[2] +
          p[(3 * c + i) * 3 + k] * l[3]
    this.now.cube.needsUpdate = true
  }
  set(p) {
    this.uSeats.value = p
    this.group.visible = p > 0
  }
}

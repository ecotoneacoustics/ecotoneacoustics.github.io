/* The blueprint of the hall in the opening: a drawing layer of its own, separate from the hall that is built later.
   Lines come from assets/blueprint.json, which is traced from the Blender hall, and from the real seat places in scene.json.
     Lines   all lines in one draw call, each with its part of the hall, its layer and its place in the drawing order
     Trails  light that travels along those same lines, all trails in one draw call
     Blueprint  brings both together, places the camera of the opening and hands over to the film
   Use: const b = new Blueprint(json, seats); scene.add(b.group); b.set(settings); b.frame(dt, state, rig) */

import * as THREE from 'three'
import { BLUEPRINT } from '@/engine/scene/blueprint-settings'
import { clamp, lerp, smooth, smoother } from '@/lib/math'
import type { Dict } from '@/engine/types'

const PARTS = ['ceiling', 'tiers', 'seats', 'stage', 'walls', 'stairs', 'grid'],
  STEPS = ['planGrid', 'planWalls', 'planCeiling', 'planSeats', 'planFine']
// the opening has its own place to stand: inside the hall, above the last rows. It rises to the first place of the film while the visitor starts to scroll
const WIDE = { eye: [1.7, 5.72, 6.7], to: [15, 3.3, -10.2], fov: 59, sx: -0.115, sy: -0.012, anchor: [0.36, 0.02] }
const TALL = { eye: [3.6, 5.72, 7.6], to: [14.7, 3.6, -10.2], fov: 102, sx: 0, sy: -0.225, anchor: [0, 0.45] }
const LEAVE = 0.74 // film time at which the film camera has taken over completely, just before the foundation is built
const color = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
const HEAD = `precision highp float; precision highp int; precision highp sampler2D;
uniform mat4 viewMatrix, projectionMatrix; uniform vec2 uSize; uniform vec4 uMask, uPointer; uniform float uRatio;
`
// quieter behind the headline, a little brighter near the pointer
const FRAG = `precision highp float; uniform vec2 uSize; uniform vec4 uMask, uPointer; uniform float uRatio; out vec4 o;
float place() { vec2 q = gl_FragCoord.xy / uSize; float m = mix(smoothstep(uMask.x, uMask.y, q.x), smoothstep(uMask.x, uMask.y, q.y), uMask.w); return mix(uMask.z, 1., m); }
float near() { vec2 d = (gl_FragCoord.xy - uPointer.xy) / uRatio; return uPointer.z * exp(-dot(d, d) / 42000.); }
float grain() { return (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.; }
`
/** one seat seen from behind: the outline of its back */
function seat(x, y, z, a) {
  const c = Math.cos(a),
    s = Math.sin(a)
  return [
    [-0.21, 0.33, 0.09],
    [-0.24, 0.37, 0.1],
    [-0.262, 0.9, 0.228],
    [-0.215, 0.965, 0.243],
    [0.215, 0.965, 0.243],
    [0.262, 0.9, 0.228],
    [0.24, 0.37, 0.1],
    [0.21, 0.33, 0.09],
    [-0.21, 0.33, 0.09],
  ].map(([l, u, b]) => [x + l * c - b * s, y + u, z + b * c + l * s])
}
function unpack(json, seats) {
  const list = json.map(([part, layer, way, ...n]) => {
    const p: any[] = []
    let x = 0,
      y = 0,
      z = 0
    for (let i = 0; i < n.length; i += 3) p.push([(x += n[i]) / 200, (y += n[i + 1]) / 200, (z += n[i + 2]) / 200])
    return { part: PARTS.indexOf(part), layer, way, p }
  })
  for (const [, , x, y, z, a] of seats) list.push({ part: 2, layer: 1, way: 0, p: seat(x, y, z, a) })
  for (const l of list) {
    l.at = [0]
    for (let i = 1; i < l.p.length; i++) l.at.push(l.at[i - 1] + Math.hypot(...l.p[i].map((v, k) => v - l.p[i - 1][k])))
    l.length = l.at[l.at.length - 1] || 1e-3
    if (l.p[0][2] > l.p[l.p.length - 1][2] + 0.5 && l.part !== 6) {
      l.p.reverse()
      l.at = l.at.map((v) => l.length - v).reverse()
    } // drawn from the stage towards the visitor
  }
  return list
}

class Lines {
  u: any
  mesh!: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.RawShaderMaterial, THREE.Object3DEventMap>

  constructor(list, shared) {
    const A: any[] = [],
      B: any[] = [],
      T: any[] = [],
      G: any[] = []
    for (const l of list) {
      const mid = l.p[l.p.length >> 1],
        order = l.part === 6 ? clamp((9 - mid[2]) / 27) : clamp((mid[2] + 18) / 27)
      const step = l.part === 6 ? 0 : l.part === 2 ? 3 : l.layer === 1 ? 4 : l.part === 4 ? 1 : l.part === 0 ? 2 : 3
      const band = l.part === 1 || l.part === 2 ? clamp((mid[2] + 6) / 14) + 0.02 : -9 // place in the bowl, for the light that passes over the seats
      for (let i = 1; i < l.p.length; i++) {
        A.push(...l.p[i - 1])
        B.push(...l.p[i])
        T.push(l.at[i - 1] / l.length, l.at[i] / l.length, order, band)
        G.push(l.part, l.layer, step)
      }
    }
    const g = new THREE.InstancedBufferGeometry(),
      add = (n, a, k) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(a), k))
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3))
    g.setIndex([0, 1, 2, 0, 2, 3])
    add('a', A, 3)
    add('b', B, 3)
    add('t', T, 4)
    add('g', G, 3)
    g.instanceCount = G.length / 3
    this.u = {
      ...shared,
      uPart: { value: new Float32Array(7) },
      uLayer: { value: new Float32Array(3) },
      uStep: { value: new Float32Array(5) },
      uWidth: { value: 1 },
      uGlow: { value: 0.3 },
      uMain: { value: new THREE.Vector3() },
      uFine: { value: new THREE.Vector3() },
      uSweep: { value: new THREE.Vector2(-1, 0) },
    }
    const m = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: this.u,
      vertexShader:
        HEAD +
        `in vec3 position, a, b, g; in vec4 t; uniform float uPart[7], uLayer[3], uStep[5], uWidth, uGlow; uniform vec2 uSweep; out float vT, vD, vS, vA, vW, vH, vZ, vL, vB;
void main() {
  int k = int(g.x + .5), l = int(g.y + .5); vA = uPart[k] * uLayer[l]; vD = clamp(uStep[int(g.z + .5)] * 1.9 - t.z * .9, 0., 1.); vL = g.y;
  vec4 p = projectionMatrix * viewMatrix * vec4(a, 1.), q = projectionMatrix * viewMatrix * vec4(b, 1.); float n = .65, ta = t.x, tb = t.y;
  if (vA < .002 || vD <= 0. || p.w < n && q.w < n) { gl_Position = vec4(2., 2., 2., 1.); return; }
  if (p.w < n) { float s = (n - p.w) / (q.w - p.w); p = mix(p, q, s); ta = mix(ta, tb, s); } if (q.w < n) { float s = (n - q.w) / (p.w - q.w); q = mix(q, p, s); tb = mix(tb, ta, s); }
  vec2 d = (q.xy / q.w - p.xy / p.w) * uSize; float len = length(d); d = len > 0. ? d / len : vec2(1., 0.);
  vW = uWidth * uRatio * (g.y < .5 ? 1. : g.y < 1.5 ? .72 : .66); vH = g.y < .5 ? uGlow : 0.; float r = max(vW, 1.) * .5 + 1. + (vH > 0. ? 7. * uRatio : 0.);
  vec4 c = mix(p, q, position.x); c.xy += vec2(-d.y, d.x) * position.y * r * 2. / uSize * c.w; c.z = 0.;
  vS = position.y * r * c.w; vT = mix(ta, tb, position.x); vZ = c.w; float w = (t.w + .10 * (a.x - 13.) / 12. - uSweep.x) / .085; vB = uSweep.y * .6 * exp(-w * w); gl_Position = c;
}`,
      fragmentShader:
        FRAG +
        `in float vT, vD, vS, vA, vW, vH, vZ, vL, vB; uniform vec3 uMain, uFine;
void main() {
  if (vT > vD) discard; float w = max(vW, 1.) * .5, d = abs(vS / vZ), line = (1. - smoothstep(w - .5, w + .5, d)) * min(vW, 1.), halo = vH * exp(-d * d / (9. * uRatio * uRatio)) * .16;
  float deep = mix(1., .34, smoothstep(9., 34., vZ)) * smoothstep(.7, 3.4, vZ), tip = exp(-(vD - vT) * 18.) * step(vD, .999) * (1. - vD);
  vec3 c = vL < .5 ? uMain : uFine; float n = near(); c = mix(c, vec3(1., .84, .62), min(.7, n * .45 + vB * .5 + tip * .6));
  o = vec4(c * (line + halo) * vA * deep * place() * (1. + 1.1 * n + 2.4 * vB + 1.6 * tip) + grain() * step(.02, line), 1.);
}`,
    })
    this.mesh = new THREE.Mesh(g, m)
    this.mesh.name = 'Blueprint_Lines'
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 4
  }
}

const MOST = 16,
  CUTS = 56,
  SAMPLES = 160
class Trails {
  paths: any
  u: any
  mesh!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >
  slots!: Dict[]
  seed!: number
  sweep!: { at: number; wait: number }

  constructor(list, shared) {
    // every line that light may follow becomes one row of a small table: points at even distances
    const from = list
      .filter((l) => l.way)
      .map((l) => {
        let n = l.p.length
        while (n > 2 && l.p[n - 1][2] > 6) n--
        return { ...l, p: l.p.slice(0, n), length: l.at[n - 1] }
      })
      .filter((l) => l.length > 2.5) // not the part behind the visitor
    this.paths = from.map((l, row) => ({ row, length: l.length, part: l.part, edge: l.layer === 0 }))
    const table = new Float32Array(from.length * SAMPLES * 4)
    from.forEach((l, r) => {
      let i = 0
      for (let k = 0; k < SAMPLES; k++) {
        const s = (k / (SAMPLES - 1)) * l.length
        while (i < l.at.length - 2 && s > l.at[i + 1]) i++
        const f = clamp((s - l.at[i]) / Math.max(1e-6, l.at[i + 1] - l.at[i])),
          o = (r * SAMPLES + k) * 4
        for (let c = 0; c < 3; c++) table[o + c] = lerp(l.p[i][c], l.p[i + 1][c], f)
      }
    })
    const tex = new THREE.DataTexture(table, SAMPLES, from.length, THREE.RGBAFormat, THREE.FloatType)
    tex.needsUpdate = true
    const P: any[] = [],
      I: any[] = []
    for (let s = 0; s < MOST; s++)
      for (let j = 0; j <= CUTS; j++) {
        const k = P.length / 3
        P.push(s, j / CUTS, -1, s, j / CUTS, 1)
        if (j < CUTS) I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3))
    g.setIndex(I)
    this.u = {
      ...shared,
      uPaths: { value: tex },
      uTrail: { value: Array.from({ length: MOST }, () => new THREE.Vector4()) },
      uTone: { value: new Float32Array(MOST) },
      uWidth: { value: 1 },
      uGlow: { value: 1 },
      uShine: { value: 1 },
    }
    const m = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: this.u,
      vertexShader:
        HEAD +
        `in vec3 position; uniform sampler2D uPaths; uniform vec4 uTrail[${MOST}]; uniform float uTone[${MOST}], uWidth, uGlow; out float vS, vV, vG, vC, vZ;
vec4 on(float row, float u) { float x = clamp(u, 0., 1.) * ${SAMPLES - 1}., i = min(floor(x), ${SAMPLES - 2}.); vec3 p = mix(texelFetch(uPaths, ivec2(int(i), int(row)), 0).xyz, texelFetch(uPaths, ivec2(int(i) + 1, int(row)), 0).xyz, x - i); return projectionMatrix * viewMatrix * vec4(p, 1.); }
void main() {
  int k = int(position.x + .5); vec4 q = uTrail[k]; vS = position.y; vG = q.w; vC = uTone[k]; float u = q.y - q.z * position.y, e = max(abs(q.z) * .02, .004);
  vec4 c = on(q.x, u), a = on(q.x, u - e), b = on(q.x, u + e); if (q.w < .003 || min(c.w, min(a.w, b.w)) < .5) { gl_Position = vec4(2., 2., 2., 1.); vG = 0.; return; }
  vec2 d = (b.xy / b.w - a.xy / a.w) * uSize; float l = length(d); d = l > 0. ? d / l : vec2(1., 0.); float r = (uWidth + 1. + 13. * min(uGlow, 1.6)) * uRatio;
  c.xy += vec2(-d.y, d.x) * position.z * r * 2. / uSize * c.w; c.z = 0.; vV = position.z * r / uRatio * c.w; vZ = c.w; if (u < -.0001 || u > 1.0001) vG *= max(0., 1. - max(-u, u - 1.) * 60.); gl_Position = c;
}`,
      fragmentShader:
        FRAG +
        `in float vS, vV, vG, vC, vZ; uniform float uWidth, uGlow, uShine;
void main() {
  float d = abs(vV / vZ), w = uWidth * .75, core = 1. - smoothstep(w - .3, w + .9, d), soft = exp(-d * d / 9.) * .40 + exp(-d * .36) * .25;
  float rise = smoothstep(0., .07, vS), tail = pow(1. - vS, 2.1), head = exp(-vS * 5.);
  vec3 c = mix(vec3(.62, .36, .19), vec3(.93, .63, .33), smoothstep(1., .25, vS)); c = mix(c, vec3(1., .93, .82), clamp(head * uShine * .95, 0., 1.)); c = mix(c, vec3(.52, .62, .74), vC * smoothstep(.12, .7, vS));
  float deep = mix(1., .5, smoothstep(9., 34., vZ)) * smoothstep(.8, 3.5, vZ);
  o = vec4(c * rise * tail * (core * (.46 + .72 * head * uShine) + soft * uGlow * (.25 + (.35 + .4 * uShine) * exp(-vS * 3.5))) * vG * deep * place() * (1. + .8 * near()) + grain() * step(.01, vG * tail), 1.);
}`,
    })
    this.mesh = new THREE.Mesh(g, m)
    this.mesh.name = 'Blueprint_Light_Trails'
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 5
    this.slots = Array.from({ length: MOST }, (_, i) => ({ i, wait: i * 0.55, on: 0, path: null }))
    this.seed = 7
    this.sweep = { at: -1, wait: 3 }
  }
  random() {
    this.seed = (this.seed * 16807) % 2147483647
    return this.seed / 2147483647
  }
  /** a new way for a trail: about half on the ceiling, then stage, grid, and now and then the rows and rails */
  choose(slot) {
    const r = this.random(),
      kind =
        slot.i === 0
          ? 0
          : slot.i === 1
            ? 3
            : slot.i === 2
              ? 6
              : r < 0.46
                ? 0
                : r < 0.6
                  ? 3
                  : r < 0.8
                    ? 6
                    : r < 0.9
                      ? 1
                      : r < 0.95
                        ? 5
                        : 4
    const free = this.paths.filter((p) => p.part === kind && !this.slots.some((s) => s !== slot && s.path === p)),
      edges = free.filter((p) => p.edge),
      from = kind === 0 && edges.length && this.random() < 0.5 ? edges : free
    if (!from.length) {
      slot.path = null
      slot.wait = 0.5
      return
    }
    slot.path = from[Math.floor(this.random() * from.length)]
    slot.back = this.random() < 0.5
    slot.at = 0
    slot.pace = { 0: 2.6, 3: 2.1, 6: 1.9, 1: 2.2, 5: 1.6, 4: 1.7 }[kind] * (0.75 + 0.6 * this.random())
    slot.gain = { 0: 1.15, 3: 1.1, 6: 0.85, 1: 0.8, 5: 0.8, 4: 0.8 }[kind] * (0.75 + 0.35 * this.random())
    this.u.uTone.value[slot.i] = kind === 6 ? 0.75 : this.random() < 0.22 ? 0.4 : 0
  }
  /** dt seconds; how many trails, their length in metres and speed; light 0 to 1 is the general strength */
  tick(dt, { count, length, speed, brightness, light, parts }) {
    for (const s of this.slots) {
      const v = this.u.uTrail.value[s.i],
        want = s.i < count ? 1 : 0
      s.on += (want - s.on) * (1 - Math.exp(-dt * 3))
      if (s.on < 0.01 && !want) {
        v.w = 0
        s.path = null
        s.wait = this.random() * 0.4
        continue
      }
      if (!s.path) {
        s.wait -= dt * speed
        v.w = 0
        if (s.wait > 0 || !want) continue
        this.choose(s)
        if (!s.path) continue
      }
      const p = s.path,
        len = Math.min(length / p.length, 0.8),
        end = 1 + len
      s.at += (dt * speed * s.pace) / p.length
      if (s.at >= end) {
        s.path = null
        s.wait = 0.3 + this.random() * 2.4
        v.w = 0
        continue
      }
      const u = s.back ? 1 - s.at : s.at
      v.set(p.row, u, s.back ? -len : len, s.gain * s.on * brightness * light * parts[p.part] * smooth(s.at / 0.06))
    }
    const w = this.sweep
    if (w.at < 0) {
      w.wait -= dt * speed
      if (w.wait < 0) w.at = 0
    } else {
      w.at += (dt * speed) / 6.5
      if (w.at > 1) {
        w.at = -1
        w.wait = 7 + this.random() * 6
      }
    }
  }
}

export class Blueprint {
  shared!: {
    uSize: { value: THREE.Vector2 }
    uMask: { value: THREE.Vector4 }
    uPointer: { value: THREE.Vector4 }
    uRatio: { value: number }
  }
  lines!: Lines
  trails!: Trails
  group!: THREE.Group<THREE.Object3DEventMap>
  s: any
  clock!: number
  touch!: number
  over!: number
  v!: Float64Array<ArrayBuffer>
  parts!: Float32Array<ArrayBuffer>
  last!: number
  fresh!: boolean
  d!: number[]

  constructor(json, seats) {
    const list = unpack(json, seats),
      shared = {
        uSize: { value: new THREE.Vector2(1, 1) },
        uMask: { value: new THREE.Vector4(0.2, 0.56, 0.12, 0) },
        uPointer: { value: new THREE.Vector4() },
        uRatio: { value: 1 },
      }
    this.shared = shared
    this.lines = new Lines(list, shared)
    this.trails = new Trails(list, shared)
    this.group = new THREE.Group()
    this.group.name = 'Blueprint'
    this.group.add(this.lines.mesh, this.trails.mesh)
    this.s = { ...BLUEPRINT }
    this.clock = 0
    this.touch = 0
    this.over = 0
    this.v = new Float64Array(9)
    this.parts = new Float32Array(7)
    this.last = -1
  }
  size(w, h, ratio) {
    this.shared.uSize.value.set(w * ratio, h * ratio)
    this.shared.uRatio.value = ratio
  }
  /** change any of the settings in blueprint-settings.js */
  set(settings) {
    Object.assign(this.s, settings)
    this.fresh = true
  }
  /** is there something to draw at this film time that changes by itself? */
  alive(t) {
    return this.s.visible && t < LEAVE && (this.s.trails || this.s.drift)
  }
  /** how much of the film's own drawing is shown: it takes over from the blueprint */
  static hand(t) {
    return smooth((t - 0.16) / 0.52)
  }
  /** the camera between the opening and the film. v: eye, target, angle and shift of the film camera, changed in place */
  camera(v, t, mix) {
    const h = 1 - smoother(t / LEAVE),
      s = this.s,
      k = s.depth / 100,
      d = this.d || (this.d = [0, 0, 0]),
      g = (a, b, i?) => (i === undefined ? lerp(a, b, mix) : lerp(a[i], b[i], mix))
    if (h <= 0) return 0
    const eye = [0, 1, 2].map((i) => g(WIDE.eye, TALL.eye, i)),
      to = [0, 1, 2].map((i) => g(WIDE.to, TALL.to, i))
    let fov = g(WIDE.fov, TALL.fov)
    if (s.drift) {
      const c = this.clock
      eye[0] += Math.sin(c * 0.19) * 0.26
      eye[1] += Math.sin(c * 0.143 + 1) * 0.11
    }
    for (let i = 0; i < 3; i++) {
      d[i] = to[i] - eye[i]
      eye[i] = to[i] - d[i] / k
    } // closer with a wider angle, or further away with a longer lens: the stage keeps its size
    fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 180) / Math.PI
    const o = [...eye, ...to, fov, g(WIDE.sx, TALL.sx), g(WIDE.sy, TALL.sy)]
    for (let i = 0; i < 9; i++) v[i] = lerp(v[i], o[i], h)
    return h
  }
  /** size and place chosen in the settings, as a shift of the finished picture: the proportions stay as they are */
  place(e, h, mix) {
    const s = this.s,
      z = lerp(1, s.scale / 100, h),
      ax = lerp(WIDE.anchor[0], TALL.anchor[0], mix),
      ay = lerp(WIDE.anchor[1], TALL.anchor[1], mix)
    e[0] *= z
    e[5] *= z
    e[8] = e[8] * z - ax * (1 - z) - (s.x / 50) * h
    e[9] = e[9] * z - ay * (1 - z) - (s.y / 50) * h
  }
  frame(dt, S, rig) {
    const t = S.t,
      s = this.s,
      L = this.lines.u,
      T = this.trails.u,
      show = s.visible && t < LEAVE
    this.group.visible = show
    if (!show) return
    this.clock += dt
    const out = 1 - smooth((t - 0.14) / 0.54),
      all = (s.opacity / 100) * 1.32 * out,
      p = this.parts,
      pc = (v) => v / 100,
      m = rig.mix,
      q = this.shared
    p[0] = pc(s.ceiling)
    p[1] = p[2] = pc(s.seating)
    p[3] = pc(s.stage)
    p[4] = pc(s.walls)
    p[5] = pc(s.stairs)
    p[6] = pc(s.grid)
    const U = L.uPart.value
    U[0] = p[0]
    U[1] = p[1] * 0.85
    U[2] = p[2]
    U[3] = p[3] * 1.35
    U[4] = p[4] * 0.9
    U[5] = p[5] * 0.8
    U[6] = p[6]
    const thin = lerp(1, 0.78, m) // a phone shows the same lines on less room
    L.uLayer.value[0] = all * thin * pc(s.mainOpacity) * 0.5
    L.uLayer.value[1] = all * thin * pc(s.secondaryOpacity) * 0.27
    L.uLayer.value[2] = all * thin * pc(s.secondaryOpacity) * 0.3
    STEPS.forEach((n, i) => {
      L.uStep.value[i] = S[n]
    })
    L.uWidth.value = T.uWidth.value = s.thickness
    L.uGlow.value = pc(s.glow)
    T.uGlow.value = pc(s.glow)
    T.uShine.value = pc(s.highlight)
    if (this.fresh) {
      L.uMain.value.set(...color(s.mainColor))
      L.uFine.value.set(...color(s.secondaryColor))
      this.fresh = false
    }
    // the headline stands on the left, on phones in the lower half
    q.uMask.value.set(lerp(0.2, 0.4, m), lerp(0.57, 0.64, m), lerp(0.13, 0.1, m), m > 0.5 ? 1 : 0)
    const at = rig.pointer
    this.over += ((s.pointer && at.on ? 1 : 0) - this.over) * (1 - Math.exp(-dt * 4))
    q.uPointer.value.set((at.x * 0.5 + 0.5) * q.uSize.value.x, (0.5 - at.y * 0.5) * q.uSize.value.y, this.over, 0)
    const light = S.planLight * out * (s.trails ? 1 : 0)
    this.trails.mesh.visible = light > 0.001
    if (light > 0.001)
      this.trails.tick(dt, {
        count: s.count,
        length: s.length,
        speed: pc(s.speed),
        brightness: pc(s.brightness),
        light: light * Math.min(1, s.opacity / 100 + 0.3),
        parts: p,
      })
    const w = this.trails.sweep
    L.uSweep.value.set(
      lerp(-0.25, 1.25, w.at),
      w.at < 0 ? 0 : light * pc(s.brightness) * Math.sin(Math.PI * clamp(w.at)) ** 0.5,
    )
  }
}

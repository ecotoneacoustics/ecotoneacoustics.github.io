/* The model: all the rooms of the site beside each other, small enough to look at from outside. Between two rooms the camera rises out of the one, stands before the model for a moment, and goes down into the next.
   Nothing is built twice. The pieces are the real rooms, with their own light, drawn from far away. Their walls are only drawn from the inside, so the near ones are open and one looks in like into a cut model.
   That is why nothing has to be exchanged on the way: the camera flies from the room to the model and from the model into the room.
   Each piece stands somewhere in the model (place()), turned and in its own scale. It is drawn on its own: instead of moving the room, the camera is moved the other way round, so light and shaders of the room do not notice.
   Numbers from the film (features/film/reels, features/film/zoom.ts):
     dive         0 the model from outside, 1 inside the room `into`
     table        the ground below the model, names = the names of the rooms
     lit0..3      light on hall, office, classroom, theatre   roof1..3, up0..3   the ceilings, and how far they hover above the rooms */

import * as THREE from 'three'
import { uniforms } from '@/engine/materials/surfaces'
import { lerp, smooth } from '@/lib/math'

const R2 = Math.SQRT1_2,
  U = uniforms
/* the pieces. box: the room, with its floor. group: which of the four previews it is. s: scale, yaw: quarter turns. wide and tall: where it stands (x, z of its middle) on wide and on upright screens, seen from the camera: to the right, and to the front */
const PIECES: Record<string, any>[] = [
  {
    id: 'hall',
    group: 0,
    box: [
      [-2.5, 0, -18.6],
      [28.5, 11.65, 9],
    ],
    s: 1,
    yaw: 0,
    wide: [5.8, -12.6],
    tall: [2.6, -16],
    tone: [0.34, 0.37, 0.38],
    wall: 0.42,
    back: 7.62,
    gap: [0.12, 0.12],
  },
  {
    id: 'theatre',
    group: 1,
    box: [
      [41.36, -0.3, -19.68],
      [47.96, 2.7, -11.48],
    ],
    s: 1.9,
    yaw: 0,
    wide: [5.4, 20.5],
    tall: [15.4, 4.2],
    tone: [0.34, 0.37, 0.38],
    wall: 0.2,
    gap: [0.42, 0.13],
  },
  {
    id: 'office',
    group: 2,
    box: [
      [53.38, -0.3, -28.08],
      [62.88, 3.35, -17.08],
    ],
    s: 2.1,
    yaw: 0,
    wide: [-27, 12],
    tall: [-9.5, 41],
    tone: [0.62, 0.66, 0.66],
    wall: 0.2,
    gap: [0.13, 0.02],
    solid: [
      [60.99, -0.3, -22.81],
      [62.9, 3.35, -17.1],
    ],
  },
  {
    id: 'classroom',
    group: 3,
    box: [
      [64.975, -0.3, -19.3],
      [75.375, 3.4, -8.7],
    ],
    s: 2.1,
    yaw: 1,
    wide: [38.4, 12],
    tall: [7.4, 68.5],
    tone: [0.62, 0.66, 0.66],
    wall: 0.2,
    gap: [0.13, 0.13],
  },
]
const YAW = [
  [1, 0],
  [0, 1],
] // cosine and sine of the quarter turns
for (const p of PIECES) {
  const [a, b] = p.box
  p.c = [(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2]
  p.half = [(b[0] - a[0]) / 2, (b[2] - a[2]) / 2]
  p.high = b[1] - a[1]
}
/** a place given as right and front of the camera becomes x and z */
const seen = ([a, b]) => [(a - b) * R2, (a + b) * R2]
/** a camera that looks at a point from the open corner of the model: turn (degrees from that corner), height above the ground (degrees), distance */
const orbit = (to, turn, high, far, more) => {
  const a = ((45 + turn) * Math.PI) / 180,
    e = (high * Math.PI) / 180
  return {
    to,
    eye: [to[0] - Math.cos(e) * Math.sin(a) * far, to[1] + Math.sin(e) * far, to[2] + Math.cos(e) * Math.cos(a) * far],
    ...more,
  }
}
const at = (a, b, y = 0) => {
  const [x, z] = seen([a, b])
  return [x, y, z]
}
/* the picture of the model, on wide and on upright screens: a long lens from far away and from the height of an isometric drawing, so the edges of all rooms run nearly parallel */
const WIDE = orbit(at(5.8, 2, 2), 0, 35.26, 214, { fov: 17, sx: 0, sy: -0.005 }),
  TALL = orbit(at(0, 20, 0), 0, 40, 284, { fov: 24, sx: 0, sy: 0.02 }),
  flat = (k) => [...k.eye, ...k.to, k.fov, k.sx, k.sy]
/** the ground: dark, with the light of the rooms on it and a soft shadow where a piece stands */
const TABLE = `precision highp float; uniform vec4 uRect[4], uTint[4]; uniform float uGrid; uniform vec3 uGround; uniform float uTable; in vec3 vP; out vec4 o;
float side (vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
void main () {
  vec3 c = uGround; float shade = 1.;
  for (int i = 0; i < 4; i++) { float d = max(side(vP.xz - uRect[i].xy, uRect[i].zw), 0.), k = uTint[i].a; c += uTint[i].rgb * k * (.55 * exp(-d * .16) + .45 * exp(-d * .045)); shade *= 1. - .78 * smoothstep(0., .05, k) * exp(-d * .85); }
  // the drawing it stands on
  vec2 q = vP.xz / 5., f = fwidth(q), g = abs(fract(q - .5) - .5) / max(f, 1e-4); float far = length(vP.xz - vec2(10., 6.)); c += uGrid * vec3(.26, .32, .34) * (1. - min(min(g.x, g.y), 1.)) * exp(-far * far / 5200.) * clamp(1.6 - 4. * max(f.x, f.y), 0., 1.) * shade;
  c = mix(uGround, c * shade, uTable); o = vec4(c + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255., 1.);
}`
/** the cut edges of a piece: floor plate and the upper edge of the two far walls */
const EDGE = `precision highp float; uniform vec3 uTone; uniform float uFade, uFloor, uLow, uShow; in vec3 vP, vN; out vec4 o;
void main () { if (vP.y > uLow) discard; vec3 n = normalize(vN); float l = n.y > .5 ? (vP.y < uFloor + .01 ? .10 : 1.) : n.z > .5 || n.x > .5 ? .50 : .34; if (vP.y < uFloor) l *= .50 + .5 * smoothstep(-.56, 0., vP.y - uFloor); o = vec4(mix(vec3(.0431, .0510, .0627), uTone * l * (.25 + .75 * uFade), uShow) + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255., 1.); }`
const block = (P, N, a, b) => {
  for (let x = 0; x < 3; x++)
    for (const s of [0, 1]) {
      const u = (x + 1) % 3,
        v = (x + 2) % 3,
        q = (i, j) => {
          const p = [0, 0, 0]
          p[x] = s ? b[x] : a[x]
          p[u] = i ? b[u] : a[u]
          p[v] = j ? b[v] : a[v]
          return p
        },
        n = [0, 0, 0]
      n[x] = s ? 1 : -1
      for (const [i, j] of s
        ? [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 0],
            [1, 1],
            [0, 1],
          ]
        : [
            [0, 0],
            [1, 1],
            [1, 0],
            [0, 0],
            [0, 1],
            [1, 1],
          ]) {
        P.push(...q(i, j))
        N.push(...n)
      }
    }
}

export class Model {
  stage: any
  v!: Float64Array<ArrayBuffer>
  w!: Float64Array<ArrayBuffer>
  eye!: THREE.Vector3
  scene!: THREE.Scene<THREE.Object3DEventMap>
  wide!: any[]
  tall!: any[]
  camera!: THREE.PerspectiveCamera
  table!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >
  pieces!: any[]
  near!: number
  far!: number
  sketch: any

  constructor(stage) {
    this.stage = stage
    this.v = new Float64Array(9)
    this.w = new Float64Array(9)
    this.eye = new THREE.Vector3()
    this.scene = new THREE.Scene()
    this.wide = flat(WIDE)
    this.tall = flat(TALL)
    this.camera = new THREE.PerspectiveCamera(30, 1, 1, 700)
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3),
    )
    const four = () => Array.from({ length: 4 }, () => new THREE.Vector4())
    this.table = new THREE.Mesh(
      g,
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        depthWrite: true,
        uniforms: {
          uRect: { value: four() },
          uTint: { value: four() },
          uGround: { value: new THREE.Vector3(11 / 255, 13 / 255, 16 / 255) },
          uTable: { value: 0 },
          uGrid: { value: 0.1 },
        },
        vertexShader:
          'in vec3 position; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP; void main () { vP = vec3(position.x * 420., -1., position.z * 420.); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }',
        fragmentShader: TABLE,
      }),
    )
    this.table.frustumCulled = false
    this.table.renderOrder = -9
    this.table.visible = false
    stage.scene.add(this.table)
    this.pieces = PIECES.map((p, i) => {
      const [a, b] = p.box,
        w = p.wall,
        P: any[] = [],
        N: any[] = [],
        f = a[1],
        t = 1 / p.s,
        cap = p.high < 5 ? 0.06 : 0,
        [ox, oz] = p.gap
      block(P, N, [a[0] - w * 0.2, f - t, a[2] - w], [b[0] + w, f - 0.012, b[2] + w * 0.2]) // floor plate
      // the far walls, as seen from the open corner. The classroom is turned, so there it is the wall on the other side
      const z = p.yaw ? [b[2], b[2] + w] : [a[2] - w, a[2]]
      z[0] += p.yaw ? oz : -oz
      z[1] += p.yaw ? oz : -oz
      block(P, N, [a[0], f, z[0]], [b[0] + w + ox, p.back || b[1] + cap, z[1]])
      block(P, N, [b[0] + ox, f, a[2]], [b[0] + w + ox, b[1] + cap, b[2]])
      if (p.solid) block(P, N, p.solid[0], p.solid[1])
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3))
      g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3))
      const m = new THREE.Mesh(
        g,
        new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          uniforms: {
            uTone: { value: new THREE.Vector3(...p.tone) },
            uFade: U.uFade,
            uLow: { value: 1e4 },
            uShow: { value: 1 },
            uFloor: { value: f },
          },
          vertexShader:
            'in vec3 position, normal; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP, vN; void main () { vP = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
          fragmentShader: EDGE,
        }),
      )
      m.frustumCulled = false
      m.visible = false
      stage.scene.add(m)
      return { ...p, i, edge: m, low: m.material.uniforms.uLow, seen: m.material.uniforms.uShow, at: [0, 0] }
    })
  }
  /** where every piece stands: x, z of its middle */
  place() {
    const m = this.stage.rig.mix
    for (const p of this.pieces) {
      const w = seen(p.wide),
        t = seen(p.tall)
      for (const i of [0, 1]) p.at[i] = lerp(w[i], t[i], m)
    }
  }
  /** from the metres of a room to those of the model, and back */
  out(p, v, o = 0) {
    const [c, n] = YAW[p.yaw],
      x = v[o] - p.c[0],
      y = v[o + 1] - p.c[1],
      z = v[o + 2] - p.c[2]
    v[o] = (x * c + z * n) * p.s + p.at[0]
    v[o + 1] = y * p.s
    v[o + 2] = (z * c - x * n) * p.s + p.at[1]
    return v
  }
  in(p, v, o = 0) {
    const [c, n] = YAW[p.yaw],
      x = (v[o] - p.at[0]) / p.s,
      y = v[o + 1] / p.s,
      z = (v[o + 2] - p.at[1]) / p.s
    v[o] = x * c - z * n + p.c[0]
    v[o + 1] = y + p.c[1]
    v[o + 2] = z * c + x * n + p.c[2]
    return v
  }
  /** the camera of the whole picture, in metres of the model */
  aim(s) {
    const rig = this.stage.rig,
      v = this.v,
      w = this.w,
      A = rig.aspect,
      m = rig.mix
    for (let i = 0; i < 9; i++) v[i] = lerp(this.wide[i], this.tall[i], m)
    // wide windows keep the height, narrower ones the width
    v[6] =
      (2 *
        Math.atan(
          Math.tan((v[6] * Math.PI) / 360) *
            lerp(A < 1.72 ? 1.72 / A : A > 2 ? 1.09 : 1, A < 0.52 ? 0.52 / A : Math.pow(A / 0.52, 0.16), m),
        ) *
        180) /
      Math.PI
    v[7] *= 1 - m
    v[8] += A > 2 ? 0.03 : m * 0.012
    // the pointer turns the model a little
    const p = rig.pointer,
      d = [v[0] - v[3], v[1] - v[4], v[2] - v[5]],
      a = p.x * 0.075,
      c = Math.cos(a),
      n = Math.sin(a),
      x = d[0] * c + d[2] * n,
      z = d[2] * c - d[0] * n,
      r = Math.hypot(x, z),
      e = Math.atan2(d[1], r) - p.y * 0.035,
      l = Math.hypot(r, d[1]),
      k = (Math.cos(e) * l) / r
    v[0] = v[3] + x * k
    v[1] = v[4] + Math.sin(e) * l
    v[2] = v[5] + z * k
    this.near = 10
    this.far = 700
    if (s.dive > 0) this.fly(s, v, w)
    return v
  }
  /** between the outside and the room. One movement, everything in it starts and ends together: the picture grows by the same factor with every step, height and direction of the camera change by the same angle with every step,
        and the point it looks at moves so that one spot of the picture stays where it is, as when one leans towards it. So nothing has to be made up for later, and the camera never whirls or tips over */
  fly(s, v, w) {
    const rig = this.stage.rig,
      p = this.pieces[s.into],
      c = rig.camera,
      L = Math.log,
      T = (f) => Math.tan((f * Math.PI) / 360)
    rig.apply(s.t, s.reel - 1)
    const e = c.projectionMatrix.elements
    w.set([
      c.position.x,
      c.position.y,
      c.position.z,
      rig.target.x,
      rig.target.y,
      rig.target.z,
      c.fov,
      e[8] / 2,
      e[9] / 2,
    ])
    this.out(p, w, 0)
    this.out(p, w, 3)
    const k = s.dive,
      q = 1 - k,
      way = (o) => {
        const x = o[3] - o[0],
          y = o[4] - o[1],
          z = o[5] - o[2],
          d = Math.hypot(x, y, z)
        return [d, Math.atan2(x, z), Math.asin(y / d)]
      }
    const [D, A, H] = way(v)
    const [near, a, h] = way(w)
    let d = near
    const long = Math.max(d, 7 * p.s) / d
    d *= long
    for (let i = 0; i < 3; i++) w[i + 3] = w[i] + (w[i + 3] - w[i]) * long // a point far enough away to turn around
    let turn = A - a
    turn -= Math.round(turn / (2 * Math.PI)) * 2 * Math.PI
    const f0 = T(w[6]),
      f1 = T(v[6]),
      lens = Math.exp(lerp(L(f0), L(f1), q)),
      r = d * Math.pow(D / d, q),
      grow = (D * f1) / (d * f0),
      g = ((r * lens) / (d * f0) - 1) / (grow - 1),
      yaw = a + turn * q,
      tip = lerp(h, H, q)
    for (let i = 3; i < 6; i++) v[i] = lerp(w[i], v[i], g)
    v[0] = v[3] - Math.sin(yaw) * Math.cos(tip) * r
    v[1] = v[4] - Math.sin(tip) * r
    v[2] = v[5] - Math.cos(yaw) * Math.cos(tip) * r
    v[6] = (2 * Math.atan(lens) * 180) / Math.PI
    for (const i of [7, 8]) v[i] = lerp(w[i], v[i], q)
    // while the camera passes the wall that is taken away, nothing closer than an arm's length is drawn, so the frame of a door does not cross the picture
    this.near = Math.max(
      Math.exp(lerp(L(0.06 * p.s), L(this.near), q)),
      s.into > 1 ? 0.8 * p.s * smooth((k - 0.84) / 0.05) * (1 - smooth((k - 0.965) / 0.025)) : 0,
    )
    this.far = lerp(90 * p.s, this.far, q)
  }
  /** puts the one camera where it stands for this piece */
  stand(p, c) {
    const v = this.w
    v.set(this.v)
    let near = this.near,
      far = this.far
    if (p) {
      this.in(p, v, 0)
      this.in(p, v, 3)
      near /= p.s
      far /= p.s
    }
    c.position.set(v[0], v[1], v[2])
    this.eye.set(v[3], v[4], v[5])
    c.up.set(0, 1, 0)
    c.lookAt(this.eye)
    c.updateMatrixWorld(true)
    c.fov = v[6]
    c.aspect = this.stage.rig.aspect
    c.near = near
    c.far = far
    c.updateProjectionMatrix()
    const e = c.projectionMatrix.elements
    e[8] = v[7] * 2
    e[9] = v[8] * 2
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    U.uEye.value.copy(c.position)
  }
  /** which of the drawn things belong to a piece */
  show(i, s) {
    const S = this.stage,
      R = S.rooms && S.rooms.list,
      hall = i === 0 && !!S.build
    this.table.visible = i === -1 && s.table > 0
    if (S.build) {
      S.hall.group.visible = S.seats.group.visible = S.glow.mesh.visible = hall
      if (hall) S.seats.group.visible = s.seats > 0
    }
    S.drawing.mesh.visible = i === 0 && this.sketch
    if (S.waves) S.waves.mesh.visible = false
    if (S.shell) S.shell.group.visible = false
    if (R) {
      S.rooms.group.visible = i > 0
      for (const k in R) R[k].group.visible = false
      if (i > 0) {
        R[this.pieces[i].id].group.visible = true
        if (i > 1 && s.dive > 0.5 && R.ways) R.ways.group.visible = s.into === i
      }
    }
    this.pieces.forEach((p) => {
      p.edge.visible = p.i === i
    })
  }
  /** back in a room: the model is out of the way */
  rest() {
    const S = this.stage
    this.table.visible = false
    for (const p of this.pieces) p.edge.visible = false
    if (S.hall) S.hall.group.visible = true
  }
  paint(s, dt) {
    const S = this.stage,
      r = S.renderer,
      c = this.camera,
      T = this.table.material.uniforms
    this.place()
    S.use(0)
    S.numbers(s)
    this.sketch = S.drawing.mesh.visible
    this.aim(s)
    r.setViewport(0, 0, S.w, S.h)
    r.setScissorTest(false)
    const dim = [s.lit0, s.lit3, s.lit1, s.lit2],
      alone = smooth(s.dive * 1.7 - 0.25)
    this.pieces.forEach((p, i) => {
      const [, n] = YAW[p.yaw],
        h = n ? [p.half[1], p.half[0]] : p.half
      T.uRect.value[i].set(p.at[0], p.at[1], h[0] * p.s + 0.1, h[1] * p.s + 0.1)
      T.uTint.value[i].set(
        ...(i === 0
          ? [0.115, 0.066, 0.034]
          : i === 1
            ? [0.1, 0.052, 0.024]
            : i === 2
              ? [0.072, 0.078, 0.074]
              : [0.112, 0.092, 0.062]),
        dim[i] * (i === s.into ? 1 : 1 - alone),
      )
    })
    T.uTable.value = s.table
    let first = true
    for (let i = -1; i < 4; i++) {
      const p = this.pieces[i],
        mine = i === s.into
      if (p && !(p.i ? S.rooms : S.build)) continue
      this.show(i, s)
      if (i < 0 && !this.table.visible) continue
      this.stand(p, c)
      if (p) {
        U.uFade.value = dim[i] * (mine ? 1 : 1 - alone)
        if (U.uFade.value < 0.004) continue
        const [a, b] = p.box,
          d = mine ? s.dive : 0,
          more = mine ? 9 * smooth((d - 0.5) / 0.45) : 0,
          o = 0.02 + (mine ? 9 * smooth((d - 0.92) / 0.06) : 0),
          shut = s.cutaway * (1 - smooth((d - 0.905) / 0.092))
        U.uPlot.value.set(
          a[0] - o,
          b[0] + p.gap[0] + more,
          a[2] - (p.yaw ? o : p.gap[1] + more),
          b[2] + (p.yaw ? p.gap[1] + more : o),
        )
        if (i > 0)
          U.uOpen.value.set(
            a[0] + 0.24,
            p.yaw ? a[2] + 0.24 : b[2] - 0.24,
            p.yaw ? -1 : 1,
            shut <= 0 ? 1e4 : lerp(b[1] + 1, a[1] + 0.015, shut),
          )
        else U.uOpen.value.set(-1e4, 0, 0, 0)
        U.uGarden.value = smooth((d - 0.745) / 0.235)
        p.seen.value = 1 - smooth((d - 0.34) / 0.4)
        p.low.value = d > 0.74 ? a[1] - 0.1 : b[1] + 1 // the cut edges come out of the dark
      }
      r.autoClear = first
      r.render(S.scene, c)
      first = false
      if (i === 1) this.tunnel(s, p, c)
    }
    r.autoClear = true
    U.uFade.value = U.uGarden.value = 1
    U.uOpen.value.set(-1e4, 0, 0, 0)
    U.uPlot.value.set(-1e4, 1e4, -1e4, 1e4)
    this.gates(s)
    this.show(-9, s)
  }
  /** The film ends in the passage, in front of the mini theatre, and the camera rises out of it. The passage is no piece of the model: its walls sink into the ground while the camera lifts off, and what is left of it goes dark, so the theatre behind it stands free */
  tunnel(s, p, c) {
    const S = this.stage,
      part = S.rooms && S.rooms.list.passage,
      left = smooth((s.dive - 0.5) / 0.36)
    if (!part || s.into !== 1 || !s.passage || left < 0.004) return
    const [a, b] = p.box,
      high = lerp(b[1] + 1.6, a[1] + 0.02, smooth((1 - s.dive) / 0.2))
    this.show(1, s)
    p.edge.visible = false
    S.rooms.list.theatre.group.visible = false
    part.group.visible = true
    U.uFade.value = left
    U.uPlot.value.set(-1e4, 1e4, -1e4, 1e4)
    U.uOpen.value.set(1e4, 0, 1, high)
    S.rooms.mirror(S.renderer, c, S.w, S.h, S.ratio)
    S.renderer.setViewport(0, 0, S.w, S.h)
    S.renderer.autoClear = false // the theatre is already there
    S.renderer.render(S.scene, c)
    part.group.visible = false
  }
  /** for the page: where the four previews are on the screen. For each: the corners of its pieces, x and y in pixels, one after the other */
  gates(s) {
    const S = this.stage,
      v = new THREE.Vector3(),
      c = this.camera
    if (s.names <= 0) return
    const out = (S.gates = [[], [], [], []] as number[][])
    this.stand(null, c)
    for (const p of this.pieces)
      for (const x of [0, 1])
        for (const z of [0, 1])
          for (const y of [0, 1]) {
            const q = [p.box[x][0], p.box[0][1] + (y ? p.high * (p.i ? 1 : 0.8) : -1 / p.s), p.box[z][2]]
            this.out(p, q)
            v.fromArray(q).project(c)
            out[p.group].push(Math.round(((v.x + 1) / 2) * S.w), Math.round(((1 - v.y) / 2) * S.h))
          }
  }
}
export { PIECES as MODEL_PIECES }

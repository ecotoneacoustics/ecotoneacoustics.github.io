/* The rooms beside the hall. Behind the double door of the hall lies the passage to the exit; an opening in it leads into the home theatre, a short corridor from there to the office,
   a gallery with a glass front from the office to the classroom. All of it is one building with real distances. In the model (scene/model.ts) the home theatre, the office and the classroom are drawn on their own.
   Each part has its own model and its own baked light from Blender (blender/web/rooms/roomweb.py). */

import * as THREE from 'three'
import { assets } from '@/engine/core/assets'
import { device } from '@/engine/core/device'
import { uniforms } from '@/engine/materials/surfaces'
import { Acoustics } from '@/engine/scene/acoustics'
import { Hall } from '@/engine/scene/hall'
import { Soak } from '@/engine/scene/soak'
import { Glow } from '@/engine/scene/strokes'
import { clamp, lerp, smooth, smoother, stagger, easeOut } from '@/lib/math'
import type { Args, Dict, Uniforms } from '@/engine/types'

const K = 1024,
  TREES = { picture: 'trees', view: [-39.08, 37.4, 40, 1], height: [-3.3, 13.4] }
// box: the room in metres (x, y, z). shine: where its reflections were taken. view: the picture outside the windows. second: the same room in another state, and its light then
/** the VR page takes one room on its own (engine/vr/viewer.ts) */
export const ROOM_PARTS: Dict = {
  passage: {
    kb: [361, 160],
    box: [
      [28.36, -0.02, -10.55],
      [45.96, 3.85, -6.61],
    ],
    shine: [37.16, 1.75, -8.58],
    run: [1, 0, -28.36],
    picture: 'exit',
    clear: false,
    polished: true,
    led: 'assets/passage.json',
  },
  theatre: {
    kb: [376, 160],
    box: [
      [41.36, -0.3, -19.68],
      [47.96, 2.7, -11.48],
    ],
    shine: [44.66, 1.45, -15.58],
    run: [0, 1, 19.68],
    second: 'theatre-open',
    picture: 'film',
  },
  ways: {
    kb: [123, 140],
    box: [
      [62.9, -0.3, -25.18],
      [67.6, 2.55, -19.4],
    ],
    shine: [65.58, 1.3, -23.68],
    ...TREES,
  },
  office: {
    kb: [342, 200],
    box: [
      [53.38, -0.3, -28.08],
      [62.88, 3.35, -17.08],
    ],
    shine: [58.13, 1.45, -22.58],
    second: 'office-divided',
    ...TREES,
  },
  classroom: {
    kb: [352, 200],
    box: [
      [64.975, -0.3, -19.3],
      [75.375, 3.4, -8.7],
    ],
    shine: [70.175, 1.45, -14.0],
    picture: 'trees',
    view: [53.975, -35.3, 42, 0],
    height: [-3.3, 13.8],
  },
}
const DISCS = [
  [72.98, -16.7, 0.98],
  [68.775, -13.7, 0.98],
  [70.38, -11.2, 1.08],
  [67.375, -16.9, 0.93],
  [73.175, -11.3, 0.88],
  [66.47, -14.1, 0.83],
  [70.175, -16.3, 1.18],
  [71.975, -13.9, 1.13],
  [67.575, -11.3, 1.03],
] // middle and size of the round panels
// pieces of the rooms that move in a story and need a name for that, and what lies hidden behind them (scene/hall.ts)
export const CUTS = {
  theatre: [
    {
      name: 'Lid_Slat',
      from: 'Room',
      surface: /^Walnut_Room$/,
      a: [42.5, 2.4, -18.1],
      b: [46.9, 2.57, -12.4],
      axis: 0,
      first: 42.64,
      pitch: 0.215,
      n: 20,
    },
    {
      name: 'Lid_Board',
      from: 'Room',
      surface: /^(Paint_Dark|LED_Warm)$/,
      a: [42.29, 2.55, -18.4],
      b: [47.1, 2.695, -12.1],
    },
  ],
  // the ceilings: felt baffles and their lamps in the office, round panels in the classroom. They come down when the visitor has arrived, and hover above the room in the model
  office: [
    {
      name: 'Baffle',
      from: 'Room',
      surface: /^Felt_(Grey|Pale|Sage)$/,
      a: [53.7, 2.6, -27.8],
      b: [60.55, 3.02, -17.4],
      axis: 2,
      first: -27.61,
      pitch: 0.3852,
      n: 27,
    },
    {
      name: 'Lamp',
      from: 'Room',
      surface: /^(LED_White|Paint_White)$/,
      a: [55.6, 2.5, -27.7],
      b: [58.5, 2.7, -17.4],
      axis: 0,
      first: 55.78,
      pitch: 2.6,
      n: 2,
    },
    {
      name: 'Wall_Slat',
      from: 'Room',
      surface: /^Oak_Warm$/,
      a: [60.8, -0.31, -22.9],
      b: [60.862, 2.66, -17.1],
      axis: 2,
      first: -17.19,
      pitch: -0.07,
      n: 82,
    },
  ],
  classroom: [
    ...DISCS.map(([x, z, r], i) => ({
      name: `Disc_${i}`,
      from: 'Room',
      surface: /^(Felt_(Cream|Mist|Ochre)|Wood_Wool|Black_Matt)$/,
      a: [x - r, 2.9, z - r],
      b: [x + r, 3.42, z + r],
    })),
    { name: 'Lamp', from: 'Room', surface: /^LED_White$/, a: [68, 3.3, -16.4], b: [72, 3.41, -11.2] },
    {
      name: 'Panel_Front',
      from: 'Room',
      surface: /^Felt_Mist$/,
      a: [75.32, 1.465, -15.145],
      b: [75.38, 2.265, -13.945],
    },
    {
      name: 'Wall_Slat',
      from: 'Room',
      surface: /^Oak_Light$/,
      a: [72.3, -0.31, -8.76],
      b: [75.04, 3.06, -8.69],
      axis: 0,
      first: 72.4525,
      pitch: 0.075,
      n: 35,
    },
  ],
}
const SLABS = {
  office: [['Wall_Felt', 'office', 'room', 'Wool_Dark', [60.85, -0.3, -20.235], [60.8595, 2.64, -19.465]]],
  theatre: [['Lid_Wool', 'theatre', 'room', 'Wool_Light', [42.46, 2.585, -18.2], [46.86, 2.675, -12.28]]],
  classroom: [
    ['Slat_Felt', 'classroom', 'room', 'Wool_Dark', [73.24, -0.3, -8.712], [74.22, 3.04, -8.706]],
    ['Panel_Core', 'classroom', 'room', 'Wool', [75.333, 1.49, -15.11], [75.366, 2.24, -13.98]],
    ['Panel_Wall', 'classroom', 'room', 'Wall_Raw', [75.367, 1.475, -15.135], [75.3735, 2.255, -13.955]],
  ],
}
// the floors that open: which object and surface, what the layers are made of, and the two corners of the piece (x, z)
const FLOORS = {
  theatre: ['Room', 'Carpet_Dark', [44.72, -17.62], [45.86, -16.62], 0.016, 0.014],
  classroom: ['Room', 'Oak_Floor', [69.18, -11.2], [70.42, -10.2], 0.016, 0.008],
}
// where sound is drawn, see scene/acoustics.ts: apart from the hall only in the home theatre, from the three loudspeakers around the screen. There are none at the sides or at the back
const T = (x, y, z) => [44.66 + x, z - 0.3, -11.48 - y]
const THEATRE = {
  step: 0.82,
  speed: 0.62,
  unit: 0.32,
  room: [41.4, 47.92, -0.05, 3, -19.6, -11.5],
  top: '2.47',
  mouths: [
    { at: T(-2.68, 7.62, 0.92), look: [0.24, 0.03, 1], wide: [62, 40], group: 1, gain: 1, far: 9 },
    { at: T(0, 7.6, 0.44), look: [0, 0.16, 1], wide: [58, 34], group: 2, gain: 0.9, far: 8.6 },
    { at: T(2.68, 7.62, 0.92), look: [-0.24, 0.03, 1], wide: [62, 40], group: 3, gain: 1, far: 9 },
  ],
  walls: {
    ceiling: { axis: 1, at: 2.5, back: [0.8, 0.42], spread: [0, 1] },
    right: { axis: 0, at: 47.89, back: [0.8, 0.24], spread: [0, 0.2] },
    left: { axis: 0, at: 41.43, back: [0.8, 0.24], spread: [0, 0.2] },
    back: { axis: 2, at: -11.5, back: [0.8, 0.2], spread: [0, 0] },
  },
  echoes: [
    [0, 'left'],
    [2, 'right'],
    [1, 'ceiling'],
    [0, 'ceiling'],
    [2, 'ceiling'],
    [1, 'back'],
  ],
  paths: [
    [0, T(-0.62, 4.3, 1.1)],
    [1, T(0.62, 4.3, 1.1)],
    [2, T(0.62, 4.3, 1.1)],
    [0, T(0.62, 2.0, 1.4)],
    [2, T(-0.62, 2.0, 1.4)],
    [0, 'left', T(-1.75, 2.0, 1.4)],
    [2, 'right', T(1.75, 2.0, 1.4)],
    [1, 'ceiling', T(-0.62, 2.0, 1.4)],
  ],
}
/** the dark metal inside the panels of the movable wall, seen in its joints */
export const cores = (n) => {
  const P: any[] = [],
    side = (i, z) => {
      const a = 53.447 + i * 1.232,
        b = a + 1.218
      for (const [x, y] of [
        [a, -0.28],
        [b, -0.28],
        [b, 2.91],
        [a, -0.28],
        [b, 2.91],
        [a, 2.91],
      ])
        P.push(x, y, z, i)
    }
  for (let i = 0; i < n; i++) {
    side(i, -22.829)
    side(i, -22.771)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 4))
  const mesh = new THREE.Mesh(
    g,
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.DoubleSide,
      uniforms: { uX: { value: new Float32Array(n) } },
      vertexShader: `precision highp float; uniform mat4 projectionMatrix, viewMatrix; uniform float uX[${n}]; in vec4 position; void main () { gl_Position = projectionMatrix * viewMatrix * vec4(position.x + uX[int(position.w + .5)], position.yz, 1.); }`,
      fragmentShader: 'precision mediump float; out vec4 color; void main () { color = vec4(.20, .185, .165, 1.); }',
    }),
  )
  mesh.frustumCulled = false
  return mesh
}
/** where panel i of n stands: v from 0, in its pocket, to 1, closed */
export const along = (v, i, n) => -((i + 1) * 1.232 + 0.16) * (1 - smoother(stagger(v, n - 1 - i, n, 4.5)))
export class Rooms {
  group!: THREE.Group<THREE.Object3DEventMap>
  list!: Record<string, any>
  q!: THREE.Quaternion
  e!: THREE.Euler
  none!: THREE.DataTexture
  uLook!: { value: any }
  pictures!: { film: any; trees: any; exit: null }
  wave!: Acoustics
  soak!: Soak
  baffles: any
  discs: any
  lamps!: any[]
  slats: any
  wallSlats: any
  boardSlats: any
  panels: any
  cores!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >
  target!: THREE.WebGLRenderTarget<THREE.Texture<unknown, THREE.TextureEventMap>>
  soft!: THREE.WebGLRenderTarget<THREE.Texture<unknown, THREE.TextureEventMap>>
  softer!: THREE.WebGLRenderTarget<THREE.Texture<unknown, THREE.TextureEventMap>>
  view!: THREE.Matrix4
  bell!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >
  color!: THREE.Color

  /** first the three rooms that stand in the model, and with `more` the passage and the gallery between them */
  async load(texture, table, more?) {
    const A = assets,
      U = uniforms,
      lite = device.phone ? '-small' : '',
      white = new THREE.DataTexture(new Uint8Array([255, 0, 0, 255]), 1, 1, THREE.RGBAFormat)
    white.needsUpdate = true
    if (!more) {
      this.group = new THREE.Group()
      this.group.name = 'Rooms'
      this.list = {}
      this.q = new THREE.Quaternion()
      this.e = new THREE.Euler()
      this.none = white
      const [look, film, trees] = await Promise.all([
        A.bitmap('assets/textures/look-rooms.png', 15 * K),
        A.bitmap('assets/textures/film.webp', 7 * K),
        A.bitmap('assets/textures/trees.webp', 14 * K),
      ])
      this.uLook = { value: table(look) }
      this.pictures = {
        film: texture(film, { mips: true }),
        trees: texture(trees, { mips: true }),
        exit: U.uExit.value,
      }
    }
    const { uLook, pictures } = this,
      names = more ? ['passage', 'ways'] : ['theatre', 'office', 'classroom'],
      ask = (name) => {
        const r = ROOM_PARTS[name],
          vec = (a) => new THREE.Vector3(...a)
        const own: Uniforms = {
          uLook: r.polished ? U.uLook : uLook,
          uExit: { value: pictures[r.picture] },
          uLamps: { value: new THREE.Vector4() },
          uGloss: { value: 1 },
          uRoom: { value: 1 },
          uSoft: { value: null },
          uFocus: { value: new THREE.Vector4(0, 0, 0, 999) },
          uOutside: { value: 1 },
          uSpotColor: { value: new THREE.Vector3() },
          uEnv: { value: null },
          uEnvAt: { value: vec(r.shine) },
          uBoxA: { value: vec(r.box[0]) },
          uBoxB: { value: vec(r.box[1]) },
          uView: { value: new THREE.Vector4(...(r.view || [0, 0, 1, 0])) },
          uViewY: { value: new THREE.Vector2(...(r.height || [0, 1])) },
          uAir: { value: name === 'theatre' ? 0.2 : 1 },
          uRun: { value: new THREE.Vector4(99, 99, 1, 0) },
          uRunAt: { value: vec(r.run || [1, 0, 0]) },
          uFlip: { value: 1 },
          uRaw: { value: 0 },
          uMirror: { value: new THREE.Vector3(0, 1, 1) },
          uMirrorMap: { value: white },
        }
        const hall = new Hall({ [name]: r.kb[0] }, r.clear === false ? ['room'] : ['room', 'clear'], own),
          files = [
            hall.load(),
            A.bitmap(`assets/light/${name}${lite}.webp`, r.kb[1] * K),
            A.bitmap(`assets/light/${name}-around.webp`, 24 * K),
            A.bitmap(`assets/light/${name}-soft.webp`, 6 * K),
            r.second ? A.bitmap(`assets/light/${r.second}${lite}.webp`, r.kb[1] * K) : null,
            r.led ? A.json(r.led, 13 * K) : null,
          ]
        const all = Promise.all(files)
        all.catch(() => {})
        return { own, hall, files: all }
      }
    let coming = ask(names[0])
    for (const name of names) {
      const { own, hall, files } = coming,
        [, light, env, soft, second, led] = await files,
        all = texture(light),
        after = names[names.indexOf(name) + 1]
      if (after) coming = ask(after) // the next room is on its way while this one is built
      for (const s of SLABS[name] || []) hall.slab(...(s as Parameters<Hall['slab']>))
      if (name === 'classroom')
        hall.disc(
          'Disc_Core',
          'classroom',
          'room',
          'Wool_Light',
          DISCS[7][0],
          DISCS[7][1],
          DISCS[7][2] - 0.09,
          3.0,
          3.045,
        )
      if (FLOORS[name]) {
        const [from, was, [x0, z0], [x1, z1], up, low] = FLOORS[name]
        hall.sheet('Leaf_1', from, was, was, [x0, -up, z0], [x1, 0, z1], -0.3)
        hall.sheet('Leaf_2', from, was, 'Underlay', [x0, -low, z0], [x1, 0, z1], -0.3)
        hall.sheet('Leaf_3', from, was, 'Screed', [x0, -0.004, z0], [x1, 0, z1], -0.3)
      }
      for (const c of CUTS[name] || []) hall.cut(c)
      if (name === 'classroom') hall.twin(/^(Felt_(Cream|Mist|Ochre)|Wood_Wool)$/, 2.94, 2.978, 3.0)
      own.uEnv.value = texture(env, { mips: true, repeat: true })
      own.uSoft.value = texture(soft, { repeat: true })
      await hall.build({
        room: second ? { all: texture(second), which: white, bare: all } : { all, which: white },
        clear: { all: white, which: white },
      })
      for (const p of hall.parts) {
        hall.put(p, 0, 0, 0, 1)
        hall.seated(p, second ? 0 : 1)
      }
      const group = new THREE.Group()
      group.visible = false
      group.add(hall.group)
      let glow: Glow | null = null
      if (name === 'theatre') {
        this.wave = new Acoustics(THEATRE)
        this.soak = new Soak('theatre')
        group.add(this.wave.mesh, this.soak.mesh)
      }
      if (led) {
        glow = new Glow(led.led, own, 0)
        glow.u.uGain.value = 1.15
        group.add(glow.mesh)
      }
      if (name === 'ways')
        Object.assign(hall.batches.room.mesh.material, {
          polygonOffset: true,
          polygonOffsetFactor: -0.12,
          polygonOffsetUnits: -24,
        }) // in a doorway its lining lies on that of the room
      this.group.add(group)
      this.list[name] = { group, hall, own, glow, key: '', mesh: hall.batches.room.mesh }
      await A.breathe()
    }
    if (more) return
    const mid = (p) => p.box.getCenter(new THREE.Vector3())
    this.baffles = this.list.office.hall.match(/^Baffle_/)
    this.discs = this.list.classroom.hall.match(/^Disc_\d/).sort((a, b) => mid(a).z - mid(b).z)
    this.lamps = [this.list.office.hall.match(/^Lamp/), this.list.classroom.hall.match(/^Lamp/)]
    this.slats = this.list.theatre.hall.match(/^Lid_Slat/)
    this.wallSlats = this.list.office.hall.match(/^Wall_Slat/)
    this.boardSlats = this.list.classroom.hall.match(/^Wall_Slat/)
    this.panels = this.list.office.hall.match(/^Panel_/).sort((a, b) => (a.name < b.name ? -1 : 1))
    // what one sees in the joints of the movable wall: the dark metal inside each panel
    this.cores = cores(this.panels.length)
    this.list.office.group.add(this.cores)
  }
  set(s) {
    const { passage, theatre, ways, office, classroom } = this.list
    this.group.visible = s.passage + s.theatre + s.ways + s.office + s.classroom > 0
    this.wave.set({ ...s, sound: s.place ? s.sound : 0 })
    if (!this.group.visible) return
    if (passage) {
      this.one(passage, s.passage, s.passLamps, '', null)
      passage.glow.mesh.visible = s.passLamps > 0.02
      passage.own.uLamps.value.y = s.passLamps
      this.run(passage, 1, s.run, s.low, s.dots, 18.6)
    }
    // the theatre: a fabric panel is taken apart, then its ceiling
    this.one(
      theatre,
      s.theatre,
      s.theatreLamps,
      `${s.layers.toFixed(4)} ${s.lid.toFixed(4)} ${s.roof1.toFixed(4)} ${s.up1.toFixed(3)} ${s.model ? s.dive.toFixed(3) : 1} ${s.reel === 4 ? s.peel.toFixed(4) : 0}`,
      (h) => {
        h.leaves(s.reel === 4 ? s.peel : 0)
        const a = smoother(s.layers),
          b = smoother(clamp(s.layers * 1.25 - 0.25)),
          lit = smooth(s.layers)
        h.put(h.part('Reveal_Fabric'), -0.66 * a, 0, 0.16 * a, 1)
        h.put(h.part('Reveal_Wool'), -0.33 * b, 0, 0.08 * b, 1)
        this.soak.at = [47.9 - 0.66 * a, 47.91 - 0.33 * b, 47.96]
        for (const q of h.parts) h.seated(q, lit)
        // the ceiling is cut open from the back of the room: first the slats one after the other, then the dark board, so the wool above it can be seen
        const n = this.slats.length,
          on = s.lid > 0.0005,
          // the board above the slats comes down with the first of them. In the model it is not there, or one would not see the slats
          above = clamp(s.roof1 * 1.6),
          whole = s.model ? smooth((s.dive - 0.8) / 0.15) * (above > 0.01 ? 1 : 0) : above > 0.01 ? 1 : 0,
          high = s.up1 + 1.2 * (1 - easeOut(above))
        this.slats.forEach((q, i) => {
          const t = smoother(stagger(clamp(s.lid * 1.3), i, n, 12)),
            r = stagger(s.roof1, i, n, 9)
          h.put(q, 0, -0.12 * t + s.up1 + 1.2 * (1 - easeOut(r)), 0, r > 0.01 ? lerp(1, 0.444, t) : 0)
        })
        h.put(
          h.part('Lid_Board'),
          0,
          high - 0.03 * smoother(s.lid),
          0,
          whole * lerp(1, 0.6, smoother(s.lid * 1.4 - 0.4)),
        )
        h.put(h.part('Lid_Wool'), 0, high, 0, on ? whole : 0)
      },
    )
    theatre.own.uLamps.value.w = s.screen * s.theatreLamps
    this.run(theatre, 2, s.row, s.row, 1, 9.4)
    this.soak.set(
      s.reel === 4 && s.layers > 0.01 ? s.soak * smooth(s.layers * 2 - 0.8) : 0,
      ...((this.soak.at || [47.9, 47.91, 47.96]) as Args),
    )
    if (ways) this.one(ways, s.ways, 1, '', null)
    // the office: its ceiling, and the movable wall, which comes out of its pocket panel after panel
    // the lamps follow the last piece of the ceiling: they come through the board above, and are the last to leave when the ceiling lifts off
    const lamps = (s, roof, up, high) => {
      const k = s.model ? clamp(roof / 0.3) : clamp((roof - 0.6) / 0.4)
      return [up + (s.model ? 1.6 : high) * (1 - smooth(k)), k > 0.002 ? 1 : 0]
    }
    this.one(
      office,
      s.office,
      s.officeLamps,
      `${s.divide.toFixed(4)} ${s.slits.toFixed(4)} ${s.roof2.toFixed(4)} ${s.up2.toFixed(3)} ${s.model} ${s.hang.toFixed(4)}`,
      (h) => {
        const m = this.baffles.length
        this.baffles.forEach((q, i) => {
          const r = stagger(s.roof2, i, m, 9),
            down =
              s.hang > 0
                ? 0.3 * smoother(clamp(s.hang * 1.5 - 0.12 * Math.abs(i - 12))) * Math.exp(-((i - 12) ** 2) / 7)
                : 0
          h.put(q, 0, s.up2 - down + (s.model ? 1.5 : 0.74) * (1 - easeOut(r)), 0, r > 0.01 ? 1 : 0)
        })
        const [ly, l] = lamps(s, s.roof2, s.up2, 0.62)
        for (const q of this.lamps[0]) h.put(q, 0, ly, 0, l)
        const n = this.panels.length,
          shut = smooth(s.divide),
          C = this.cores
        C.visible = s.divide > 0.0005
        this.panels.forEach((q, i) => {
          const t = smoother(stagger(s.divide, n - 1 - i, n, 4.5)),
            x = -((i + 1) * 1.232 + 0.16) * (1 - t)
          h.put(q, x, 0, 0, s.divide > 0.0005 ? 1 : 0)
          C.material.uniforms.uX.value[i] = x
        })
        for (const q of h.parts) h.seated(q, q.name.startsWith('Panel_') ? 1 : shut)
        // eleven slats of the oak wall are cut off, each at another height, and show the felt behind them
        h.put(h.part('Wall_Felt'), 0, 0, 0, s.slits > 0.0005 ? 1 : 0)
        for (let i = 33; i < 44; i++)
          h.put(
            this.wallSlats[i],
            0,
            0,
            0,
            lerp(
              1,
              0.34 + 0.22 * Math.abs(Math.sin(i * 1.9)) + 0.02 * (i - 33),
              smoother(stagger(s.slits, i - 33, 11, 6)),
            ),
          )
      },
    )
    this.one(
      classroom,
      s.classroom,
      s.classLamps,
      `${s.roof3.toFixed(4)} ${s.up3.toFixed(3)} ${s.model} ${s.disc.toFixed(4)} ${s.pull.toFixed(4)} ${s.slits.toFixed(4)} ${s.reel === 3 ? s.peel.toFixed(4) : 0}`,
      (h) => {
        // a round panel comes down with the soft core above it, a wall panel comes out of the wall, slats are cut off, the floor opens
        const d = smoother(s.disc),
          e = smoother(s.pull),
          f = smoother(clamp(s.pull * 1.3 - 0.3))
        h.put(h.part('Disc_Core'), 0, -0.2 * smoother(clamp(s.disc * 1.2 - 0.2)), 0, s.disc > 0.0005 ? 1 : 0)
        h.put(h.part('Panel_Front'), -0.52 * e, 0, 0, 1)
        h.put(h.part('Panel_Core'), -0.24 * f, 0, 0, s.pull > 0.0005 ? 1 : 0)
        h.put(h.part('Panel_Wall'), 0, 0, 0, s.pull > 0.0005 ? 1 : 0)
        h.put(h.part('Slat_Felt'), 0, 0, 0, s.reel === 3 && s.slits > 0.0005 ? 1 : 0)
        for (let i = 11; i < 24; i++)
          h.put(
            this.boardSlats[i],
            0,
            0,
            0,
            lerp(
              1,
              0.32 + 0.2 * Math.abs(Math.sin(i * 1.9)) + 0.02 * (i - 11),
              s.reel === 3 ? smoother(stagger(s.slits, i - 11, 13, 6)) : 0,
            ),
          )
        h.leaves(s.reel === 3 ? s.peel : 0)
        const m = this.discs.length
        this.discs.forEach((q, i) => {
          const r = stagger(s.roof3, i, m, 3.4)
          h.put(
            q,
            0,
            s.up3 - (q.name === 'Disc_7' ? 0.42 * d : 0) + (s.model ? 1.7 : 0.5) * (1 - easeOut(r)),
            0,
            r > 0.01 ? 1 : 0,
          )
        })
        const [ly, l] = lamps(s, s.roof3, s.up3, 0.2)
        for (const q of this.lamps[1]) h.put(q, 0, ly, 0, l)
      },
    )
  }
  /** the lamps of a room that come on one after the other. a, b: how far the light has come along the room and along its low lines (0 to 1), points: the points of light in the walls, long: metres */
  run(r, mode, a, b, points, long) {
    const on = a < 1 || b < 1 || points < 1
    r.own.uRun.value.set(a * (long + 5), b * (long + 5), points, on ? mode : 0)
  }
  one(r, on, lamps, key, put) {
    r.group.visible = on > 0
    r.own.uLamps.value.x = lamps
    r.own.uGloss.value = lamps
    if (put && key !== r.key) {
      r.key = key
      put(r.hall)
      r.hall.flush()
    }
  }
  /** the passage upside down in a small picture of its own, which the polished floor looks up. Things near the floor stay sharp in it, higher ones get soft.
        Two things keep it calm while the camera moves: the thin lamps are drawn with several samples per point, or they would come and go; and how soft a place is
        follows from the shape of the passage (how high does the ray from the floor meet a wall?), not from the picture itself. The softening goes from fine to wide, across and then along, so no single step can leave stripes */
  mirror(renderer, camera, w, h, dot) {
    const r = this.list && this.list.passage
    if (!r || !this.group.visible || !r.group.visible || !camera) return
    const W = Math.max(2, Math.min(2560, Math.round(w * dot * (w > h ? 1.75 : 1)))),
      H = Math.max(2, Math.min(800, Math.round(h * dot * 0.625))),
      half = Math.max(2, Math.min(1120, W >> 1)),
      o = r.own,
      eye = uniforms.uEye.value,
      m = r.mesh
    if (!this.target) this.polish(renderer, W, H, half)
    if (this.target.width !== W || this.target.height !== H) {
      this.target.setSize(W, H)
      this.soft.setSize(half, H)
      this.softer.setSize(half, H)
    }
    const view = camera.projectionMatrix,
      e = view.elements,
      before = this.view || (this.view = new THREE.Matrix4())
    before.copy(view)
    for (let i = 0; i < 16; i += 4) e[i + 1] = (e[i + 1] + 0.25 * e[i + 3]) / 1.25 // the mirror picture reaches a quarter further down than the screen, so a lamp overhead leaves it unseen
    const alpha = renderer.getClearAlpha(),
      u = this.bell.material.uniforms
    renderer.getClearColor(this.color)
    renderer.setClearColor(0x000000, 0)
    o.uMirrorMap.value = this.none
    o.uFlip.value = -1
    o.uRaw.value = 1
    o.uMirror.value.x = 0
    eye.y *= -1
    m.matrixWorld.makeScale(1, -1, 1)
    m.matrixWorldAutoUpdate = false
    renderer.setRenderTarget(this.target)
    renderer.clear()
    renderer.render(m, camera)
    view.copy(before)
    eye.y *= -1
    m.matrixWorld.identity()
    u.uEye.value.copy(eye)
    u.uBack.value.copy(camera.projectionMatrixInverse)
    u.uTurn.value.copy(camera.matrixWorld)
    u.uShape.value = w / h
    for (const [from, to, across, along] of <[THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, number, number][]>[
      [this.target, this.softer, 0.3, 0],
      [this.softer, this.soft, 0.95, 0],
      [this.soft, this.softer, 0, 0.12],
      [this.softer, this.soft, 0, 0.36],
      [this.soft, this.softer, 0, 0.93],
    ]) {
      u.uMap.value = from.texture
      u.uWay.value.set(across, along)
      renderer.setRenderTarget(to)
      renderer.render(this.bell, camera)
    }
    renderer.setRenderTarget(null)
    renderer.setClearColor(this.color, alpha)
    o.uMirrorMap.value = this.softer.texture
    o.uFlip.value = 1
    o.uRaw.value = 0
    o.uMirror.value.set(1, 1 / (w * dot), 1 / (h * dot))
  }
  polish(renderer, W, H, half) {
    const gl = renderer.getContext(),
      fine = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')),
      type = fine ? THREE.HalfFloatType : THREE.UnsignedByteType,
      make = (width, more) =>
        new THREE.WebGLRenderTarget(width, H, {
          type,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          generateMipmaps: false,
          ...more,
        })
    const can = [
      ...(gl.getInternalformatParameter(gl.RENDERBUFFER, fine ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES) || []),
    ].filter((n) => n <= 4)
    this.target = make(W, { samples: can.length ? Math.max(...can) : 0 })
    this.soft = make(half, { depthBuffer: false })
    this.softer = make(half, { depthBuffer: false })
    this.color = new THREE.Color()
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    this.bell = new THREE.Mesh(
      g,
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uMap: { value: null },
          uEye: { value: new THREE.Vector3() },
          uBack: { value: new THREE.Matrix4() },
          uTurn: { value: new THREE.Matrix4() },
          uWay: { value: new THREE.Vector2() },
          uShape: { value: 1 },
        },
        vertexShader:
          'in vec3 position; out vec2 vAt; void main () { vAt = position.xy; gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: `precision highp float; precision highp sampler2D; uniform sampler2D uMap; uniform vec3 uEye; uniform mat4 uBack, uTurn; uniform vec2 uWay; uniform float uShape; in vec2 vAt; out vec4 o;
void main () {
  vec4 v = uBack * vec4(vAt.x, vAt.y * 1.25 - .25, 1., 1.); vec3 d = normalize(mat3(uTurn) * (v.xyz / v.w)); if (d.y > -.002) { o = vec4(0.); return; }
  float far = -uEye.y / d.y; vec2 at = uEye.xz + d.xz * far - vec2(28.36, -8.58); if (abs(at.y) > 3. || at.x < -1.5 || at.x > 19.) { o = vec4(0.); return; }      // the place on the floor, in metres of the passage
  float run = min((1.92 - at.y * sign(d.z)) / max(abs(d.z), 1e-4), d.x > 0. ? (17.6 - at.x) / max(d.x, 1e-4) : (at.x + .5) / max(-d.x, 1e-4)), high = clamp(run * -d.y, 0., 3.2);     // from there on to the wall: how high does it meet it
  vec2 s = vec2(uWay.x * (.6 + 2.6 * high) / 900. / uShape, uWay.y * 1.51 * (.0026 + .014 * high) / (1. + .12 * far)), q = vAt * .5 + .5; vec3 c = vec3(0.); float sum = 0.;
  for (int i = -6; i <= 6; i++) { float x = float(i) * .4, w = exp(-.5 * x * x); c += w * texture(uMap, q + s * x).rgb; sum += w; } o = vec4(c / sum, 1.);
}`,
      }),
    )
    this.bell.frustumCulled = false
  }
}

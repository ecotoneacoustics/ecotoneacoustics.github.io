/* The 3D picture: renderer, loading, and drawing one frame from the numbers in FilmState. */

import * as THREE from 'three'
import { assets } from '@/engine/core/assets'
import { sharpness, device, pixelRatio } from '@/engine/core/device'
import { pixels, table, texture } from '@/engine/core/pictures'
import { filmStore, signature } from '@/engine/film/state'
import { filmTime, BEATS, beat, noteAt, viewOf } from '@/engine/film/stories'
import { uniforms } from '@/engine/materials/surfaces'
import { Acoustics } from '@/engine/scene/acoustics'
import { Blueprint } from '@/engine/scene/blueprint'
import { Rig } from '@/engine/scene/camera'
import { Construction } from '@/engine/scene/construction'
import { Hall, Seats } from '@/engine/scene/hall'
import { Model } from '@/engine/scene/model'
import { Rooms } from '@/engine/scene/rooms'
import { Shell } from '@/engine/scene/shell'
import { Soak, Seam } from '@/engine/scene/soak'
import { Still } from '@/engine/scene/still'
import { Drawing, Glow } from '@/engine/scene/strokes'
import { smooth, smoother, clamp } from '@/lib/math'

const U = uniforms,
  S = () => filmStore.state,
  WHOLE = [0, 0, 1, 1],
  QUIET = { sound: 0 },
  /** numbers of the film that change nothing in the picture of the hall itself */
  ELSEWHERE = /^(t|split|sound|reach|calm|echoes|paths|g[123]|gap|plan.*)$/
export class Stage {
  renderer!: THREE.WebGLRenderer
  texture!: (img: any, o?: object) => THREE.Texture<any, THREE.TextureEventMap>
  canvas: any
  scene!: THREE.Scene<THREE.Object3DEventMap>
  rig!: Rig
  ready!: boolean
  need!: boolean
  private points = new THREE.Vector2()
  last!: string
  clock!: number
  smooth!: boolean
  full!: number
  low!: boolean
  moving!: boolean
  w: any
  h: any
  ratio!: number
  drawing!: Drawing
  blueprint!: Blueprint
  data: any
  plan: any
  model!: Model
  hall!: Hall
  seats!: Seats
  glow!: Glow
  build!: Construction
  waves!: Acoustics
  still!: Still
  soak!: Soak
  seam!: Seam
  ms!: number
  rich!: boolean
  timing!: boolean
  busy!: boolean
  took: any
  rooms!: Rooms
  shell!: Shell
  ways!: boolean
  set: any
  rest!: number
  spots!: any[]
  gates: any
  onDraw: any
  noteAt!: THREE.Vector3
  private ended = false
  /** the bare hall is compared with the finished one, and what each half shows of it, see compare() */
  private comparing = false
  private faces: string[] = []

  constructor(canvas) {
    const r = (this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    }))
    r.debug.checkShaderErrors = /[?&]debug/.test(self.location.search)
    r.setClearColor(new THREE.Color().setRGB(11 / 255, 13 / 255, 16 / 255, THREE.LinearSRGBColorSpace), 1)
    r.toneMapping = THREE.NoToneMapping
    r.outputColorSpace = THREE.LinearSRGBColorSpace
    r.autoClear = true
    r.sortObjects = true
    this.texture = texture
    this.canvas = canvas
    this.scene = new THREE.Scene()
    this.rig = new Rig()
    this.ready = false
    this.need = true
    this.last = ''
    this.clock = 0
    this.smooth = r.getContext().getParameter(r.getContext().SAMPLES) > 1
    canvas.addEventListener('webglcontextrestored', () => {
      this.need = true
      setTimeout(() => this.frame(0), 60)
    }) // a laptop that changes its graphics chip, or wakes up, can lose the picture: it is drawn again at once
  }
  /** always as sharp as the screen. Only on a slow chip, and only while something moves, a very dense screen gets 1.5 points for a CSS pixel; the picture that stays is a full one again (frame) */
  size(w, h) {
    const full = (this.full = sharpness(w, h, this)),
      p = this.low && this.moving ? Math.min(full, 1.5) : full
    if (w === this.w && h === this.h && p === this.ratio) return
    this.w = w
    this.h = h
    this.ratio = p
    this.renderer.setDrawingBufferSize(w + 0.004, h + 0.004, p)
    this.rig.size(w, h)
    this.need = true
    if (this.drawing) {
      this.drawing.u.uSize.value.set(w * p, h * p)
      this.drawing.u.uWidth.value = Math.max(0.9, 0.62 * p)
      this.blueprint.size(w, h, p)
    }
  }
  /** the page is left: nothing is drawn any more, and the graphics chip gets its memory back */
  dispose() {
    this.ended = true
    this.onDraw = null
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
  /** first the construction drawing, so the opening is there at once */
  async start() {
    const [data, plan] = await Promise.all([
      assets.json('assets/scene.json', 76 * 1024),
      assets.json('assets/blueprint.json', 34 * 1024),
    ])
    this.data = data
    this.drawing = new Drawing(data.lines)
    this.blueprint = this.rig.opening = new Blueprint(plan, data.seats)
    this.blueprint.set(this.plan || {})
    this.scene.add(this.drawing.mesh, this.blueprint.group)
    this.model = new Model(this)
    const w = this.w,
      h = this.h
    this.w = 0
    if (w) this.size(w, h)
  }
  async load() {
    const A = assets,
      K = 1024,
      n = device.textureSize,
      lite = device.phone ? '-small' : ''
    const T = ['oak', 'oak_boards', 'walnut', 'carpet', 'fabric'],
      hall = (this.hall = new Hall()),
      seats = (this.seats = new Seats())
    const [, , look, exit, env, shadeHigh, shadeLow, ...rest] = await Promise.all([
      hall.load(),
      seats.load(),
      A.bitmap('assets/textures/look.png', 60 * K),
      A.bitmap('assets/textures/exit.webp', 3 * K),
      A.bitmap('assets/light/around.webp', 16 * K),
      A.bitmap('assets/light/seat-high.webp', 12 * K),
      A.bitmap('assets/light/seat-low.webp', 5 * K),
      ...T.map((t) => A.bitmap(`assets/textures/${t}-${n}.webp`, 100 * K)),
      ...['floor', 'stage', 'wall', 'ceiling', 'audio'].flatMap((a) => [
        A.bitmap(`assets/light/${a}${lite}.webp`, 200 * K),
        A.bitmap(`assets/light/${a}-lamps.webp`, 40 * K),
      ]),
      A.bitmap('assets/light/floor-bare.webp', 40 * K),
    ])
    U.uLook.value = table(look)
    await A.breathe()
    const layers = new Uint8Array(n * n * 4 * T.length)
    for (let i = 0; i < T.length; i++) {
      layers.set(pixels(rest[i], n, n), i * n * n * 4)
      await A.breathe()
    }
    const tiles = new THREE.DataArrayTexture(layers, n, n, T.length)
    tiles.colorSpace = THREE.SRGBColorSpace
    tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping
    tiles.generateMipmaps = true
    tiles.minFilter = THREE.LinearMipmapLinearFilter
    tiles.magFilter = THREE.LinearFilter
    tiles.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy())
    tiles.needsUpdate = true
    U.uTiles.value = tiles
    U.uEnv.value = texture(env, { mips: true, repeat: true })
    U.uExit.value = texture(exit, { mips: true })
    const L: Record<string, any> = {}
    ;['floor', 'stage', 'wall', 'ceiling', 'audio'].forEach((a, i) => {
      L[a] = { all: texture(rest[T.length + i * 2]), which: texture(rest[T.length + i * 2 + 1]) }
    })
    L.floor.bare = texture(rest[T.length + 10])
    hall.again('Speaker_Floor_Left', 'Speaker_Monitor_Centre', -0.72, [14, 0.7, -10.69]) // the sound of the comparison starts here (scene/acoustics.ts)
    hall.slab('Bay_2_Core', '07_Acoustic_Wall', 'wall', 'Wool', [27.86, 0, -4.52], [27.93, 11.2, -3.55])
    hall.slab('Bay_2_Hollow', '07_Acoustic_Wall', 'wall', 'Hollow', [27.945, 0, -4.53], [27.955, 11.2, -3.5])
    hall.sheet('Leaf_1', 'Floor_Carpet', 'Carpet', 'Carpet', [2.3, -0.018, -5.95], [3.5, 0, -4.9])
    hall.sheet('Leaf_2', 'Floor_Carpet', 'Carpet', 'Underlay', [2.3, -0.014, -5.95], [3.5, 0, -4.9])
    hall.sheet('Leaf_3', 'Floor_Carpet', 'Carpet', 'Screed', [2.3, -0.004, -5.95], [3.5, 0, -4.9])
    await hall.build(L)
    seats.build(this.data.seats, { SeatHigh: texture(shadeHigh), SeatLow: texture(shadeLow) })
    this.scene.add(hall.group, seats.group)
    this.glow = new Glow(this.data.led)
    this.scene.add(this.glow.mesh)
    this.build = new Construction(hall, seats, this.drawing)
    this.waves = new Acoustics()
    this.still = new Still(this.waves.halves)
    this.soak = new Soak('hall')
    this.scene.add(this.waves.mesh, this.soak.mesh)
    this.seam = new Seam()
    this.scene.add(this.seam.mesh)
    await A.breathe()
    this.numbers(S())
    if (this.renderer.compileAsync) {
      await this.renderer.compileAsync(this.scene, this.rig.camera)
      await this.renderer.compileAsync(this.still.front, this.rig.camera)
      await this.renderer.compileAsync(this.still.copy, this.rig.camera)
    }
    this.warm('hall')
    this.ready = true
    this.need = true
  }
  /** once, while loading: how long does one full picture take here? A slow chip rests its sharpness while something moves, a fast one draws more than the screen needs, for finer edges */
  measure() {
    const r = this.renderer,
      gl = r.getContext(),
      px = new Uint8Array(4),
      w = this.w,
      h = this.h,
      n = 3,
      done = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
    this.rig.apply(7.6, 0)
    r.setViewport(0, 0, w / 2, h / 2)
    done()
    const t = performance.now()
    let k = 0
    while (k < n && performance.now() - t < 120) {
      r.render(this.scene, this.rig.camera)
      done()
      k++
    }
    const ms = (this.ms = ((performance.now() - t) / k) * 4)
    this.low = ms > 25
    this.rich = !device.phone && pixelRatio() < 1.5 && ms * Math.pow(1.5 / this.ratio, 2) < 8
    this.size(w, h)
  }
  /** later, while the visitor looks around: a device that gets slower, from heat or in a heavier room, is treated as a slow one from then on. The picture at rest stays as sharp as the screen */
  watch(began) {
    if (device.steady || this.timing || this.busy || !this.ready || (this.low && !this.rich)) return
    const gl = this.renderer.getContext() as WebGL2RenderingContext,
      mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!
    gl.flush()
    this.timing = true
    let last = performance.now()
    const look = () => {
      const now = performance.now(),
        late = now - last > 16
      last = now // late: this thread itself was busy, so the time says nothing about the drawing
      if (!late && !gl.isContextLost() && now - began < 400 && gl.clientWaitSync(mark, 0, 0) === gl.TIMEOUT_EXPIRED)
        return setTimeout(look, 3)
      gl.deleteSync(mark)
      this.timing = false
      if (late || this.busy) return
      const L = (this.took = this.took || [])
      L.push(now - began)
      if (L.length < 18) return
      const middle = L.sort((a, b) => a - b)[9]
      this.took = null
      if (middle < 22) return
      if (this.rich) this.rich = false
      else this.low = true
      this.size(this.w, this.h)
      this.frame(0)
    }
    setTimeout(look, 3)
  }
  /** draws everything once in a corner of a few pixels, so the graphics chip has it all before the visitor scrolls */
  warm(fresh) {
    const was = S(),
      r = this.renderer,
      inside = filmTime(19.9, 1),
      all = {
        t: 7.6,
        reel: 1,
        floor: 1,
        stage: 1,
        walls: 1,
        panels: 1,
        tiers: 1,
        seats: 1,
        shellCeiling: 1,
        fins: 1,
        house: 1,
        wallLamps: 1,
        ceilLamps: 1,
        stageLamps: 1,
        ceilFront: 1,
        lines: 1,
        hallOn: 1,
        model: 0,
      }
    const draw = (more, t, path = 0) => {
      filmStore.state = { ...was, ...all, ...more }
      this.use(0)
      this.numbers(filmStore.state)
      this.rig.apply(t, path)
      if (this.rooms) this.rooms.mirror(r, this.rig.camera, 16, 16, 1)
      r.setViewport(0, 0, 8, 8)
      r.render(this.scene, this.rig.camera)
    }
    if (fresh === 'hall') {
      draw({ sound: 1, reach: 50, paths: 1, soak: 1, bay: 1, near: 1, seam: 1 }, 7.6)
      this.measure()
    }
    if (fresh === 'shell') draw({ shell: 1, strip: 1 }, 7.6)
    if (fresh === 'rooms' || fresh === 'ways')
      draw(
        {
          passage: 1,
          passLamps: 1,
          theatre: 1,
          ways: 1,
          office: 1,
          classroom: 1,
          theatreLamps: 1,
          officeLamps: 1,
          classLamps: 1,
          sound: 1,
          reach: 9,
          paths: 1,
          place: 1,
          divide: 0.5,
          layers: 0.5,
          soak: 1,
          near: 1,
        },
        inside,
      )
    filmStore.state = was
    r.setViewport(0, 0, this.w, this.h)
    this.need = true
    this.frame(0)
  }
  /** what the opening does not need arrives later, while the visitor is still in the first chapters: the bare hall, the three rooms, and the passage and the gallery between them */
  async loadShell() {
    if (this.shell) return
    this.busy = true
    const shell = new Shell()
    await shell.load(this.texture, pixels)
    this.scene.add(shell.group)
    this.shell = shell
    await assets.breathe()
    this.warm('shell')
    this.busy = false
  }
  async loadRooms() {
    if (this.rooms) return
    this.busy = true
    const rooms = new Rooms()
    await rooms.load(this.texture, table)
    this.scene.add(rooms.group)
    this.rooms = rooms
    await assets.breathe()
    this.warm('rooms')
    this.busy = false
  }
  async loadWays() {
    if (this.ways) return
    this.busy = true
    await this.rooms.load(this.texture, table, true)
    this.ways = true
    await assets.breathe()
    this.warm('ways')
    this.busy = false
  }
  /** upright screens: how far down the picture the words of each annotation begin, so the component can stand above them (scene/camera.ts) */
  fit(tops) {
    this.rig.fit(tops)
    this.need = true
  }
  /** the pointer, -1 to 1: the camera leans with it */
  lean(x, y, on = 1) {
    const p = this.rig.pointer
    p.tx = x
    p.ty = y
    p.on = on
    if (!this.comparing) this.need = true
  }
  /** look of the blueprint in the opening, any of the settings in blueprint-settings.js */
  draft(settings) {
    this.plan = { ...this.plan, ...settings }
    if (this.blueprint) this.blueprint.set(settings)
    this.need = true
  }
  /** the pointer over the ceiling: the slat below it lights up */
  point(x, y) {
    if (this.build) {
      this.build.point(x, y, this.rig.camera)
      if (!this.comparing) this.need = true
    }
  }
  /** each picture on screen has its own table of places and its own light on the seats: 0 the hall, 1 the treated half */
  use(k) {
    this.set = k
    if (this.build) {
      this.hall.use(k)
      this.seats.use(k)
    }
  }
  /** copy the film numbers into the picture */
  numbers(s) {
    const d = this.drawing,
      k = s.shell > 0 ? 0 : s.draw * Blueprint.hand(s.t)
    d.u.uClear.value = this.rig.mix > 0.5 ? 0 : 1 - smooth((s.t - 0.35) / 0.8)
    d.set('floor', (0.34 + 0.3 * s.lines) * (1 - smooth((s.floor - 0.6) / 0.4)) * k, s.draw)
    d.set('stage', (0.55 + 0.3 * s.lines) * (1 - smooth((s.stage - 0.7) / 0.3)) * k, s.draw)
    d.set('walls', (0.2 + 0.34 * s.lines) * (1 - smooth((s.panels - 0.5) / 0.5)) * k, s.draw)
    d.set('tiers', (0.26 + 0.3 * s.lines) * (1 - smooth((s.tiers - 0.6) / 0.4)) * k, s.draw)
    d.set('stairs', (0.14 + 0.26 * s.lines) * (1 - smooth((s.tiers - 0.6) / 0.4)) * k, s.draw)
    d.set('ceiling', (0.12 + 0.22 * s.lines) * (1 - smooth((s.fins - 0.3) / 0.6)) * k, s.draw)
    if (!this.hall || !this.build) return
    U.uLamps.value.set(s.house, s.wallLamps, s.ceilLamps, s.stageLamps)
    U.uGloss.value = ((s.house + s.wallLamps + s.ceilLamps + s.stageLamps) / 4) * (1 - 0.6 * s.shell)
    U.uCeilFront.value = s.ceilFront
    U.uFocus.value.set(s.fx, s.fy, s.fz, s.fr)
    U.uOutside.value = s.outside
    U.uSpot.value.set(s.sxx, s.syy, s.szz)
    U.uSpotColor.value.set(0.95, 0.72, 0.5).multiplyScalar(s.spot)
    U.uSpotSize.value = s.spotSize
    U.uHold.value.set(s.hx, s.hy, s.hz, s.held * s.hold * (s.model > 0 ? smooth((s.dive - 0.6) / 0.4) : 1))
    U.uHoldSize.value.set(s.hsx, s.hsy, s.hsz, 0.4)
    this.build.update(s)
    this.hall.flush()
    this.seats.relight(U.uLamps.value)
    this.seats.set(s.hallOn ? s.seats : 0)
    this.hall.solidOnly(!!s.hallOn && (s.floor > 0 || s.stage > 0))
    this.glow.mesh.visible = !!s.hallOn && s.wallLamps + s.ceilLamps + s.stageLamps > 0.01
    this.glow.u.uRing.value = 1 - Math.max(s.strip, s.shell)
    this.drawing.mesh.visible = this.drawing.mesh.visible && !!s.hallOn
    U.uWave.value.x = 0
    this.waves.set(s.place ? QUIET : s)
    {
      const b = s.bay
      this.soak.set(
        s.hallOn && b > 0.01 && s.reel === 1 ? s.soak * smooth(b * 2 - 0.8) : 0,
        27.8 - 0.96 * smoother(b),
        27.86 - 0.47 * smoother(clamp(b * 1.25 - 0.25)),
        27.95,
      )
    }
    this.seam.set(s)
    if (this.shell) this.shell.set(s, this.set)
    if (this.rooms) this.rooms.set(s)
  }
  /** what is on the screen: one picture, or two halves with a line between them. Places are parts of the window, from the top left */
  views(s) {
    const d = s.split,
      tall = this.rig.mix > 0.5
    if (!s.B || d >= 0.9995) return [{ s, set: 0, box: WHOLE }]
    const second = { ...s, ...s.B }
    if (d <= 0.0005) return [{ s: second, set: 1, box: WHOLE }]
    return [
      { s, set: 0, box: tall ? [0, 0, 1, d] : [0, 0, d, 1] },
      { s: second, set: 1, box: tall ? [0, d, 1, 1 - d] : [d, 0, 1 - d, 1] },
    ]
  }
  /** everything that decides how the hall looks, seen through the whole window: all its numbers and the place of the camera. The sound, the line between the halves and the scroll bar are no part of it */
  face(s): string {
    this.rig.apply(s.t, s.reel - 1)
    const c = this.rig.camera,
      n: (string | number)[] = [...c.matrixWorld.elements, ...c.projectionMatrix.elements].map((v) => v.toFixed(5))
    for (const k in s) if (typeof s[k] === 'number' && !ELSEWHERE.test(k)) n.push(s[k])
    return n.join()
  }
  /** The hall stands still while its sound moves: it is drawn only when it has changed, the waves every time (scene/still.ts).
      moved: the line between the halves or the scroll bar is at another place. fresh: something else is new, so nothing that is kept can be used */
  compare(s, moved, fresh) {
    const r = this.renderer,
      p = this.ratio,
      { still, rig } = this,
      { x: W, y: H } = r.getDrawingBufferSize(this.points),
      views = this.views(s),
      whole = views.length < 2,
      slide = whole || rig.mix <= 0.5
    if (fresh) still.forget()
    if (moved || fresh || !still.has(W, H)) {
      this.faces = slide ? views.map((v) => this.face(v.s)) : []
      if (slide)
        views.forEach(({ s, set }, i) =>
          still.want(r, this.faces[i], this.faces[1 - i], W, H, this.smooth, (t) =>
            this.paint({ s, set, box: WHOLE }, t),
          ),
        )
      else {
        const t = still.get(W, H, this.smooth)
        for (const v of views) this.paint(v, t)
      }
      r.setRenderTarget(null)
    }
    views.forEach((view, i) => {
      const { s, box } = view,
        [x, y, w, h] = this.place(box)
      if (w < 1 || h < 1) return
      this.waves.set(s)
      rig.apply(s.t, s.reel - 1, whole ? 0 : w / h)
      if (moved || fresh) this.notes(s, view, x, this.h - y - h, w, h)
      let shift = 0
      if (slide && !whole) {
        // this half shows the middle of the picture, or what the lens shift of the camera makes of it. The picture is read point by point, so the camera of the waves moves by less than a point to fit
        const m = rig.camera.projectionMatrix,
          free = W - Math.round(w * p),
          left = Math.round((free / 2) * (1 - m.elements[8]))
        if (free > 0) m.elements[8] = 1 - (2 * left) / free
        rig.camera.projectionMatrixInverse.copy(m).invert()
        shift = left - Math.round(x * p)
      }
      still.lay(this.faces[i], shift)
      still.from(rig.camera)
      r.setViewport(x, y, w, h)
      r.setScissorTest(!whole)
      if (!whole) r.setScissor(x, y, w, h)
      r.render(still.front, rig.camera)
    })
  }
  /** a part of the window in pixels of the page, from the lower left */
  place(box) {
    const p = this.ratio,
      snap = (v) => Math.round(v * p) / p,
      x = snap(box[0] * this.w),
      y = snap((1 - box[1] - box[3]) * this.h)
    return [x, y, snap((box[0] + box[2]) * this.w) - x, snap((1 - box[1]) * this.h) - y]
  }
  /** one picture of the hall or a room. target: not onto the screen but into this picture, without the sound */
  paint(view, target: THREE.WebGLRenderTarget | null = null) {
    const { s, box } = view,
      r = this.renderer,
      W = this.w,
      H = this.h,
      p = this.ratio,
      whole = box === WHOLE,
      [x0, y0, w, h] = this.place(box)
    if (w < 1 || h < 1) return
    this.use(view.set)
    this.numbers(s)
    this.rig.near = s.near
    this.rig.apply(s.t, s.reel - 1, whole ? 0 : w / h)
    this.rig.near = 0
    if (this.rooms && whole) this.rooms.mirror(r, this.rig.camera, W, H, p)
    if (!target) this.notes(s, view, x0, H - y0 - h, w, h)
    if (target) {
      U.uWave.value.x = -1 // see answer() in engine/materials/surfaces.ts
      target.scissorTest = !whole
      target.viewport.set(x0 * p, y0 * p, w * p, h * p).round()
      target.scissor.copy(target.viewport)
      r.setRenderTarget(target)
      r.render(this.scene, this.rig.camera)
      return
    }
    r.setViewport(x0, y0, w, h)
    r.setScissorTest(!whole)
    if (!whole) r.setScissor(x0, y0, w, h)
    r.render(this.scene, this.rig.camera)
  }
  frame(dt) {
    if (this.ended) return false
    if (!this.drawing) return false
    this.clock += dt
    const s = S(),
      drawn = signature(s)
    // while the two halls are compared the camera does not lean with the pointer, so that only the waves have to be drawn
    const both = !!this.waves && !(s.model > 0) && this.waves.compared(s)
    if (both !== this.comparing) this.need = true // once everything that belongs to the other scenes is put away or comes back
    this.comparing = both
    if (!both && this.still) this.still.drop()
    /** the camera or the film has moved on. In the comparison this alone is no reason to draw the hall again, see compare() */
    let moved = this.rig.lean(dt, both)
    // the sound of the hall, and of the room one is in. It plays once, then nothing has to be drawn any more
    let sound = false
    if (this.waves && this.waves.tick(dt, s, !s.place)) {
      if (both) sound = true
      else this.need = true
    }
    if (this.rooms && this.rooms.wave && this.rooms.wave.tick(dt, s, !!s.place)) this.need = true
    const soak =
      s.near > 0.002 &&
      s.soak > 0.002 &&
      (s.bay > 0.01 ? this.soak : s.layers > 0.01 ? this.rooms && this.rooms.soak : null)
    for (const panel of [this.soak, this.rooms && this.rooms.soak]) if (panel && panel !== soak) panel.rewind()
    if (soak && soak.tick(dt)) this.need = true
    if (s.near > 0 && this.rig.inside(s, dt)) this.need = true
    if (this.build && this.build.hoverTick && this.build.hoverTick(dt)) this.need = true
    if (drawn !== this.last) {
      this.last = drawn
      moved = true
    }
    if ((moved && !both) || (s.reel === 1 && this.blueprint.alive(s.t))) this.need = true
    if ((sound || moved) && !this.need && this.w) {
      const began = performance.now()
      if (moved) {
        this.spots = []
        this.gates = null
      }
      this.compare(s, moved, false)
      this.renderer.setScissorTest(false)
      if (dt) this.watch(began)
      if (this.onDraw) this.onDraw(s.split, this.spots, this.gates) // the page waits for this before it asks for the next picture
      return true
    }
    if (!this.need || !this.w) return false
    if (this.low && dt && (s.reel > 1 || s.t > 0.4)) {
      this.moving = true
      this.size(this.w, this.h)
      clearTimeout(this.rest)
      this.rest = self.setTimeout(() => {
        this.moving = false
        this.size(this.w, this.h)
        this.frame(0)
      }, 200)
    }
    const began = performance.now()
    this.need = false
    U.uTime.value = this.clock
    this.spots = []
    this.gates = null
    this.blueprint.group.visible = s.reel === 1
    if (s.reel === 1) this.blueprint.frame(dt, s, this.rig)
    if (s.model > 0) this.model.paint(s, dt)
    else {
      this.model.rest()
      if (both) this.compare(s, true, true)
      else for (const v of this.views(s)) this.paint(v)
    }
    this.renderer.setScissorTest(false)
    if (dt) this.watch(began)
    if (this.onDraw) this.onDraw(s.split, this.spots, this.gates)
    return true
  }
  /** points of the room, in pixels of the page, for the drawing on the page (features/film/annotation.ts): first which component they belong to, then x, y and whether it lies in front of the camera, for each point.
      A component that is looked at: the end of its line, and the small numbers of its parts. A scene: one point for each of its components */
  notes(s, view, x, y, w, h) {
    const b = s.near > 0 ? BEATS[s.nearOf] : noteAt(s.reel, s.t),
      c = this.rig.camera,
      v = this.noteAt || (this.noteAt = new THREE.Vector3()),
      tall = h > w
    if (!b) return
    let points: any[]
    if (b.tell) points = b.tell.map(beat).map((b) => (tall && b.tall.spot) || b.spot || b.point)
    else {
      const parts = b.inside && !b.walk ? b.inside.parts : [],
        place = s.part >= 0 && viewOf(b, s.part)
      // the numbers of those parts that are looked at from the same place
      points = [
        (tall && b.tall.point) || b.point,
        ...parts.map((p) => (p.view === place ? (tall && (p.tall || {}).mark) || p.mark : null)),
      ]
    }
    this.spots.push(b.i)
    for (const p of points) {
      if (!p) {
        this.spots.push(0, 0, 0)
        continue
      }
      v.fromArray(p).project(c)
      this.spots.push(x + ((v.x + 1) / 2) * w, y + ((1 - v.y) / 2) * h, v.z < 1 ? 1 : 0)
    }
  }
}

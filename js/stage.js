/* The 3D picture: renderer, loading, and drawing one frame from the numbers in KE.state. */
(function () {
  'use strict'
  const U = KE.uniforms, S = () => KE.state, WHOLE = [0, 0, 1, 1], QUIET = { sound: 0 }
  const texture = (img, o = {}) => { const t = new THREE.Texture(img); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.generateMipmaps = !!o.mips; t.minFilter = o.mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; if (o.repeat) t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t }
  const pixels = (img, w = img.width, h = img.height) => { const c = self.OffscreenCanvas ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h }); const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data }
  /** a colour look: 32 slices side by side become one 3D texture */
  const table = (img) => {
    const px = pixels(img), N = 32, cube = new Uint8Array(N * N * N * 4)
    for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) { const s = ((N - 1 - g) * N * N + b * N + r) * 4, d = (b * N * N + g * N + r) * 4; cube[d] = px[s]; cube[d + 1] = px[s + 1]; cube[d + 2] = px[s + 2]; cube[d + 3] = 255 }
    const t = new THREE.Data3DTexture(cube, N, N, N); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapR = t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t
  }
  class Stage {
    constructor (canvas) {
      const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); r.debug.checkShaderErrors = /[?&]debug/.test(self.location.search)
      r.setClearColor(new THREE.Color().setRGB(11 / 255, 13 / 255, 16 / 255, THREE.LinearSRGBColorSpace), 1); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = true; r.sortObjects = true
      this.texture = texture; this.canvas = canvas; this.scene = new THREE.Scene(); this.rig = new KE.Rig(); this.ready = false; this.need = true; this.last = ''; this.clock = 0
      this.smooth = r.getContext().getParameter(r.getContext().SAMPLES) > 1
      canvas.addEventListener('webglcontextrestored', () => { this.need = true; setTimeout(() => this.frame(0), 60) })       // a laptop that changes its graphics chip, or wakes up, can lose the picture: it is drawn again at once
    }
    /** always as sharp as the screen. Only on a slow chip, and only while something moves, a very dense screen gets 1.5 points for a CSS pixel; the picture that stays is a full one again (frame) */
    size (w, h) {
      const full = this.full = KE.sharp(w, h, this), p = this.low && this.moving ? Math.min(full, 1.5) : full; if (w === this.w && h === this.h && p === this.ratio) return
      this.w = w; this.h = h; this.ratio = p; this.renderer.setDrawingBufferSize(w + .004, h + .004, p); this.rig.size(w, h); this.need = true
      if (this.drawing) { this.drawing.u.uSize.value.set(w * p, h * p); this.drawing.u.uWidth.value = Math.max(.9, .62 * p); this.blueprint.size(w, h, p) }
    }
    /** first the construction drawing, so the opening is there at once */
    async start () {
      const [data, plan] = await Promise.all([KE.assets.json('assets/scene.json', 76 * 1024), KE.assets.json('assets/blueprint.json', 34 * 1024)]); this.data = data
      this.drawing = new KE.Drawing(data.lines); this.blueprint = this.rig.opening = new KE.Blueprint(plan, data.seats); this.blueprint.set(this.plan || {}); this.scene.add(this.drawing.mesh, this.blueprint.group); this.model = new KE.Model(this); const w = this.w, h = this.h; this.w = 0; if (w) this.size(w, h)
    }
    async load () {
      const A = KE.assets, K = 1024, n = KE.textureSize, lite = KE.phone ? '-small' : ''
      const T = ['oak', 'oak_boards', 'walnut', 'carpet', 'fabric'], hall = this.hall = new KE.Hall(), seats = this.seats = new KE.Seats()
      const [, , look, exit, env, shadeHigh, shadeLow, ...rest] = await Promise.all([hall.load(), seats.load(), A.bitmap('assets/textures/look.png', 60 * K), A.bitmap('assets/textures/exit.webp', 3 * K), A.bitmap('assets/light/around.webp', 16 * K), A.bitmap('assets/light/seat-high.webp', 12 * K), A.bitmap('assets/light/seat-low.webp', 5 * K),
        ...T.map(t => A.bitmap(`assets/textures/${t}-${n}.webp`, 100 * K)), ...['floor', 'stage', 'wall', 'ceiling', 'audio'].flatMap(a => [A.bitmap(`assets/light/${a}${lite}.webp`, 200 * K), A.bitmap(`assets/light/${a}-lamps.webp`, 40 * K)]), A.bitmap('assets/light/floor-bare.webp', 40 * K)])
      U.uLook.value = table(look)
      await A.breathe()
      const layers = new Uint8Array(n * n * 4 * T.length); for (let i = 0; i < T.length; i++) { layers.set(pixels(rest[i], n, n), i * n * n * 4); await A.breathe() }
      const tiles = new THREE.DataArrayTexture(layers, n, n, T.length); tiles.colorSpace = THREE.SRGBColorSpace; tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.generateMipmaps = true; tiles.minFilter = THREE.LinearMipmapLinearFilter; tiles.magFilter = THREE.LinearFilter; tiles.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy()); tiles.needsUpdate = true; U.uTiles.value = tiles
      U.uEnv.value = texture(env, { mips: true, repeat: true }); U.uExit.value = texture(exit, { mips: true })
      const L = {}; ['floor', 'stage', 'wall', 'ceiling', 'audio'].forEach((a, i) => { L[a] = { all: texture(rest[T.length + i * 2]), which: texture(rest[T.length + i * 2 + 1]) } }); L.floor.bare = texture(rest[T.length + 10])
      hall.slab('Bay_2_Core', '07_Acoustic_Wall', 'wall', 'Wool', [27.86, 0, -4.52], [27.93, 11.2, -3.55]); hall.slab('Bay_2_Hollow', '07_Acoustic_Wall', 'wall', 'Hollow', [27.945, 0, -4.53], [27.955, 11.2, -3.5]); hall.sheet('Leaf_1', 'Floor_Carpet', 'Carpet', 'Carpet', [2.3, -.018, -5.95], [3.5, 0, -4.9]); hall.sheet('Leaf_2', 'Floor_Carpet', 'Carpet', 'Underlay', [2.3, -.014, -5.95], [3.5, 0, -4.9]); hall.sheet('Leaf_3', 'Floor_Carpet', 'Carpet', 'Screed', [2.3, -.004, -5.95], [3.5, 0, -4.9]); await hall.build(L); seats.build(this.data.seats, { SeatHigh: texture(shadeHigh), SeatLow: texture(shadeLow) })
      this.scene.add(hall.group, seats.group); this.glow = new KE.Glow(this.data.led); this.scene.add(this.glow.mesh)
      this.build = new KE.Construction(hall, seats, this.drawing)
      this.waves = new KE.Acoustics(); this.soak = new KE.Soak('hall'); this.scene.add(this.waves.mesh, this.soak.mesh); this.seam = new KE.Seam(); this.scene.add(this.seam.mesh)
      await A.breathe()
      this.numbers(S()); if (this.renderer.compileAsync) await this.renderer.compileAsync(this.scene, this.rig.camera)
      this.warm('hall'); this.ready = true; this.need = true
    }
    /** once, while loading: how long does one full picture take here? A slow chip rests its sharpness while something moves, a fast one draws more than the screen needs, for finer edges */
    measure () {
      const r = this.renderer, gl = r.getContext(), px = new Uint8Array(4), w = this.w, h = this.h, n = 3, done = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
      this.rig.apply(7.6, 0); r.setViewport(0, 0, w / 2, h / 2); done(); const t = performance.now(); let k = 0; while (k < n && performance.now() - t < 120) { r.render(this.scene, this.rig.camera); done(); k++ }
      const ms = this.ms = (performance.now() - t) / k * 4; this.low = ms > 25; this.rich = !KE.phone && KE.dpr() < 1.5 && ms * Math.pow(1.5 / this.ratio, 2) < 8; this.size(w, h)
    }
    /** later, while the visitor looks around: a device that gets slower, from heat or in a heavier room, is treated as a slow one from then on. The picture at rest stays as sharp as the screen */
    watch (began) {
      if (KE.host.steady || this.timing || this.busy || !this.ready || (this.low && !this.rich)) return
      const gl = this.renderer.getContext(), mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); this.timing = true; let last = performance.now()
      const look = () => {
        const now = performance.now(), late = now - last > 16; last = now                                             // late: this thread itself was busy, so the time says nothing about the drawing
        if (!late && !gl.isContextLost() && now - began < 400 && gl.clientWaitSync(mark, 0, 0) === gl.TIMEOUT_EXPIRED) return setTimeout(look, 3)
        gl.deleteSync(mark); this.timing = false; if (late || this.busy) return
        const L = this.took = this.took || []; L.push(now - began); if (L.length < 18) return
        const middle = L.sort((a, b) => a - b)[9]; this.took = null; if (middle < 22) return
        if (this.rich) this.rich = false; else this.low = true; this.size(this.w, this.h); this.frame(0)
      }
      setTimeout(look, 3)
    }
    /** draws everything once in a corner of a few pixels, so the graphics chip has it all before the visitor scrolls */
    warm (fresh) {
      const was = S(), r = this.renderer, inside = KE.film(19.9, 1), all = { t: 7.6, reel: 1, floor: 1, stage: 1, walls: 1, panels: 1, tiers: 1, seats: 1, shellCeiling: 1, fins: 1, house: 1, wallLamps: 1, ceilLamps: 1, stageLamps: 1, ceilFront: 1, lines: 1, hallOn: 1, model: 0 }
      const draw = (more, t, path = 0) => { KE.state = { ...was, ...all, ...more }; this.use(0); this.numbers(KE.state); this.rig.apply(t, path); if (this.rooms) this.rooms.mirror(r, this.rig.camera, 16, 16, 1); r.setViewport(0, 0, 8, 8); r.render(this.scene, this.rig.camera) }
      if (fresh === 'hall') { draw({ sound: 1, reach: 50, paths: 1, soak: 1, bay: 1, near: 1, seam: 1 }, 7.6); this.measure() }
      if (fresh === 'shell') draw({ shell: 1, strip: 1 }, 7.6)
      if (fresh === 'rooms' || fresh === 'ways') draw({ passage: 1, passLamps: 1, theatre: 1, ways: 1, office: 1, classroom: 1, theatreLamps: 1, officeLamps: 1, classLamps: 1, sound: 1, reach: 9, paths: 1, place: 1, divide: .5, layers: .5, soak: 1, near: 1 }, inside)
      KE.state = was; r.setViewport(0, 0, this.w, this.h); this.need = true; this.frame(0)
    }
    /** what the opening does not need arrives later, while the visitor is still in the first chapters: the bare hall, the three rooms, and the passage and the gallery between them */
    async loadShell () { if (this.shell) return; this.busy = true; const shell = new KE.Shell(); await shell.load(this.texture, pixels); this.scene.add(shell.group); this.shell = shell; await KE.assets.breathe(); this.warm('shell'); this.busy = false }
    async loadRooms () { if (this.rooms) return; this.busy = true; const rooms = new KE.Rooms(); await rooms.load(this.texture, table); this.scene.add(rooms.group); this.rooms = rooms; await KE.assets.breathe(); this.warm('rooms'); this.busy = false }
    async loadWays () { if (this.ways) return; this.busy = true; await this.rooms.load(this.texture, table, true); this.ways = true; await KE.assets.breathe(); this.warm('ways'); this.busy = false }
    /** upright screens: how far down the picture the words of each annotation begin, so the component can stand above them (js/camera.js) */
    fit (tops) { this.rig.fit(tops); this.need = true }
    /** the pointer, -1 to 1: the camera leans with it */
    lean (x, y, on = 1) { const p = this.rig.pointer; p.tx = x; p.ty = y; p.on = on; this.need = true }
    /** look of the blueprint in the opening, any of the settings in blueprint-settings.js */
    draft (settings) { this.plan = { ...this.plan, ...settings }; if (this.blueprint) this.blueprint.set(settings); this.need = true }
    /** the pointer over the ceiling: the slat below it lights up */
    point (x, y) { if (this.build) { this.build.point(x, y, this.rig.camera); this.need = true } }
    /** each picture on screen has its own table of places and its own light on the seats: 0 the hall, 1 the treated half */
    use (k) { this.set = k; if (this.build) { this.hall.use(k); this.seats.use(k) } }
    /** copy the film numbers into the picture */
    numbers (s) {
      const d = this.drawing, k = s.shell > 0 ? 0 : s.draw * KE.Blueprint.hand(s.t); d.u.uClear.value = this.rig.mix > .5 ? 0 : 1 - KE.smooth((s.t - .35) / .8)
      d.set('floor', (.34 + .3 * s.lines) * (1 - KE.smooth((s.floor - .6) / .4)) * k, s.draw); d.set('stage', (.55 + .3 * s.lines) * (1 - KE.smooth((s.stage - .7) / .3)) * k, s.draw)
      d.set('walls', (.20 + .34 * s.lines) * (1 - KE.smooth((s.panels - .5) / .5)) * k, s.draw); d.set('tiers', (.26 + .3 * s.lines) * (1 - KE.smooth((s.tiers - .6) / .4)) * k, s.draw); d.set('stairs', (.14 + .26 * s.lines) * (1 - KE.smooth((s.tiers - .6) / .4)) * k, s.draw)
      d.set('ceiling', (.12 + .22 * s.lines) * (1 - KE.smooth((s.fins - .3) / .6)) * k, s.draw)
      if (!this.hall || !this.build) return
      U.uLamps.value.set(s.house, s.wallLamps, s.ceilLamps, s.stageLamps); U.uGloss.value = (s.house + s.wallLamps + s.ceilLamps + s.stageLamps) / 4 * (1 - .6 * s.shell); U.uCeilFront.value = s.ceilFront
      U.uFocus.value.set(s.fx, s.fy, s.fz, s.fr); U.uOutside.value = s.outside; U.uSpot.value.set(s.sxx, s.syy, s.szz); U.uSpotColor.value.set(.95, .72, .5).multiplyScalar(s.spot); U.uSpotSize.value = s.spotSize
      const told = KE.focus(s.reel, s.t), much = told.much * s.hold * (s.model > 0 ? KE.smooth((s.dive - .6) / .4) : 1); U.uHold.value.w = much; if (told.box) { const [a, b] = told.box, own = s.near > 0 && KE.BEATS[s.nearOf].inside.box, mix = (x, y) => own ? x + (y - x) * KE.smooth(s.near) : x; const [c, d] = own || told.box; U.uHold.value.set(mix(a[0], c[0]), mix(a[1], c[1]), mix(a[2], c[2]), much); U.uHoldSize.value.set(mix(b[0], d[0]), mix(b[1], d[1]), mix(b[2], d[2]), .4) }
      this.build.update(s); this.hall.flush(); this.seats.relight(U.uLamps.value); this.seats.set(s.hallOn ? s.seats : 0); this.hall.solidOnly(!!s.hallOn && (s.floor > 0 || s.stage > 0)); this.glow.mesh.visible = !!s.hallOn && (s.wallLamps + s.ceilLamps + s.stageLamps > .01); this.glow.u.uRing.value = 1 - Math.max(s.strip, s.shell)
      this.drawing.mesh.visible = this.drawing.mesh.visible && !!s.hallOn
      U.uWave.value.x = 0; this.waves.set(s.place ? QUIET : s)
      { const b = s.bay; this.soak.set(s.hallOn && b > .01 && s.reel === 1 ? s.soak * KE.smooth(b * 2 - .8) : 0, 27.80 - .96 * KE.smoother(b), 27.86 - .47 * KE.smoother(KE.clamp(b * 1.25 - .25)), 27.95) } this.seam.set(s)
      if (this.shell) this.shell.set(s, this.set)
      if (this.rooms) this.rooms.set(s)
    }
    /** what is on the screen: one picture, or two halves with a line between them. Places are parts of the window, from the top left */
    views (s) {
      const d = s.split, tall = this.rig.mix > .5; if (!s.B || d >= .9995) return [{ s, set: 0, box: WHOLE }]
      const second = { ...s, ...s.B }; if (d <= .0005) return [{ s: second, set: 1, box: WHOLE }]
      return [{ s, set: 0, box: tall ? [0, 0, 1, d] : [0, 0, d, 1] }, { s: second, set: 1, box: tall ? [0, d, 1, 1 - d] : [d, 0, 1 - d, 1] }]
    }
    paint (view) {
      const { s, box } = view, r = this.renderer, W = this.w, H = this.h, p = this.ratio, whole = box === WHOLE, snap = (v) => Math.round(v * p) / p
      const x0 = snap(box[0] * W), y0 = snap((1 - box[1] - box[3]) * H), x1 = snap((box[0] + box[2]) * W), y1 = snap((1 - box[1]) * H), w = x1 - x0, h = y1 - y0; if (w < 1 || h < 1) return
      this.use(view.set); this.numbers(s)
      this.rig.near = s.near; this.rig.apply(s.t, s.reel - 1, whole ? 0 : w / h); this.rig.near = 0
      if (this.rooms && whole) this.rooms.mirror(r, this.rig.camera, W, H, p)
      this.notes(s, view, x0, H - y1, w, h)
      r.setViewport(x0, y0, w, h); r.setScissorTest(!whole); if (!whole) r.setScissor(x0, y0, w, h)
      r.render(this.scene, this.rig.camera)
    }
    frame (dt) {
      if (!this.drawing) return false
      this.clock += dt; const s = S(), drawn = KE.sign(s); if (this.rig.lean(dt)) this.need = true
      const wave = s.sound > .002 && (s.place ? this.rooms && this.rooms.wave : this.waves); if (wave) { wave.tick(dt); this.need = true }
      const soak = s.near > .002 && s.soak > .002 && (s.bay > .01 ? this.soak : s.layers > .01 ? this.rooms && this.rooms.soak : null); if (soak) { soak.tick(dt); this.need = true } if (s.near > 0 && this.rig.inside(s, dt)) this.need = true
      if (this.build && this.build.hoverTick && this.build.hoverTick(dt)) this.need = true
      if (drawn !== this.last) { this.last = drawn; this.need = true }
      if (s.reel === 1 && this.blueprint.alive(s.t)) this.need = true
      if (!this.need || !this.w) return false
      if (this.low && dt && (s.reel > 1 || s.t > .4)) { this.moving = true; this.size(this.w, this.h); clearTimeout(this.rest); this.rest = setTimeout(() => { this.moving = false; this.size(this.w, this.h); this.frame(0) }, 200) }
      const began = performance.now(); this.need = false; U.uTime.value = this.clock; this.spots = []; this.gates = null; this.blueprint.group.visible = s.reel === 1; if (s.reel === 1) this.blueprint.frame(dt, s, this.rig)
      if (s.model > 0) this.model.paint(s, dt); else { this.model.rest(); for (const v of this.views(s)) this.paint(v) }
      this.renderer.setScissorTest(false); if (dt) this.watch(began); if (this.onDraw) this.onDraw(s.split, this.spots, this.gates); return true
    }
    /** where the thin line of the annotation on screen ends, and its small numbers, in pixels of the page: beat, then x, y and whether it lies in front of the camera, for each point (js/stories.js) */
    notes (s, view, x, y, w, h) {
      const b = s.near > 0 ? KE.BEATS[s.nearOf] : KE.beatAt(s.reel, s.t), c = this.rig.camera, v = this.noteAt || (this.noteAt = new THREE.Vector3()); if (!b || b.shot) return
      // an open annotation: the numbers of those parts that are looked at from the same place
      const tall = h > w, up = tall && b.tall, parts = s.near > 0 ? b.inside.parts : [], place = parts.length && parts[s.part].view, marks = parts.map(p => p.view === place ? tall && (p.tall || {}).mark || p.mark : null)
      this.spots.push(b.i); for (const p of [up.point || b.point, ...marks]) { if (!p) { this.spots.push(0, 0, 0); continue } v.set(...p).project(c); this.spots.push(x + (v.x + 1) / 2 * w, y + (1 - v.y) / 2 * h, v.z < 1 ? 1 : 0) }
    }
  }
  KE.Stage = Stage
})()

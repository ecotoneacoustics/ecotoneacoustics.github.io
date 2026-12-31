/* VR page, part 2: one room at a time, in which the materials can be changed and compared. The rooms are the ones of the landing page, with the same baked light
   (js/hall.js, js/rooms.js); the other ceilings come from blender/web/rooms/extras.py. This file draws and moves, js/vr-panel.js holds the buttons, js/scene.js the scene settings. */
(function () {
  'use strict'
  const { clamp, lerp, smooth, smoother } = KE, U = KE.uniforms, F = KE.finish, K = 1024, V3 = (a) => new THREE.Vector3(...a), D = Math.PI / 180
  const theatre = (x, y, z) => [44.66 + x, z - .3, -11.48 - y], office = (x, y, z) => [53.38 + y, z - .3, x - 28.08], classroom = (x, y, z) => [75.375 - x, z - .3, y - 19.3]
  const FELTS = { Felt_Sage: 'Top_A', Felt_Grey: 'Top_B', Felt_Pale: 'Top_C', Felt_Cream: 'Top_A', Felt_Mist: 'Top_B', Felt_Ochre: 'Top_C', Wood_Wool: 'Top_D', Walnut_Room: 'Top_Timber' }
  /* surfaces: what of the room belongs to a choice, with the shade each of them takes. from: the products one can choose, in this order. ceiling: which pieces hang there for a product
     stand: places to stand, eye and the point one looks at. still: colour of the ceiling where a painted wall meets it. along: which way boards and lines run */
  const ROOMS = {
    auditorium: { title: 'Auditorium', hall: true, yarn: .24, still: [.06, .08, .114], along: 0, box: [[-2.4, 0, -17.4], [27.8, 9.5, 8.8]],
      stand: [[[14.2, 4.6, 3.6], [14, 3.2, -14]], [[4.4, 3.3, -2.2], [17, 3.2, -13]], [[13.9, 2.5, -13.4], [14, 4.4, 8]], [[23.4, 5.6, 5.6], [9, 2.6, -12]]],
      groups: [
        { id: 'floor', name: 'Carpet', surfaces: [['Carpet', 0]], from: ['carpets'] },
        { id: 'walls', name: 'Wall panels', surfaces: [['Oak_Wall', 0], ['Oak_Perforated', 0]], from: ['grooved-timber', 'perforated-timber'] },
        { id: 'ceiling', name: 'Ceiling', surfaces: [['Oak_Fin', 0]], from: ['slatted-timber'] },
        { id: 'seats', name: 'Seats', seats: true, surfaces: [], from: ['seats'] }],
      lights: [['Hall', 0, .85], ['Walls', 1, 1], ['Ceiling', 2, 1], ['Stage', 3, 1]],
      looks: [['As built', { floor: 'velour navy', walls: 'grooved-timber oak', ceiling: 'slatted-timber oak', seats: 'seats graphite' }], ['Dark and warm', { floor: 'arcs wine', walls: 'grooved-timber walnut', ceiling: 'slatted-timber walnut', seats: 'seats wine' }], ['Light and calm', { floor: 'arcs petrol', walls: 'perforated-timber oak', ceiling: 'slatted-timber ash', seats: 'seats petrol' }]] },
    theatre: { title: 'Mini Theatre', yarn: .32, still: [.0194, .0203, .0242], along: 1, extra: ['panels'],
      stand: [[theatre(-2.42, .5, 1.96), theatre(1.0, 7.0, 1.55)], [theatre(0, 3.15, 1.62), theatre(0, 8, 1.5)], [theatre(1.5, 6.5, 1.55), theatre(-1.9, .6, 1.3)], [theatre(2.5, 3.2, 1.6), theatre(-3.2, 4.2, 1.35)]],
      groups: [
        { id: 'floor', name: 'Floor', surfaces: [['Carpet_Dark', 0]], from: ['carpets', 'laminate-floor'] },
        { id: 'walls', name: 'Wall panels', surfaces: [['Fabric_Sand', 0], ['Fabric_Brown', 1]], from: ['fabric-panel', 'grooved-timber', 'perforated-timber', 'felt-panel', 'woodwool-board'] },
        { id: 'timber', name: 'Slatted wall', surfaces: [['Walnut_Room', 0]], from: ['slatted-timber'] },
        { id: 'ceiling', name: 'Ceiling', from: ['slatted-timber', 'fabric-panel', 'felt-panel'], pieces: { 'slatted-timber': /^Lid_Slat/, 'fabric-panel': /^New_panels/, 'felt-panel': /^New_panels/ }, surfaces: [['Top_Timber', 0], ['Top_New', 0], ['Top_New_B', 1]] },
        { id: 'paint', name: 'Wall colour', surfaces: [['Paint_Dark', 0]], from: ['paint'] },
        { id: 'seats', name: 'Seats', surfaces: [['Leather', 0]], from: ['leather'] }],
      lights: [['Room', 0, 1], ['Screen', 3, 1]],
      looks: [['As built', { floor: 'velour navy', walls: 'fabric-panel sand', timber: 'slatted-timber walnut', ceiling: 'slatted-timber walnut', paint: 'paint night', seats: 'leather tan' }], ['Deep and quiet', { floor: 'arcs petrol', walls: 'fabric-panel graphite', timber: 'slatted-timber graphite', ceiling: 'fabric-panel graphite', paint: 'paint night', seats: 'leather black' }], ['Warm timber', { floor: 'arcs wine', walls: 'grooved-timber walnut', timber: 'slatted-timber oak', ceiling: 'slatted-timber oak', paint: 'paint graphite', seats: 'leather sand' }]] },
    office: { title: 'Office', wall: 'office-divided', still: [.847, .831, .784], along: 0, extra: ['tiles', 'slats'],
      stand: [[office(9.42, .5, 1.6), office(3.6, 7.4, 1.6)], [office(1.5, 1.35, 1.6), office(9.4, 6.6, 1.5)], [office(5.3, 6.6, 1.6), office(5.0, .4, 1.6)], [office(6.0, 1.0, 1.6), office(11, 5.6, 1.5)]],
      groups: [
        { id: 'floor', name: 'Floor', surfaces: [['Carpet_Office', 0]], from: ['carpets', 'laminate-floor'] },
        { id: 'walls', name: 'Wall panels', surfaces: [['Felt_Sage', 0], ['Felt_Grey', 1], ['Felt_Pale', 2]], from: ['felt-panel', 'fabric-panel', 'woodwool-board', 'grooved-timber', 'perforated-timber'] },
        { id: 'timber', name: 'Slatted wall', surfaces: [['Oak_Warm', 0], ['Oak_Light', 0]], from: ['slatted-timber'] },
        { id: 'ceiling', name: 'Ceiling', from: ['felt-baffle', 'mineral-tile', 'metal-tile', 'slatted-timber'], pieces: { 'felt-baffle': /^Baffle_/, 'mineral-tile': /^New_tiles/, 'metal-tile': /^New_tiles/, 'slatted-timber': /^New_slats/ }, surfaces: [['Top_A', 0], ['Top_B', 1], ['Top_C', 1], ['Top_New', 0]] },
        { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] }],
      looks: [['As built', { floor: 'linen graphite', walls: 'felt-panel mist', timber: 'slatted-timber oak', ceiling: 'felt-baffle sage', paint: 'paint chalk' }], ['Light and calm', { floor: 'linen sand', walls: 'felt-panel moss', timber: 'slatted-timber ash', ceiling: 'mineral-tile white', paint: 'paint linen' }], ['Dark timber', { floor: 'strata graphite', walls: 'grooved-timber walnut', timber: 'slatted-timber walnut', ceiling: 'slatted-timber walnut', paint: 'paint mist' }]] },
    classroom: { title: 'Classroom', still: [.847, .831, .784], along: 0, extra: ['tiles', 'slats'],
      stand: [[classroom(8.88, .5, 1.68), classroom(3.6, 8.0, 1.75)], [classroom(9.4, 9.0, 1.68), classroom(1.0, 3.2, 1.6)], [classroom(1.1, 1.2, 1.68), classroom(8.6, 9.6, 1.7)], [classroom(5.2, 9.3, 1.68), classroom(4.6, .4, 1.6)]],
      groups: [
        { id: 'floor', name: 'Floor', surfaces: [['Oak_Floor', 0]], from: ['laminate-floor', 'carpets'] },
        { id: 'walls', name: 'Wall panels', surfaces: [['Felt_Ochre', 0], ['Felt_Mist', 1], ['Felt_Cream', 2]], from: ['felt-panel', 'woodwool-board', 'fabric-panel', 'grooved-timber', 'perforated-timber'] },
        { id: 'timber', name: 'Slatted wall', surfaces: [['Oak_Light', 0]], from: ['slatted-timber'] },
        { id: 'ceiling', name: 'Ceiling', from: ['felt-panel', 'mineral-tile', 'woodwool-board', 'slatted-timber'], pieces: { 'felt-panel': /^Disc_\d/, 'mineral-tile': /^New_tiles/, 'woodwool-board': /^New_tiles/, 'slatted-timber': /^New_slats/ }, surfaces: [['Top_A', 2], ['Top_B', 1], ['Top_C', 0], ['Top_D', 1], ['Top_New', 0]] },
        { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] }],
      looks: [['As built', { floor: 'laminate-floor oak', walls: 'felt-panel mist', timber: 'slatted-timber oak', ceiling: 'felt-panel mist', paint: 'paint chalk' }], ['Soft floor', { floor: 'grid petrol', walls: 'woodwool-board white', timber: 'slatted-timber oak', ceiling: 'mineral-tile white', paint: 'paint mist' }], ['Warm and natural', { floor: 'herring sand', walls: 'felt-panel ochre', timber: 'slatted-timber ash', ceiling: 'woodwool-board natural', paint: 'paint linen' }]] }
  }
  // ---------------------------------------------------------------- pictures
  const texture = (img, o = {}) => { const t = new THREE.Texture(img); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.generateMipmaps = !!o.mips; t.minFilter = o.mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; if (o.repeat) t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t }
  const pixels = (img, w = img.width, h = img.height) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data }
  const table = (img) => { const px = pixels(img), N = 32, cube = new Uint8Array(N * N * N * 4); for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) { const s = ((N - 1 - g) * N * N + b * N + r) * 4, d = (b * N * N + g * N + r) * 4; cube[d] = px[s]; cube[d + 1] = px[s + 1]; cube[d + 2] = px[s + 2]; cube[d + 3] = 255 }
    const t = new THREE.Data3DTexture(cube, N, N, N); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapR = t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t }
  const LAYERS = 6
  class Viewer {
    constructor (canvas) {
      const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); r.debug.checkShaderErrors = /[?&]debug/.test(self.location.search); r.setClearColor(new THREE.Color().setRGB(11 / 255, 13 / 255, 16 / 255, THREE.LinearSRGBColorSpace), 1); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false
      this.canvas = canvas; this.camera = new THREE.PerspectiveCamera(58, 1, .05, 140); this.camera.rotation.order = 'YXZ'; this.rooms = {}; this.eye = new THREE.Vector3(); this.yaw = this.pitch = 0; this.spin = [0, 0]; this.fov = this.fovTo = 58; this.split = 1; this.compare = false; this.need = true; this.listen = {}; this.moves = []; this.most = 9
      this.pattern = new THREE.DataArrayTexture(new Uint8Array(F.N * F.N * 4 * LAYERS), F.N, F.N, LAYERS); Object.assign(this.pattern, { colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: Math.min(KE.small ? 4 : 12, r.capabilities.getMaxAnisotropy()) }); this.pattern.needsUpdate = true; this.woven = Array.from({ length: LAYERS }, () => ({ key: '', used: 0 }))
      this.hot = new THREE.Vector2(-9, 0); this.clock = 0
      const [vertex, fragment] = F.shaders(); KE.partMaterial = (own) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vertex, fragmentShader: fragment, uniforms: Object.assign(KE.glsl.shared(), own) })
      canvas.addEventListener('webglcontextrestored', () => { this.need = true })
    }
    on (name, f) { (this.listen[name] = this.listen[name] || []).push(f) }
    tell (name, ...a) { for (const f of this.listen[name] || []) f(...a) }
    size (w, h) { this.w = w; this.h = h; const p = this.ratio = Math.min(this.most, KE.pixelRatio(), Math.max(.8, Math.sqrt(5e6 / (w * h)))); this.renderer.setPixelRatio(p); this.renderer.setSize(w, h, false); this.need = true }
    async shared () {
      if (this.ready) return this.ready
      return (this.ready = (async () => {
        const A = KE.assets, n = KE.textureSize, T = ['oak', 'oak_boards', 'walnut', 'carpet', 'fabric', 'woodwool', 'mineral', 'fibres'], pics = await Promise.all(T.map(t => A.bitmap(`assets/textures/${t}-${n}.webp`, (n > 600 ? 100 : 40) * K)))
        const L = new Uint8Array(n * n * 4 * T.length); for (let i = 0; i < T.length; i++) { L.set(pixels(pics[i], n, n), i * n * n * 4); await A.breathe() }
        const t = new THREE.DataArrayTexture(L, n, n, T.length); Object.assign(t, { colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: Math.min(KE.small ? 4 : 8, this.renderer.capabilities.getMaxAnisotropy()) }); t.needsUpdate = true; U.uTiles.value = t
      })())
    }
    /** loads a room, once */
    async load (name) {
      if (this.rooms[name]) return this.rooms[name]
      const spec = ROOMS[name], A = KE.assets, lite = KE.small ? '-small' : '', white = new THREE.DataTexture(new Uint8Array([255, 0, 0, 255]), 1, 1, THREE.RGBAFormat); white.needsUpdate = true
      const own = { uSurf: { value: null }, uSurfB: { value: null }, uWipe: { value: new THREE.Vector4() }, uPattern: { value: this.pattern }, uStill: { value: V3(spec.still) }, uHot: { value: this.hot }, uAlong: { value: spec.along } }, room = { name, spec, own, scene: new THREE.Scene() }
      const shared = this.shared()
      if (spec.hall) {
        const hall = room.hall = new KE.Hall(undefined, undefined, own), seats = room.seats = new KE.Seats(), atl = ['floor', 'stage', 'wall', 'ceiling', 'audio']
        const [, , data, look, exit, env, high, low, ...rest] = await Promise.all([hall.load(), seats.load(), A.json('assets/scene.json', 76 * K), A.bitmap('assets/textures/look.png', 3 * K), A.bitmap('assets/textures/exit.webp', 3 * K), A.bitmap('assets/light/around.webp', 16 * K), A.bitmap('assets/light/seat-high.webp', 16 * K), A.bitmap('assets/light/seat-low.webp', 5 * K), ...atl.flatMap(a => [A.bitmap(`assets/light/${a}${lite}.webp`, 120 * K), A.bitmap(`assets/light/${a}-lamps.webp`, 40 * K)])]); await shared
        U.uLook.value = table(look); U.uExit.value = texture(exit, { mips: true }); U.uEnv.value = texture(env, { mips: true, repeat: true }); const L = {}; atl.forEach((a, i) => { L[a] = { all: texture(rest[i * 2]), which: texture(rest[i * 2 + 1]) } })
        await hall.build(L); seats.build(data.seats, { SeatHigh: texture(high), SeatLow: texture(low) }); const glow = new KE.Glow(data.led); room.lamps = U.uLamps.value; U.uCeilFront.value = 1; U.uGloss.value = 1; room.scene.add(hall.group, seats.group, glow.mesh); seats.set(1)
      } else {
        const r = KE.ROOMS.ROOMS[name], look = A.bitmap('assets/textures/look-rooms.png', 15 * K), pic = A.bitmap(`assets/textures/${r.picture}.webp`, 14 * K)
        Object.assign(own, { uExit: { value: null }, uLamps: { value: new THREE.Vector4(1, 0, 0, 1) }, uGloss: { value: 1 }, uRoom: { value: 1 }, uSoft: { value: null }, uFocus: { value: new THREE.Vector4(0, 0, 0, 999) }, uOutside: { value: 1 }, uSpotColor: { value: new THREE.Vector3() }, uEnv: { value: null }, uEnvAt: { value: V3(r.shine) }, uBoxA: { value: V3(r.box[0]) }, uBoxB: { value: V3(r.box[1]) }, uView: { value: new THREE.Vector4(...(r.view || [0, 0, 1, 0])) }, uViewY: { value: new THREE.Vector2(...(r.height || [0, 1])) }, uAir: { value: name === 'theatre' ? .2 : 1 }, uLook: { value: null } }, KE.levels.uniforms()); KE.levels.apply(own, KE.levels.of[name], name)
        const hall = room.hall = new KE.Hall(spec.size ? {} : { [name]: r.kb[0] }, ['room', 'clear', ...spec.extra], own), L = { room: null, clear: { all: white, which: white } }
        const [, light, env, soft, lk, pc, ...more] = await Promise.all([hall.load(), A.bitmap(`assets/light/${name}${lite}.webp`, r.kb[1] * K), A.bitmap(`assets/light/${name}-around.webp`, 24 * K), A.bitmap(`assets/light/${name}-soft.webp`, 6 * K), look, pic, ...spec.extra.flatMap(e => [A.packed(`assets/models/vr/${name}-${e}.json`, 20 * K), A.bitmap(`assets/light/vr/${name}-${e}.webp`, 30 * K)])]); await shared
        L.room = { all: texture(light), which: white }; if (spec.wall) L.room = { all: texture(await A.bitmap(`assets/light/${spec.wall}${lite}.webp`, r.kb[1] * K)), which: white, bare: L.room.all }; own.uLook.value = table(lk); own.uExit.value = texture(pc, { mips: true }); own.uEnv.value = texture(env, { mips: true, repeat: true }); own.uSoft.value = texture(soft, { repeat: true }); room.lamps = own.uLamps.value
        spec.extra.forEach((e, i) => {
          L[e] = { all: texture(more[i * 2 + 1]), which: white }; const J = JSON.parse(new TextDecoder().decode(more[i * 2])), I = new THREE.Matrix4()
          for (const m in J) { const g = new THREE.BufferGeometry(), put = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s)); put('position', J[m].p, 3); put('normal', J[m].n, 3); put('uv', J[m].t, 2); put('uv1', J[m].l, 2); g.setIndex(J[m].i); hall.add('New_' + e, name, e, g, m, I) }
          const b = r.box; hall.part('New_' + e).grow = [2, b[0][2], b[1][2]]
        })
        for (const c of KE.ROOMS.CUTS[name] || []) if (/Lid_Slat|Baffle|Disc/.test(c.name)) hall.cut({ ...c, as: FELTS })
        if (name === 'classroom') hall.cut({ name: 'Chairs', from: 'Room', surface: /^Felt_(Cream|Ochre|Mist)$/, a: [65.2, -.31, -19.1], b: [75.1, .95, -8.9], as: { Felt_Cream: 'Chair_A', Felt_Ochre: 'Chair_B', Felt_Mist: 'Chair_C' } })      // the chairs keep their colours when the panels change
        if (spec.size) await KE.VR.own.pieces(room, A); await hall.build(L); room.scene.add(hall.group); if (spec.size) KE.VR.own.start(room)
      }
      for (const p of room.hall.parts) { room.hall.put(p, 0, 0, 0, 1); room.hall.seated(p, 1) }
      if (spec.wall) { room.wall = 0; room.panels = room.hall.match(/^Panel_/).sort((a, b) => a.name < b.name ? -1 : 1); room.cores = KE.ROOMS.cores(room.panels.length); room.scene.add(room.cores); this.shut(room, 0) }
      room.surfaces = Object.keys(KE.surfaces); room.base = KE.surfaceTable().image.data; for (let i = 0; i < room.surfaces.length; i++) room.base.fill(0, i * 16 + 12, i * 16 + 16)
      spec.groups.forEach((g, i) => { for (const [s] of g.surfaces) room.base[room.surfaces.indexOf(s) * 16 + 12] = i + 1 })
      room.looks = [0, 1].map(k => ({ k, now: this.sheet(room), next: this.sheet(room), wipe: new THREE.Vector4(), on: {}, reveal: {}, cloth: U.uCloth.value.clone() })); room.pick = [{}, {}]; room.light = (spec.lights || []).map(l => l[2])
      return (this.rooms[name] = room)
    }
    sheet (room) { const t = new THREE.DataTexture(room.base.slice(), 4, room.surfaces.length, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t }
    /** shows a room that is loaded */
    async show (name) {
      const room = this.rooms[name]; this.room = room; this.hot.y = 0; const [e, t] = room.spec.stand[0]; this.at = 0; this.moves = []; this.eye.set(...e); this.face(e, t); this.fov = this.fovTo = this.wide(); this.need = true
      if (!room.warm) { if (this.renderer.compileAsync) await this.renderer.compileAsync(room.scene, this.camera); room.warm = true }
      this.tell('room', room)
    }
    wide () { return this.w < this.h ? 74 : 58 }
    face (e, t) { const d = [t[0] - e[0], t[1] - e[1], t[2] - e[2]]; this.yaw = Math.atan2(-d[0], -d[2]); this.pitch = Math.atan2(d[1], Math.hypot(d[0], d[2])) }
    /** gives a carpet a layer of its own; the one that was used longest ago makes room */
    weave (design, way, size) {
      const key = `${design} ${way} ${size}`, W = this.woven; let i = W.findIndex(w => w.key === key)
      if (i < 0) { i = W.reduce((a, w, j) => w.used < W[a].used ? j : a, 0); W[i] = { key, used: 0, T: F.weave(this.pattern.image.data, i * F.N * F.N * 4, design, way, size) }; if (this.started) this.pattern.addLayerUpdate(i); this.pattern.needsUpdate = true }
      W[i].used = ++this.clock; return [i, W[i].T]
    }
    /** what a choice writes into the table. choice: { p: product, f: finish, size } */
    write (room, data, group, choice) {
      const N = room.surfaces; for (const [s, which, shade = 1] of group.surfaces) {
        const i = N.indexOf(s) * 16; let r; if (YARNS.has(choice.p)) { const [l, T] = this.weave(choice.p, choice.f, choice.size || 1); const y = room.spec.yarn || .74; r = { c: [y, y, y], tile: -1, rough: .97, spec: 0, kind: 21, a: l, b: T, keep: 0, cloth: choice.p === 'velour' ? .1 : .05 } } else r = F.row(choice.p, choice.f, which); if (!r) continue
        if (shade < 1) r.c = r.c.map(v => v * shade)
        data.set([r.c[0], r.c[1], r.c[2], r.tile, r.rough, r.spec, 0, r.kind, 0, 0, 0, r.cloth], i); data[i + 13] = r.a; data[i + 14] = r.b; data[i + 15] = r.keep
      }
    }
    /** changes one material, or several at once. k: which of the two looks. from: the point the change spreads from */
    set (k, choices, quick, from) {
      const room = this.room, L = room.looks[k]; this.finishSweep(L); const data = L.next.image.data; data.set(L.now.image.data)
      for (const id in choices) {
        const g = room.spec.groups.find(q => q.id === id), c = choices[id]; if (!g) continue; room.pick[k][id] = { ...c }; this.write(room, data, g, c)
        if (g.seats) { const q = F.lin(F.EXTRA.seats.finishes.find(f => f[0] === c.f)[2]); this.ease(quick ? 0 : .9, ((a, b) => t => { L.cloth.lerpVectors(a, b, smooth(t)) })(L.cloth.clone(), new THREE.Vector3(...q).multiplyScalar(13.2))) }
        if (g.pieces) this.pieces(room, L, g, c.p, quick); if (room.spec.size && id === 'ceiling') { room.hall.use(L.k); KE.VR.own.lamps(room, c.p) }
      }
      L.next.needsUpdate = true; if (quick) { L.now.image.data.set(data); L.now.needsUpdate = true; L.wipe.w = 0; this.need = true; return }
      const at = from || this.ahead(), b = room.spec.box || KE.ROOMS.ROOMS[room.name].box, far = Math.max(...[0, 1].flatMap(i => [0, 1].flatMap(j => [0, 1].map(l => at.distanceTo(new THREE.Vector3(b[i][0], b[j][1], b[l][2])))))) + .8
      L.wipe.set(at.x, at.y, at.z, .001); L.sweep = this.ease(clamp(.55 + far * .055, .8, 1.7), t => { L.wipe.w = .001 + far * Math.pow(t, 1.35) }, () => this.finishSweep(L))
    }
    finishSweep (L) { if (L.sweep) { this.moves = this.moves.filter(m => m !== L.sweep); L.sweep = null } if (L.wipe.w > 0) { L.now.image.data.set(L.next.image.data); L.now.needsUpdate = true; L.wipe.w = 0; this.need = true } }
    /** the pieces of the ceiling: the old ones go, the new ones come along the room */
    pieces (room, L, g, product, quick) {
      const want = {}; for (const p in g.pieces) want[g.pieces[p].source] = want[g.pieces[p].source] || p === product; const hall = room.hall
      for (const p of new Set(Object.values(g.pieces).map(String))) {
        const re = Object.values(g.pieces).find(q => String(q) === p), on = want[re.source] ? 1 : 0, parts = hall.match(re), was = L.reveal[p] ?? -1; if (was === on) continue; L.reveal[p] = on
        const put = (t) => { hall.use(L.k); parts.forEach((q, i) => hall.put(q, 0, 0, 0, t <= 0 ? 0 : t >= 1 ? 1 : /^New/.test(q.name) ? t : clamp(t * 1.8 - .8 * i / parts.length))) }
        if (quick || was < 0) put(on); else this.ease(on ? 1.25 : .7, t => put(on ? smooth(clamp(t * 1.4 - .4)) : 1 - smooth(t)))
      }
    }
    ahead () { const d = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch) - .25, -Math.cos(this.yaw) * Math.cos(this.pitch)); return this.eye.clone().addScaledVector(d, 3) }
    /** a movement that runs by itself. Returns it, so that it can be stopped */
    ease (time, f, end) { if (!time || KE.reduced) { f(1); if (end) end(); this.need = true; return null } const m = { t: 0, time, f, end }; this.moves.push(m); this.need = true; return m }
    copy (from, to) { const r = this.room, a = r.looks[from], b = r.looks[to]; this.finishSweep(a); this.finishSweep(b); b.now.image.data.set(a.now.image.data); b.now.needsUpdate = true; b.cloth.copy(a.cloth); r.pick[to] = JSON.parse(JSON.stringify(r.pick[from])); for (const g of r.spec.groups) if (g.pieces) this.pieces(r, b, g, r.pick[to][g.id].p, true); this.need = true }
    /** walks to another place in the room */
    go (i) {
      const [e, t] = this.room.spec.stand[i]; if (this.walk) this.moves = this.moves.filter(m => m !== this.walk); this.at = i; const from = this.eye.clone(), to = V3(e), y0 = this.yaw, p0 = this.pitch; this.face(e, t); let y1 = this.yaw; const p1 = this.pitch; this.yaw = y0; this.pitch = p0; while (y1 - y0 > Math.PI) y1 -= 2 * Math.PI; while (y1 - y0 < -Math.PI) y1 += 2 * Math.PI
      this.spin = [0, 0]; this.walk = this.ease(clamp(.9 + from.distanceTo(to) * .16, 1.1, 2.6), k => { const s = smoother(k); this.eye.lerpVectors(from, to, s); this.yaw = lerp(y0, y1, s); this.pitch = lerp(p0, p1, s) }, () => { this.walk = null; this.tell('arrive', i) }); this.tell('go', i)
    }
    turn (dx, dy) { if (this.walk) { this.moves = this.moves.filter(m => m !== this.walk); this.walk = null } const k = this.fov * D / this.h; this.yaw += dx * k; this.pitch = clamp(this.pitch + dy * k, -1.25, 1.25); this.need = true }
    /** moves the middle of the picture aside, so that the panel does not cover it */
    aside (x, y, quick) { const a = this.shift || (quick = true, [0, 0]), b = [Math.round(x), Math.round(y)]; if (this.shift && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 2) return; this.ease(quick ? 0 : .7, t => { this.shift = [lerp(a[0], b[0], smoother(t)), lerp(a[1], b[1], smoother(t))] }) }
    zoom (by) { this.fovTo = clamp(this.fovTo * by, 26, this.wide() + 14); this.need = true }
    /** what stands at a point of the picture: the number of its group, 0 for nothing that can be changed */
    under (x, y) {
      const r = this.renderer, c = this.camera, room = this.room, raw = room.own.uRaw || U.uRaw, t = this.point = this.point || new THREE.WebGLRenderTarget(1, 1), px = new Uint8Array(4), k = this.compare && x > this.split * this.w ? 1 : 0, before = raw.value
      this.look(k); c.setViewOffset(this.w, this.h, x, y, 1, 1); raw.value = U.uRaw.value = 2; const clear = room.hall.batches.clear; if (clear) clear.mesh.visible = false; r.setRenderTarget(t); r.clear(); r.render(room.scene, c); r.readRenderTargetPixels(t, 0, 0, 1, 1, px); r.setRenderTarget(null); if (clear) clear.mesh.visible = true; raw.value = before; U.uRaw.value = 0; c.clearViewOffset(); this.need = true
      return { group: px[0] === 9 ? room.spec.groups.find(g => g.seats) : room.spec.groups[px[0] - 1], side: k }
    }
    glow (id) { const i = this.room.spec.groups.findIndex(g => g.id === id); this.hot.x = i + 1; this.ease(1.1, t => { this.hot.y = .55 * Math.sin(Math.PI * Math.min(1, t * 1.02)) * (1 - .3 * t) }, () => { this.hot.y = 0 }) }
    /** the movable wall of the office: v from 0, in its pocket, to 1, closed */
    shut (room, v) { const { hall, panels, cores } = room, n = panels.length, on = v > .0005; room.wall = v; cores.visible = on; panels.forEach((p, i) => { const x = KE.ROOMS.along(v, i, n); hall.put(p, x, 0, 0, on ? 1 : 0); cores.material.uniforms.uX.value[i] = x }); for (const p of hall.parts) hall.seated(p, panels.includes(p) ? 1 : smooth(v)); this.need = true }
    /** the scene settings of one room (js/scene.js). The hall and its seats share one set of values, every other room has its own */
    tune (name, values) { KE.levels.of[name] = values; KE.levels.apply(name === 'auditorium' ? U : this.rooms[name] && this.rooms[name].own, values, name); this.need = true }
    look (k) { const room = this.room, L = room.looks[k], o = room.own; o.uSurf.value = L.now; o.uSurfB.value = L.next; o.uWipe.value = L.wipe; room.hall.use(k); room.hall.flush(); U.uCloth.value = L.cloth }
    draw () {
      const room = this.room, r = this.renderer, c = this.camera, W = this.w, H = this.h; c.fov = this.fov; c.aspect = W / H; if (this.shift) c.setViewOffset(W, H, this.shift[0], this.shift[1], W, H); c.position.copy(this.eye); c.rotation.set(this.pitch, this.yaw, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); U.uEye.value.copy(this.eye)
      const lamps = room.lamps; (room.spec.lights || []).forEach((l, i) => { lamps.setComponent(l[1], room.light[i]) }); if (room.seats) room.seats.relight(lamps); if (!room.seats && room.spec.lights) lamps.w = room.light[1] * Math.max(.02, room.light[0])
      r.setViewport(0, 0, W, H); r.setScissorTest(false); r.clear()
      if (!this.compare) { this.look(0); r.render(room.scene, c); return }
      const x = Math.round(clamp(this.split) * W); r.setScissorTest(true); if (x > 0) { r.setScissor(0, 0, x, H); this.look(0); r.render(room.scene, c) } if (x < W) { r.setScissor(x, 0, W - x, H); this.look(1); r.render(room.scene, c) } r.setScissorTest(false)
    }
    /** one step in time. Draws only when something has changed */
    frame (dt) {
      if (!this.room) return false; dt = Math.min(dt, .05)
      for (const m of [...this.moves]) { m.t += dt / m.time; m.f(clamp(m.t)); if (m.t >= 1) { this.moves = this.moves.filter(q => q !== m); if (m.end) m.end() } this.need = true }
      if (Math.abs(this.spin[0]) + Math.abs(this.spin[1]) > .4) { this.turn(this.spin[0] * dt, this.spin[1] * dt); const f = Math.exp(-dt * 5.2); this.spin[0] *= f; this.spin[1] *= f }
      if (Math.abs(this.fovTo - this.fov) > .02) { this.fov += (this.fovTo - this.fov) * (1 - Math.exp(-dt * 9)); this.need = true }
      if (!this.need) return false
      this.need = false; const t = performance.now(); this.draw(); this.started = true; this.measure(t, dt); this.tell('frame'); return true
    }
    /** a device that cannot keep up gets a few pixels less */
    measure (t, dt) { const m = this.times = this.times || []; if (dt >= .05) return; m.push(dt); if (m.length < 40) return; const mid = m.sort((a, b) => a - b)[20]; this.times = null; if (mid > .027 && this.ratio > .85) { this.most = Math.max(.8, this.ratio * .85); this.size(this.w, this.h) } }
    /** where a point of the room stands on the screen */
    place (p) { const v = this.spot = this.spot || new THREE.Vector3(); v.set(...p).project(this.camera); return v.z < 1 && v.z > -1 ? [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h] : null }
  }
  const YARNS = new Set(['linen', 'strata', 'herring', 'arcs', 'velour', 'facet', 'drift', 'grid'])
  KE.VR = { Viewer, ROOMS, YARNS }
})()

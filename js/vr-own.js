/* VR page: "Your Room". One room that takes the length, width and height of the visitor's own. It was built and lit once (blender/web/rooms/own.py) in a middle size;
   here it is stretched between fixed lines, so that the table, the plants, the door and the shadows below them keep their shape. The covering of the feature wall,
   the hanging ceilings and the bars of the window are made new for every size, with real panel widths and distances. */
(function () {
  'use strict'
  const V = ECO.VR, { ROOMS } = V, { clamp } = ECO, BASE = [5.2, 4.8, 2.8]
  // the lines in the middle size, metres. x: along the room, y: from the window to the feature wall, z: up. Between some of them the room stretches
  const X = [-2.6, -1.9, 1.9, 2.6], Y = [-2.4, -1.6, -1.15, 1.05, 1.25, 2.4], Z = [0, 2.25, 2.65, 2.8]
  const LIMIT = [[4, 12], [4.3, 10], [2.5, 4.5]]
  const DROP = { 'felt-baffle': .33, 'slatted-timber': .085, default: .024 }          // how far each ceiling hangs, and the lamps with it
  /** the same lines for a given size */
  const lines = ([L, W, H]) => { const d = (L - BASE[0]) / 2, w = W - BASE[1], b = Math.max(-.15, w / 2), f = w - b, h = H - BASE[2]; return { d, b, f, h, X: [X[0] - d, X[1] - d, -1.25, 1.25, X[2] + d, X[3] + d], Y: [Y[0] - f, Y[1] - f, Y[2], Y[3], Y[4] + b, Y[5] + b], Z: [0, 2.25, 2.65 + h, 2.8 + h] } }
  const FROM = lines(BASE), move = (v, a, b) => { const n = a.length - 1; if (v <= a[0]) return b[0] + v - a[0]; for (let i = 0; i < n; i++) if (v <= a[i + 1]) return b[i] + (v - a[i]) / (a[i + 1] - a[i]) * (b[i + 1] - b[i]); return b[n] + v - a[n] }

  ROOMS.own = { title: 'Your Room', still: [.847, .831, .784], along: 1, extra: [], size: [...BASE], limit: LIMIT, yarn: .74, table: [-1.05, 1.05, -.41, .51, .85], box: [[0, 0, 0], [0, 0, 0]], stand: [0, 1, 2, 3].map(() => [[0, 1.6, 0], [0, 1.2, 0]]),
    groups: [
      { id: 'floor', name: 'Floor', surfaces: [['Carpet_Office', 0]], from: ['carpets', 'laminate-floor'] },
      { id: 'walls', name: 'Feature wall', from: ['fabric-panel', 'felt-panel', 'slatted-timber', 'grooved-timber', 'perforated-timber', 'woodwool-board'], pieces: { 'fabric-panel': /^New_panels/, 'felt-panel': /^New_panels/, 'grooved-timber': /^New_panels/, 'perforated-timber': /^New_panels/, 'woodwool-board': /^New_panels/, 'slatted-timber': /^New_battens/ }, surfaces: [['Top_A', 0], ['Top_B', 1], ['Top_C', 2], ['Chair_A', 0], ['Chair_B', 0, .5]] },
      { id: 'ceiling', name: 'Ceiling', from: ['mineral-tile', 'felt-baffle', 'slatted-timber', 'woodwool-board', 'metal-tile'], pieces: { 'mineral-tile': /^New_tiles/, 'metal-tile': /^New_tiles/, 'woodwool-board': /^New_tiles/, 'felt-baffle': /^New_baffles/, 'slatted-timber': /^New_slats/ }, surfaces: [['Top_New', 0], ['Top_New_B', 1], ['Top_D', 0], ['Top_Timber', 0, .45]] },
      { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] }],
    looks: [['Calm', { floor: 'linen sand', walls: 'felt-panel mist', ceiling: 'mineral-tile white', paint: 'paint chalk' }], ['Boardroom', { floor: 'arcs petrol', walls: 'slatted-timber walnut', ceiling: 'felt-baffle graphite', paint: 'paint linen' }], ['Warm', { floor: 'laminate-floor oak', walls: 'fabric-panel sand', ceiling: 'slatted-timber oak', paint: 'paint chalk' }]] }
  ECO.ROOMS.ROOMS.own = { kb: [0, 90], box: [[-2.6, 0, -2.4], [2.6, 2.8, 2.4]], shine: [0, 1.45, 0], picture: 'trees', view: [13.6, -21, 42, 1], height: [-3.3, 13.4] }

  const own = V.own = {
    /** puts the pieces of the file into the hall, and a place for each covering */
    async pieces (room, assets) {
      const hall = room.hall, J = JSON.parse(new TextDecoder().decode(await assets.packed('assets/models/vr/own.json', 60 * 1024))), I = new THREE.Matrix4()
      const add = (name, atlas, m, q) => { const g = new THREE.BufferGeometry(), put = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s)); put('position', q.p, 3); put('normal', q.n, 3); put('uv', q.t, 2); put('uv1', q.l, 2); g.setIndex(q.i); hall.add(name, 'own', atlas, g, m, I) }
      for (const part in J) for (const m in J[part]) add(part, /_Clear$/.test(part) ? 'clear' : 'room', m, J[part][m])
      for (const n of ['New_panels', 'New_battens', 'New_tiles', 'New_baffles', 'New_slats', 'Frame']) add(n, 'room', 'Black_Matt', { p: [0, -9, 0, 0, -9, 0, 0, -9, 0], n: [0, 1, 0, 0, 1, 0, 0, 1, 0], t: [0, 0, 0, 0, 0, 0], l: [0, 0, 0, 0, 0, 0], i: [0, 1, 2] })
      // where the light of the feature wall and of the ceiling lies in the picture of the light
      const flat = (q, ok) => { const P = []; for (let i = 0; i < q.p.length / 3; i++) if (ok(q.p[i * 3], q.p[i * 3 + 1], q.p[i * 3 + 2], q.n[i * 3], q.n[i * 3 + 1], q.n[i * 3 + 2])) P.push([q.p[i * 3], ok.up ? q.p[i * 3 + 2] : q.p[i * 3 + 1], q.l[i * 2], q.l[i * 2 + 1]]); const [a] = P, b = P.find(p => Math.abs(p[0] - a[0]) > .5 && Math.abs(p[1] - a[1]) < 1e-3), c = P.find(p => Math.abs(p[1] - a[1]) > .2 && Math.abs(p[0] - a[0]) < 1e-3); return (u, v) => { const s = (u - a[0]) / (b[0] - a[0]), t = (v - a[1]) / (c[1] - a[1]); return [a[2] + (b[2] - a[2]) * s + (c[2] - a[2]) * t, a[3] + (b[3] - a[3]) * s + (c[3] - a[3]) * t] } }
      const wall = (x, y, z, a, b, c) => c > .9 && Math.abs(z + 2.4) < .002, top = (x, y, z, a, b) => b < -.9 && Math.abs(y - 2.8) < .002; top.up = true; own.wall = flat(J.Shell.Paint_White, wall); own.top = flat(J.Shell.Paint_White, top)
    },
    /** once, when the hall is built */
    start (room) {
      const { hall } = room; room.own_ = {}; for (const k of ['room', 'clear']) { const g = hall.batches[k].geometry; room.own_[k] = { g, P: g.attributes.position.array.slice() } }
      room.names = hall.parts.map(p => p.name); const mesh = room.made = new THREE.Mesh(new THREE.BufferGeometry(), hall.batches.room.material); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; hall.group.add(mesh); own.fit(room, room.spec.size)
    },
    /** the room in another size, metres: length, width, height. eye: the visitor, who keeps the place in the room */
    fit (room, size, eye) {
      const S = size.map((v, i) => clamp(v, ...LIMIT[i])), was = room.lines || FROM, N = lines(S), { spec, own: U } = room; spec.size = S; room.lines = N
      const kind = room.names.map(n => ({ Mid: 0, Mid_Clear: 0, Right: 1, Right_Clear: 1, BackRight: 2, BackLeft: 3 }[n] ?? 9))
      for (const k in room.own_) {
        const { g, P } = room.own_[k], Q = g.attributes.position.array, A = g.attributes.aId.array
        for (let i = 0; i < P.length; i += 3) {
          const w = kind[Math.round(A[i])], x = P[i], y = P[i + 1], z = P[i + 2]
          if (w === 9) { Q[i] = move(x, FROM.X, N.X); Q[i + 1] = move(y, FROM.Z, N.Z); Q[i + 2] = -move(-z, FROM.Y, N.Y) } else { Q[i] = x + (w === 1 || w === 2 ? N.d : w === 3 ? -N.d : 0); Q[i + 2] = z - (w > 1 ? N.b : 0) }
        }
        g.attributes.position.needsUpdate = true
      }
      own.make(room, S, N); const [L, , H] = S, back = -N.Y[5], front = -N.Y[0], l = L / 2; spec.box = [[-l, 0, back], [l, H, front]]; U.uBoxA.value.set(-l, 0, back); U.uBoxB.value.set(l, H, front)
      const place = (i, e, t) => { spec.stand[i][0] = e; spec.stand[i][1] = t }; const look = Math.min(1.35, 1.1 + H * .04)
      place(0, [-l + .45, 1.6, back + .85], [.55 + l * .1, look - .22, front - 1.0]); place(1, [l - .5, 1.6, front - .5], [-l * .45, look, back]); place(2, [0, 1.6, front - .35], [0, look, back]); place(3, [-l + .4, 1.6, front - .45], [l * .75, look - .1, back + .6])
      if (eye) eye.set(move(move(eye.x, was.X, FROM.X), FROM.X, N.X), eye.y, -move(move(-eye.z, was.Y, FROM.Y), FROM.Y, N.Y))
      return S
    },
    /** how much of a material the room takes, square metres */
    area (room, id) { const [L, W, H] = room.spec.size; return { floor: L * W, ceiling: L * W, walls: L * H }[id] || 0 },
    /** what is made new for every size */
    make (room, [L, W, H], N) {
      const P = [], T = [], B = [], G = [], A = [], I = [], { hall } = room, part = (n) => hall.part(n).index, surf = (n) => ECO.surfaces[n].id
      const wall = (x, y) => own.wall(clamp(move(x, N.X, FROM.X), -2.59, 2.59), clamp(move(y, N.Z, FROM.Z), .01, 2.79)), top = (x, z) => own.top(clamp(move(x, N.X, FROM.X), -2.59, 2.59), clamp(-move(-z, N.Y, FROM.Y), -2.39, 2.39))
      /** a block from a to b. faces: which of its sides, each with its surface; light: where its light comes from; c: a small slope at the edges of the front */
      const side = (p, n, s, q, light) => { const k = P.length / 3; for (const [x, y, z] of p) { P.push(x, y, z); T.push(n[0] * 127, n[1] * 127, n[2] * 127, 0); G.push(0, 0); B.push(...light(x, y, z)); A.push(q, s, .5) } I.push(k, k + 1, k + 2, k, k + 2, k + 3) }
      const block = (a, b, q, s, light, skip = '', edge = s) => {
        const [x0, y0, z0] = a, [x1, y1, z1] = b
        if (!skip.includes('f')) side([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], s.f ?? s, q, light); if (!skip.includes('b')) side([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], s.b ?? s, q, light)
        if (!skip.includes('r')) side([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], edge, q, light); if (!skip.includes('l')) side([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], edge, q, light)
        if (!skip.includes('d')) side([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], s, q, light); if (!skip.includes('u')) side([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], s, q, light)
      }
      const l = L / 2, back = -N.Y[5], front = -N.Y[0], onWall = (x, y) => wall(x, y), onTop = (x, y, z) => top(x, z)
      // the feature wall: panels of about 1.2 metres, in two rows where the room is high, or battens of 45 mm with 25 mm between them
      const x0 = -l + .06, x1 = l - .06, y0 = .085, y1 = H - .05, n = Math.max(2, Math.round((x1 - x0) / 1.2)), rows = y1 - y0 > 3 ? 2 : 1, w = (x1 - x0) / n, h = (y1 - y0) / rows, order = ['Top_A', 'Top_A', 'Top_B', 'Top_A', 'Top_C', 'Top_A', 'Top_B'], q = part('New_panels'), e = .006, d = .042, c = .007
      side([[x0 - .02, y0, back + .004], [x1 + .02, y0, back + .004], [x1 + .02, y1, back + .004], [x0 - .02, y1, back + .004]], [0, 0, 1], surf('Top_Void'), q, onWall)
      for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
        const s = surf(order[(i + r * 3) % 7]), a = x0 + i * w + e, b = a + w - 2 * e, u = y0 + r * h + e, v = u + h - 2 * e, z = back + d, g = z - c, k = .7071
        side([[a + c, u + c, z], [b - c, u + c, z], [b - c, v - c, z], [a + c, v - c, z]], [0, 0, 1], s, q, onWall); side([[a, u, g], [a + c, u + c, z], [a + c, v - c, z], [a, v, g]], [-k, 0, k], s, q, onWall); side([[b - c, u + c, z], [b, u, g], [b, v, g], [b - c, v - c, z]], [k, 0, k], s, q, onWall)
        side([[a + c, v - c, z], [b - c, v - c, z], [b, v, g], [a, v, g]], [0, k, k], s, q, onWall); side([[a, u, g], [b, u, g], [b - c, u + c, z], [a + c, u + c, z]], [0, -k, k], s, q, onWall); block([a, u, back + .005], [b, v, g], q, s, onWall, 'fb')
      }
      const m = part('New_battens'), step = (x1 - x0) / Math.round((x1 - x0) / .07); side([[x0, .075, back + .006], [x1, .075, back + .006], [x1, H - .03, back + .006], [x0, H - .03, back + .006]], [0, 0, 1], surf('Top_Void'), m, onWall)
      for (let x = x0; x < x1 - .02; x += step) block([x, .075, back + .007], [x + step * .64, H - .03, back + .05], m, surf('Chair_A'), onWall, 'bud', surf('Chair_B'))
      // the ceilings
      const t = part('New_tiles'), y = H - .022, xs = N.X.map(v => clamp(v, -l + .004, l - .004)), zs = N.Y.map(v => -v).reverse(); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) side([[xs[i], y, zs[j]], [xs[i + 1], y, zs[j]], [xs[i + 1], y, zs[j + 1]], [xs[i], y, zs[j + 1]]], [0, -1, 0], surf('Top_New'), t, onTop)
      const cut = zs.map((v, i) => i === 0 ? v + .22 : i === 5 ? v - .22 : v).filter((v, i, a) => !i || v > a[i - 1] + .01), run = (a, b, y0, y1, q, s, edge) => { for (let j = 0; j < cut.length - 1; j++) block([a, y0, cut[j]], [b, y1, cut[j + 1]], q, s, onTop, (j ? 'b' : '') + (j < cut.length - 2 ? 'f' : ''), edge) }
      const f = part('New_baffles'), nb = Math.round((L - .5) / .4), pb = (L - .5) / nb; for (let i = 0; i <= nb; i++) { const x = -l + .25 + i * pb; run(x - .02, x + .02, H - .31, H - .05, f, surf(i % 3 === 1 ? 'Top_New_B' : 'Top_New')) }
      const s = part('New_slats'), ns = Math.round(L / .11), ps = L / ns, far = cut[cut.length - 1] + .2, near = cut[0] - .2; cut[0] = near; cut[cut.length - 1] = far
      side([[-l, H - .012, back], [l, H - .012, back], [l, H - .012, front], [-l, H - .012, front]], [0, -1, 0], surf('Top_Void'), s, onTop); for (let i = 0; i < ns; i++) { const x = -l + (i + .5) * ps; run(x - .0225, x + .0225, H - .08, H - .015, s, surf('Top_D'), surf('Top_Timber')) }
      // the bars of the window, about every 1.25 metres
      const o = part('Frame'), wide = L - .3, nf = Math.max(2, Math.round(wide / 1.25)), dark = own.wall(0, .02); for (let i = 1; i < nf; i++) { const x = -wide / 2 + i * wide / nf; block([x - .022, .05, front - .015], [x + .022, 2.215, front + .10], o, surf('Black_Matt'), () => dark, 'ud') }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(T), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(G), 2)); g.setAttribute('uv1', new THREE.BufferAttribute(new Float32Array(B), 2)); g.setAttribute('aId', new THREE.BufferAttribute(new Float32Array(A), 3)); g.setIndex(I); room.made.geometry.dispose(); room.made.geometry = g
    },
    /** the lamps hang as low as the ceiling does */
    lamps (room, product) { const p = room.hall.part('Lamp'); room.hall.put(p, 0, -(DROP[product] || DROP.default), 0, 1) }
  }
})()

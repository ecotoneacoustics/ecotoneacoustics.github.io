/* The stories of the components, and the clocks of the three rooms: 1 auditorium and mini theatre, 2 office, 3 classroom.
   Each walk has a clock of its own (walk time: 1 = one step of scrolling). At some places the walk stops and one component is told: there is one annotation for each of them, never more.
   ECO.film(t, reel) turns walk time into film time, which is walk time and all the stories told before. So a story can get longer or shorter here and everything after it moves along.

   A story: id, reel = its room, at = walk time where the walk stops, beats = its steps. A beat is one picture:
     long   its length on the clock. The camera needs GO of it to get there, for the rest the words stay on screen
     eye, to, fov   where the camera stands and what it looks at (metres). The words stand on one side, so the picture is moved to the other one by itself
     side   where the words stand, point = where the thin line ends (else it is "to")
     box    the component: everything outside this box gets darker. dim = how much of that (0 to 1)
     go     more time for the camera than GO, via = places it passes on the way there
     easy   still more time for the camera where it has to turn around far, so it does so calmly. It is added to long and to go, and everything that happens in this step waits for it
     shot   a picture without words
     back   (on the story) time for the camera to get from the last step back to the walk
     tall   other values for upright screens
   Stories without a camera belong to the walk itself (walk: true, from and to in walk time).

   inside: what opens when somebody clicks the annotation (js/legend.js). num = numbers of the picture then (js/film.js), parts = one for each line of the list in the annotation:
     eye, to, fov, tall   where the camera goes; without them it stays where the part before it was
     box (of inside)   the piece that opens: everything around it gets darker
     mark   where the small number stands, num = numbers of the picture that are different for this part
   The words are in index.html (li data-beat), the drawing on the page is in js/annotation.js, what moves in the building is in js/reels/. */
(function () {
  'use strict'
  const P = (s, y, h) => [28.36 + s, h, -8.58 - y], T = (x, y, z) => [44.66 + x, z - .3, -11.48 - y], O = (x, y, z) => [53.38 + y, z - .3, -28.08 + x], C = (x, y, z) => [75.375 - x, z - .3, -19.3 + y]
  ECO.PLACES = { passage: P, theatre: T, office: O, classroom: C }
  const box = (a, b) => [[0, 1, 2].map(i => (a[i] + b[i]) / 2), [0, 1, 2].map(i => Math.abs(a[i] - b[i]) / 2)]
  const ARRAY = box([5.1, 4.9, -10.1], [6.2, 7.1, -9]), CEILING = box([-3, 5.6, -13], [28, 12, 9]), WALL = box([27.2, 0, -7.4], [28.2, 12, 9]), ROWS = box([-2, 0, -6.5], [27.4, 6.2, 9])
  const T_WALL = box(T(3.1, 7.9, -.1), T(3.4, 0, 3)), T_CEILING = box(T(-2.4, 7, 2.6), T(2.4, .6, 3.2)), T_SEATS = box(T(-2.6, 5.4, -.1), T(2.6, .6, 1.45))
  const O_GLASS = box(O(-.2, 7.2, 0), O(5.4, 9.7, 3)), O_CEILING = box(O(.3, .2, 2.85), O(10.6, 7.3, 3.5)), O_FELT = box(O(10.7, .3, .1), O(11.1, 7.5, 2.9)), O_SLATS = box(O(5.1, 7.3, .2), O(11, 7.6, 3))
  const C_DISCS = box(C(.8, 1.2, 3.1), C(10, 9.4, 3.7)), C_FELT = box(C(-.2, .2, .7), C(.15, 9.6, 3)), C_FLOOR = box(C(0, 0, -.1), C(10.4, 10.6, .06)), C_SLATS = box(C(.2, 10.4, 0), C(10.4, 10.7, 3.6))
  const GO = .42
  const STORIES = ECO.STORIES = [
    // ---- the hall. The sound starts at the loudspeakers and is on its way while the other parts are told
    { id: 'hall-speakers', reel: 1, at: 8.6, beats: [
      { long: 1.15, easy: .2, eye: [9.6, 3.9, -3.4], to: [6.2, 5.3, -9.2], fov: 46, side: 'left', point: [5.75, 6.0, -9.3], box: ARRAY, dim: .75 },
      { shot: true, long: 1.35, go: .8, easy: .35, via: [{ eye: [8.6, 5.4, -7.6], to: [9.6, 4.2, -2.6], fov: 54 }], eye: [6.9, 6.6, -10.2], to: [15.6, 2.5, .2], fov: 60, side: 'left', sx: 0, box: ARRAY, dim: 0, tall: { to: [12.6, 2.6, .2] } }
    ], inside: { num: { hold: .4, spot: 1.5, sxx: 6.0, syy: 4.5, szz: -6.7, spotSize: 2.4, sound: 1, reach: 3.4, gap: .3, calm: 1, echoes: 0, paths: 0, g1: 1, g2: 0, g3: 0 }, parts: [
      { eye: [7.7, 5.5, -7.0], to: [5.7, 5.95, -9.5], fov: 42, mark: [5.86, 5.6, -9.26] },
      { eye: [8.3, 6.7, -10.4], to: [15.8, 2.3, .4], fov: 60, mark: [13.6, 3.25, 2.6], num: { hold: 0, spot: 0, gap: 1, reach: 38, paths: 1, g2: 1 }, tall: { to: [13.2, 2.6, .4] } },
      { eye: [20.6, 5.9, 4.7], to: [11.2, 4.6, -9], fov: 60, mark: [7.34, 7.3, -7.07], num: { hold: 0, spot: 0, gap: 1, reach: 90, paths: .8, g2: 1, g3: 1, echoes: 1 } }
    ] } },
    { id: 'hall-ceiling', reel: 1, at: 8.6, beats: [
      { long: 1.45, go: .7, easy: .35, eye: [8.5, 2.6, -9.0], to: [15.5, 7.2, -1.5], fov: 56, side: 'left', point: [14.6, 7.0, -2.6], box: CEILING }
    ], inside: { num: { hold: .5, house: .34, ceilLamps: 1, sound: 0, reach: 90, gap: 1, calm: 1, echoes: 0, paths: 0, g1: 1, g2: .4, g3: 0, open: 0, finLight: 0 }, parts: [
      { eye: [10.2, 3.6, -7.0], to: [16.0, 7.1, -1.4], fov: 58, mark: [14.6, 7.0, -2.6], num: { sound: 1, echoes: 1, paths: .7 } },
      { eye: [14.0, 5.3, -3.6], to: [16.2, 7.15, -1.3], fov: 48, mark: [16.0, 6.55, -1.5], num: { open: 1, finLight: .3 } },
      { mark: [17.4, 7.35, -1.0], num: { open: 1, finLight: .3 } }
    ] } },
    { id: 'hall-walls', reel: 1, at: 8.6, beats: [
      { long: 1.25, easy: .1, eye: [17.5, 3.6, -7.6], to: [27.4, 3.9, -2.6], fov: 50, side: 'left', point: [27.8, 3.5, -4.0], box: WALL }
    ], inside: { box: box([26.5, 0, -4.62], [28, 5.2, -3.45]), num: { hold: 1, bay: 1, soak: 1, sound: 0, spot: .6, sxx: 24.4, syy: 4.6, szz: -7.2, spotSize: 3.6, wallLamps: .9, house: .42 }, parts: [
      { eye: [24.6, 4.2, -7.9], to: [27.2, 2.4, -4.0], fov: 40, mark: [26.84, 2.95, -4.3], tall: { fov: 58 } },
      { mark: [27.36, 3.42, -4.25] }, { mark: [27.94, 3.0, -4.5] }
    ] } },
    { id: 'hall-seats', reel: 1, at: 8.6, beats: [
      { long: 1.5, go: .7, easy: .45, via: [{ eye: [10.4, 3.7, -8.2], to: [17.6, 2.3, -1.2], fov: 54 }], eye: [3.6, 3.0, -6.4], to: [9.5, 1.8, 1.5], fov: 50, side: 'left', point: [9.0, 2.2, .2], box: ROWS }
    ], inside: { num: { hold: .6, sound: 0, house: .7 }, parts: [
      { eye: [2.6, 1.9, -3.4], to: [3.6, 1.25, -1.4], fov: 40, mark: [3.35, 1.42, -1.55] }, { mark: [3.55, .98, -1.95] },
      { eye: [4.4, 3.5, -7.4], to: [9.9, 2.0, 1.5], fov: 52, mark: [9.0, 2.2, .2] }
    ] } },
    { id: 'hall-floor', reel: 1, at: 8.6, back: .3, beats: [
      { long: 1.15, eye: [1.5, 1.6, -5.9], to: [2.7, .1, -4.5], fov: 44, side: 'left', point: [2.9, 0, -5.0], tall: { point: [2.75, 0, -4.6] } }
    ], inside: { num: { peel: 1, sound: 0, spot: .7, sxx: 2.7, syy: 3.4, szz: -5.9, spotSize: 2.6 }, parts: [
      { eye: [1.35, 1.35, -6.6], to: [2.95, .22, -5.0], fov: 44, mark: [2.7, .24, -5.2], tall: { sy: -.31, fov: 60 } }, { mark: [2.75, .1, -5.6] }, { mark: [3.1, 0, -5.84], tall: { mark: [2.44, 0, -5.72] } }
    ] } },
    // ---- the mini theatre
    { id: 'theatre-walls', reel: 1, at: 20.25, beats: [
      { long: 1.25, easy: .1, eye: T(-2.3, 1.2, 1.75), to: T(3.2, 4.8, 1.45), fov: 52, side: 'left', point: T(3.24, 4.2, 1.6), box: T_WALL }
    ], inside: { box: box(T(2.35, 4.3, 0), T(3.45, 5.85, 3)), num: { layers: 1, hold: .9, soak: 1 }, parts: [
      { eye: T(.64, 7.5, 2.5), to: T(2.84, 5.12, 1.25), fov: 42, mark: T(2.62, 5.0, 1.55) }, { mark: T(2.95, 5.4, 2.0), tall: { mark: T(2.95, 5.4, 1.75) } }, { mark: T(3.26, 5.71, 2.2), tall: { mark: T(3.26, 5.71, 1.95) } }
    ] } },
    { id: 'theatre-ceiling', reel: 1, at: 20.25, beats: [
      { long: 1.25, easy: .15, eye: T(-2.6, .7, 1.75), to: T(.3, 4.6, 2.62), fov: 58, side: 'left', point: T(.45, 4.4, 2.8), box: T_CEILING }
    ], inside: { num: { lid: 1, hold: .8 }, parts: [
      { eye: T(-1.9, 1.5, 1.55), to: T(.1, 3.5, 2.8), fov: 52, mark: T(.46, 4.4, 2.66), tall: { mark: T(.2, 4.4, 2.66) } }, { mark: T(.5, 3.4, 2.82), tall: { mark: T(.25, 3.3, 2.82) } }, { mark: T(.5, 2.5, 2.9), tall: { mark: T(-.1, 2.7, 2.9) } }
    ] } },
    { id: 'theatre-seats', reel: 1, at: 20.25, beats: [
      { long: 1.35, go: .6, easy: .4, eye: T(1.9, 3.0, 1.6), to: T(-.2, 1.5, .75), fov: 46, side: 'right', box: T_SEATS }
    ], inside: { num: { hold: .7 }, parts: [
      { eye: T(2.34, 4.12, 2.0), to: T(-.56, 2.12, .6), fov: 40, mark: T(-.5, 1.75, .98) }, { mark: T(-.5, 2.2, .52) },
      { eye: T(2.2, 6.2, 1.75), to: T(-.6, 2.2, .6), fov: 52, mark: T(-.2, 3.0, .22) }
    ] } },
    { id: 'theatre-floor', reel: 1, at: 20.25, back: .3, beats: [
      { long: 1.2, easy: .15, eye: T(1.5, 5.95, .95), to: T(.75, 5.25, .02), fov: 46, side: 'left', point: T(.6, 5.5, 0), tall: { point: T(.78, 5.36, 0) } }
    ], inside: { num: { peel: 1 }, parts: [
      { eye: T(1.9, 6.55, 1.35), to: T(.55, 5.45, .2), fov: 44, mark: T(.6, 5.5, .22), tall: { sy: -.31, fov: 62 } }, { mark: T(.72, 5.8, .1) }, { mark: T(.42, 6.03, 0), tall: { mark: [45.68, -.3, -17.4] } }
    ] } },
    // ---- the office
    { id: 'office-ceiling', reel: 2, at: 2.2, beats: [
      { long: 1.25, eye: O(6.6, 2.4, 1.6), to: O(4.0, 6.0, 3.0), fov: 54, side: 'left', point: O(4.6, 4.9, 3.1), box: O_CEILING }
    ], inside: { num: { hang: 1, hold: .7 }, parts: [
      { eye: O(6.0, 3.3, 2.0), to: O(4.9, 5.0, 3.0), fov: 50, mark: O(5.1, 4.7, 2.85) }, { mark: O(5.9, 5.0, 2.86), tall: { mark: [58.34, 2.56, -23.28] } }, { mark: O(5.75, 4.5, 3.35), tall: { mark: [57.95, 3.05, -23.5] } }
    ] } },
    { id: 'office-glass', reel: 2, at: 2.2, beats: [
      { long: 1.2, eye: O(7.6, 2.6, 1.6), to: O(3.0, 7.5, 1.55), fov: 52, side: 'left', point: O(2.8, 7.48, 1.8), box: O_GLASS }
    ] },
    { id: 'office-panels', reel: 2, at: 2.2, beats: [
      { long: 1.2, easy: .4, eye: O(7.4, 2.8, 1.6), to: O(10.9, 4.4, 1.5), fov: 50, side: 'left', point: O(10.9, 4.0, 1.7), box: O_FELT }
    ] },
    { id: 'office-slats', reel: 2, at: 2.2, beats: [
      { long: 1.25, eye: O(6.8, 4.2, 1.6), to: O(8.4, 7.4, 1.5), fov: 50, side: 'left', point: O(8.2, 7.44, 1.8), box: O_SLATS }
    ], inside: { num: { slits: 1, hold: .8 }, parts: [
      { eye: O(6.9, 6.2, 1.6), to: O(8.0, 7.4, 1.72), fov: 44, mark: O(7.86, 7.44, 1.52) }, { mark: O(8.42, 7.47, 2.05) }
    ] } },
    { id: 'office-oak', reel: 2, at: 2.2, back: .25, beats: [
      { long: 1.15, eye: O(10.75, 6.75, 1.62), to: O(9.55, 7.42, 1.52), fov: 40, side: 'left', point: O(9.62, 7.44, 1.6), box: O_SLATS }
    ] },
    // ---- the classroom
    { id: 'class-ceiling', reel: 3, at: 2.2, beats: [
      { long: 1.25, eye: C(8.4, 1.2, 1.7), to: C(3.8, 6.4, 2.75), fov: 56, side: 'left', point: C(3.4, 5.35, 3.27), box: C_DISCS }
    ], inside: { num: { disc: 1, hold: .7 }, parts: [
      { eye: C(5.6, 3.5, 1.9), to: C(3.4, 5.4, 3.0), fov: 48, mark: C(3.7, 4.75, 2.86) }, { mark: C(4.13, 4.7, 3.13) }, { eye: C(5.6, 3.5, 1.9), to: C(3.4, 5.4, 3.0), fov: 48, mark: C(4.2, 6.3, 3.68), tall: { to: C(3.5, 5.3, 3.75), mark: [71.0, 3.38, -14.2] } }
    ] } },
    { id: 'class-walls', reel: 3, at: 2.2, beats: [
      { long: 1.2, eye: C(3.4, 3.4, 1.65), to: C(.05, 5.0, 1.7), fov: 50, side: 'left', point: C(.05, 4.6, 1.9), box: C_FELT }
    ], inside: { num: { pull: 1, hold: .8 }, parts: [
      { eye: [73.4, 2.0, -16.9], to: [75.0, 1.65, -14.5], fov: 44, mark: C(.52, 4.72, 2.2) }, { mark: C(.245, 4.27, 2.25) }, { mark: C(.02, 4.36, 2.1) }
    ] } },
    { id: 'class-floor', reel: 3, at: 2.2, beats: [
      { long: 1.2, eye: C(7.4, 5.4, 1.75), to: C(5.6, 8.6, 0), fov: 50, side: 'left', point: C(5.6, 8.6, 0), box: C_FLOOR }
    ], inside: { num: { peel: 1, hold: .5 }, parts: [
      { eye: C(6.9, 7.2, 1.3), to: C(5.6, 8.65, .15), fov: 44, mark: C(5.7, 8.78, .24) }, { mark: C(5.4, 8.43, .1) }, { mark: C(5.8, 8.2, 0) }
    ] } },
    { id: 'class-slats', reel: 3, at: 2.2, beats: [
      { long: 1.25, eye: C(5.2, 6.6, 1.55), to: C(2.1, 10.5, 1.6), fov: 50, side: 'left', point: C(1.7, 10.5, 1.7), box: C_SLATS }
    ], inside: { num: { slits: 1, hold: .8 }, parts: [
      { eye: C(2.7, 9.3, 1.65), to: C(1.65, 10.5, 1.75), fov: 44, mark: C(1.9, 10.55, 1.45) }, { mark: C(1.5, 10.58, 2.1) }
    ] } },
    // ---- the movable wall of the office, after the others
    { id: 'office-divider', reel: 2, walk: true, from: 5.15, to: 6.3, side: 'left', point: O(5.33, 3.7, 1.9) }
  ]
  // ---- the clock
  const stops = STORIES.filter(s => s.beats), sum = {}
  for (const s of stops) { const before = sum[s.reel] || 0; for (const b of s.beats) { b.easy = b.easy || 0; b.long += b.easy; b.go = (b.go || GO) + b.easy } s.long = s.beats.reduce((a, b) => a + b.long, s.back || 0); s.from = s.at + before; sum[s.reel] = before + s.long; s.to = s.at + sum[s.reel] }
  /** walk time of a room to film time. A time where the walk stops means the moment before the stories */
  ECO.film = (t, reel) => { let more = 0; for (const s of stops) if (s.reel === reel && t > s.at + 1e-6) more += s.long; return t + more }
  // ---- every beat with its place on the film clock: start and end, first and last = from when to when its words are there
  const BEATS = ECO.BEATS = []
  for (const s of STORIES) {
    if (!s.beats) { const f = (t) => ECO.film(t, s.reel); BEATS.push({ id: s.id, story: s, reel: s.reel, start: f(s.from) - .1, end: f(s.to), first: f(s.from), last: f(s.to), side: s.side, point: s.point, tall: s.tall || {} }); continue }
    let t = s.from
    for (const b of s.beats) { BEATS.push(Object.assign(b, { id: b.shot ? s.id + '-shot' : s.id, story: s, reel: s.reel, start: t, end: t + b.long, first: t + b.go - .06, last: t + b.long, point: b.point || b.to, tall: b.tall || {}, inside: b.shot ? null : s.inside })); t += b.long }
    // the camera of each part: its own, or that of the part before. The words stay where they are, so the picture is moved to the other side like that of the beat
    let k = null; for (const p of s.inside ? s.inside.parts : []) { const left = s.beats[0].side === 'left' ? -1 : 1; if (p.eye) k = { wide: [...p.eye, ...p.to, p.fov, p.sx ?? .15 * left, p.sy || 0], tall: [...((p.tall || {}).eye || p.eye), ...((p.tall || {}).to || p.to), (p.tall || {}).fov || Math.min(80, p.fov * 1.32), 0, (p.tall || {}).sy ?? -.22] }; p.view = k }
  }
  BEATS.forEach((b, i) => { b.i = i })
  /** film time where a story begins (without its `easy`), for example ECO.beat('hall-walls'). shot: its picture without words */
  ECO.beat = (id, shot) => { const b = BEATS.find(b => b.id === (shot ? id + '-shot' : id)); return b.start + b.easy }
  /** the beat that is on at a moment, if there is one */
  ECO.beatAt = (reel, t) => { for (const b of BEATS) if (b.reel === reel && t >= b.start && t < b.end) return b; return null }
  /** which component is looked at: how much darker everything else is, and the box around it */
  const none = { much: 0, box: null }, now = { much: 0, box: null }
  ECO.focus = (reel, t) => {
    const b = ECO.beatAt(reel, t); if (!b || !b.box) return none
    const before = BEATS[b.i - 1], after = BEATS[b.i + 1], own = b.dim ?? 1, was = before && before.box === b.box ? before.dim ?? 1 : 0, stays = after && after.box === b.box
    now.box = b.box; now.much = ECO.lerp(was, own, ECO.smooth((t - b.start - .06) / .34)) * (stays ? 1 : 1 - ECO.smooth((t - b.end + .16) / .16)); return now
  }
  /** the camera places of all stories of a room, for js/camera.js: the wide picture and the upright one */
  ECO.storyKeys = (reel) => {
    const wide = [], tall = []
    for (const s of stops) if (s.reel === reel) for (const b of s.beats) {
      const left = b.side === 'left' ? -1 : 1, near = b.near ?? .05, on = b.start + b.go, go = (k) => k.eye.map((v, i) => v + (k.to[i] - v) * near)
      const w = { told: 1, eye: b.eye, to: b.to, fov: b.fov, sx: b.sx ?? .15 * left, sy: b.sy || 0 }, u = { told: 1, eye: b.eye, to: b.to, fov: Math.min(80, b.fov * 1.32), sx: 0, sy: b.shot ? -.03 : -.15, ...b.tall }
      const via = b.via || []; via.forEach((k, i) => { const at = b.start + (on - b.start) * (i + 1) / (via.length + 1); wide.push({ at, told: 1, pass: 1, sx: 0, sy: 0, ...k }); tall.push({ at, told: 1, pass: 1, sx: 0, sy: -.1, ...k, fov: Math.min(80, k.fov * 1.32) }) })
      wide.push({ at: on, ...w }, { at: b.end, ...w, eye: go(w) }); tall.push({ at: on, ...u }, { at: b.end, ...u, eye: go(u) })
    }
    return { wide, tall }
  }
})()

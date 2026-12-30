/* The stories of the components, and the clocks of the three rooms: 1 auditorium and home theatre, 2 office, 3 classroom.
   Each walk has a clock of its own (walk time: 1 = one step of scrolling). At some places the walk stops and one component is told: first where it is, then from close by, then how it is made.
   ECO.film(t, reel) turns walk time into film time, which is walk time and all the stories told before. So a story can get longer or shorter here and everything after it moves along.

   A story: id, reel = its room, at = walk time where the walk stops, beats = its steps. A beat is one picture and one annotation:
     long   its length on the clock. The camera needs GO of it to get there, for the rest the words stay on screen
     eye, to, fov   where the camera stands and what it looks at (metres). The words stand on one side, so the picture is moved to the other one by itself
     side   where the words stand, point = where the thin line ends (else it is "to"), marks = places of the small numbers 1, 2, 3
     box    the component: everything outside this box gets darker. dim = how much of that (0 to 1)
     go     more time for the camera than GO, via = places it passes on the way there (used to go around the hanging loudspeakers)
     easy   still more time for the camera where it has to turn around far, so it does so calmly. It is added to long and to go, and everything that happens in this step waits for it
     back   (on the story) time for the camera to get from the last step back to the walk
     tall   other values for upright screens
   Beats without a camera belong to the walk itself (walk: true, from and to in walk time).
   The words are in index.html (li data-beat="id-1"), the drawing on the page is in js/annotation.js, what moves in the building is in js/reels/. */
(function () {
  'use strict'
  const P = (s, y, h) => [28.36 + s, h, -8.58 - y], T = (x, y, z) => [44.66 + x, z - .3, -11.48 - y], O = (x, y, z) => [53.38 + y, z - .3, -28.08 + x], C = (x, y, z) => [75.375 - x, z - .3, -19.3 + y]
  ECO.PLACES = { passage: P, theatre: T, office: O, classroom: C }
  const box = (a, b) => [[0, 1, 2].map(i => (a[i] + b[i]) / 2), [0, 1, 2].map(i => Math.abs(a[i] - b[i]) / 2)]
  const ARRAY = box([5.1, 4.9, -10.1], [6.2, 7.1, -9]), CEILING = box([-3, 5.6, -13], [28, 12, 9]), WALL = box([27.2, 0, -7.4], [28.2, 12, 9]), ROWS = box([-2, 0, -6.5], [27.4, 6.2, 9])
  const T_WALL = box(T(3.1, 7.9, -.1), T(3.4, 0, 3)), T_FRONT = box(T(-3.1, 8.2, .3), T(3.1, 7.2, 1.75)), T_CEILING = box(T(-2.4, 7, 2.6), T(2.4, .6, 3.2)), T_SEATS = box(T(-2.6, 5.4, -.1), T(2.6, .6, 1.45))
  const O_GLASS = box(O(-.2, 7.2, 0), O(5.4, 9.7, 3)), O_CEILING = box(O(.3, .2, 2.85), O(10.6, 7.3, 3.5)), O_FELT = box(O(10.7, .3, .1), O(11.1, 7.5, 2.9)), O_SLATS = box(O(5.1, 7.3, .2), O(11, 7.6, 3))
  const C_DISCS = box(C(.8, 1.2, 3.1), C(10, 9.4, 3.7)), C_FELT = box(C(-.2, .2, .7), C(.15, 9.6, 3)), C_FLOOR = box(C(0, 0, -.1), C(10.4, 10.6, .06)), C_SLATS = box(C(.2, 10.4, 0), C(10.4, 10.7, 3.6))
  const GO = .42
  const STORIES = ECO.STORIES = [
    // ---- the hall: one sound on its way, from the loudspeakers to the ceiling, the walls and the seats
    { id: 'hall-speakers', reel: 1, at: 8.6, beats: [
      { long: 1.0, easy: .2, eye: [9.6, 3.9, -3.4], to: [6.2, 5.3, -9.2], fov: 46, side: 'right', point: [5.75, 6.0, -9.3], box: ARRAY, dim: .75 },
      { long: 1.1, eye: [7.5, 5.5, -7.1], to: [5.7, 5.95, -9.5], fov: 40, side: 'right', point: [5.86, 5.6, -9.26], box: ARRAY, dim: .5 },
      { long: 1.7, go: .8, easy: .45, via: [{ eye: [8.2, 6.0, -9.7], to: [5.7, 5.8, -9.6], fov: 46 }, { eye: [7.0, 6.2, -12.0], to: [6.6, 5.3, -8.6], fov: 54 }], eye: [4.5, 6.3, -12.2], to: [15.2, 2.6, -.2], fov: 58, side: 'left', sx: -.1, point: [5.75, 5.9, -9.4], marks: [[8.6, 1.5, -3.6], [13.6, 3.25, 2.6], [18.2, 4.7, 6.9]], tall: { to: [11.6, 2.8, -.1], sx: 0 } },
      { long: 1.7, go: .8, easy: .8, via: [{ eye: [11.6, 5.9, -7.4], to: [21.6, 4.0, -.6], fov: 58 }, { eye: [18.6, 5.7, .6], to: [27.6, 4.6, -4.6], fov: 60 }], eye: [20.6, 5.9, 4.7], to: [11.2, 4.6, -9], fov: 60, side: 'left', point: [7.34, 7.3, -7.07] }
    ] },
    { id: 'hall-ceiling', reel: 1, at: 8.6, beats: [
      { long: 1.4, go: .8, easy: .5, via: [{ eye: [17.6, 5.0, 0], to: [17.6, 5.6, -10], fov: 58 }, { eye: [11.9, 3.4, -5.9], to: [21.6, 6.6, -7.4], fov: 57 }], eye: [8.5, 2.6, -9.0], to: [15.5, 7.2, -1.5], fov: 56, side: 'left', point: [14.6, 7.0, -2.6], box: CEILING },
      { long: 1.1, eye: [13.2, 5.2, -4.6], to: [15.4, 7.2, -2.2], fov: 46, side: 'left' },
      { long: 1.2, eye: [14.4, 5.5, -3.2], to: [16.2, 7.2, -1.3], fov: 46, side: 'left' }
    ] },
    { id: 'hall-walls', reel: 1, at: 8.6, beats: [
      { long: 1.0, eye: [17.5, 3.6, -7.6], to: [27.4, 3.9, -2.6], fov: 50, side: 'left', point: [27.8, 3.5, -4.0], box: WALL },
      { long: 1.1, eye: [26.25, 3.3, -4.85], to: [27.82, 3.25, -3.95], fov: 40, side: 'left', point: [27.8, 3.33, -4.0] },
      { long: 1.25, eye: [25.6, 3.4, -5.5], to: [27.8, 3.3, -4.05], fov: 42, side: 'left', marks: [[27.68, 2.78, -3.8], [27.78, 3.38, -3.8], [27.93, 3.95, -3.85]] }
    ] },
    { id: 'hall-seats', reel: 1, at: 10.0, back: .2, beats: [
      { long: 1.0, eye: [3.6, 3.0, -6.4], to: [9.5, 1.8, 1.5], fov: 50, side: 'left', point: [9.0, 2.2, .2], box: ROWS },
      { long: 1.1, eye: [2.6, 1.9, -3.4], to: [3.6, 1.25, -1.4], fov: 40, side: 'left' },
      { long: 1.0, eye: [1.5, 1.6, -5.9], to: [2.7, .1, -4.5], fov: 44, side: 'left', point: [2.78, 0, -5.2], tall: { point: [2.75, 0, -4.6] } }
    ] },
    { id: 'passage-walls', reel: 1, walk: true, from: 17.5, to: 18.3, side: 'left', point: P(10.3, -1.93, 1.9), tall: { point: P(15, -1.93, 1.9) } },
    { id: 'passage-door', reel: 1, walk: true, from: 18.45, to: 19.1, side: 'left', point: P(17.5, -.55, 1.75) },
    // ---- the home theatre
    { id: 'theatre-walls', reel: 1, at: 20.85, beats: [
      { long: 1.0, eye: T(-2.3, 1.2, 1.75), to: T(3.2, 4.8, 1.45), fov: 52, side: 'left', point: T(3.24, 4.2, 1.6), box: T_WALL },
      { long: 1.1, eye: T(1.7, 4.5, 1.6), to: T(3.25, 5.3, 1.5), fov: 42, side: 'left' },
      { long: 1.25, eye: T(.1, 6.3, 1.62), to: T(3.05, 5.0, 1.55), fov: 46, side: 'left', marks: [T(2.86, 4.55, 1.35), T(3.07, 5.32, 1.9), T(3.26, 5.71, 2.2)], tall: { to: T(3.05, 5.16, 1.55) } }
    ] },
    { id: 'theatre-speakers', reel: 1, at: 20.85, beats: [
      { long: 1.25, go: .6, easy: .5, eye: T(1.0, 5.0, 1.5), to: T(-2.4, 7.6, .95), fov: 46, side: 'right', point: T(-2.68, 7.45, 1.0), box: T_FRONT },
      { long: 1.1, easy: .15, eye: T(-.7, 5.5, .95), to: T(.0, 7.6, .5), fov: 44, side: 'left', point: T(.2, 7.45, .47), box: T_FRONT },
      { long: 1.3, eye: T(-2.4, .7, 1.95), to: T(.6, 6.6, 1.35), fov: 58, side: 'left', point: T(-.62, 4.3, 1.2) }
    ] },
    { id: 'theatre-ceiling', reel: 1, at: 20.85, beats: [
      { long: 1.0, eye: T(-2.6, .7, 1.75), to: T(.3, 4.6, 2.62), fov: 58, side: 'left', point: T(.45, 4.4, 2.8), box: T_CEILING },
      { long: 1.1, eye: T(-.9, 3.2, 1.9), to: T(.3, 4.6, 2.8), fov: 46, side: 'left' },
      { long: 1.25, eye: T(-1.9, 1.5, 1.55), to: T(.1, 3.5, 2.8), fov: 52, side: 'left', marks: [T(.46, 4.4, 2.66), T(.5, 3.4, 2.82), T(.5, 2.5, 2.9)], tall: { point: T(.2, 4.4, 2.66), marks: [T(.2, 4.4, 2.66), T(.25, 3.3, 2.82), T(-.1, 2.7, 2.9)] } }
    ] },
    { id: 'theatre-seats', reel: 1, at: 20.85, back: .3, beats: [
      { long: 1.2, go: .6, easy: .5, eye: T(1.9, 3.0, 1.6), to: T(-.2, 1.5, .75), fov: 46, side: 'right', box: T_SEATS },
      { long: 1.05, eye: T(1.5, 5.95, .95), to: T(.75, 5.25, .02), fov: 46, side: 'left', point: T(.6, 5.5, 0), tall: { point: T(.78, 5.36, 0) } }
    ] },
    // ---- the office
    { id: 'office-ceiling', reel: 2, at: 2.2, beats: [
      { long: 1.0, eye: O(6.6, 2.4, 1.6), to: O(4.0, 6.0, 3.0), fov: 54, side: 'left', point: O(4.6, 4.9, 3.1), box: O_CEILING },
      { long: 1.1, eye: O(5.9, 3.6, 2.2), to: O(5.0, 5.0, 3.05), fov: 46, side: 'left' }
    ] },
    { id: 'office-glass', reel: 2, at: 2.2, beats: [
      { long: 1.0, eye: O(7.6, 2.6, 1.6), to: O(3.0, 7.5, 1.55), fov: 52, side: 'left', point: O(2.8, 7.48, 1.8), box: O_GLASS },
      { long: 1.1, eye: O(4.6, 6.0, 1.6), to: O(3.0, 7.5, 1.55), fov: 46, side: 'right' }
    ] },
    { id: 'office-panels', reel: 2, at: 2.2, beats: [
      { long: 1.0, easy: .4, eye: O(7.4, 2.8, 1.6), to: O(10.9, 4.4, 1.5), fov: 50, side: 'left', point: O(10.9, 4.0, 1.7), box: O_FELT },
      { long: 1.1, eye: O(10.2, 2.7, 1.55), to: O(10.95, 3.62, 1.5), fov: 42, side: 'left' }
    ] },
    { id: 'office-insulation', reel: 2, at: 2.2, back: .25, beats: [
      { long: 1.0, eye: O(6.8, 4.2, 1.6), to: O(8.4, 7.4, 1.5), fov: 50, side: 'left', point: O(8.2, 7.44, 1.8), box: O_SLATS },
      { long: 1.25, eye: O(6.9, 6.2, 1.6), to: O(8.0, 7.4, 1.72), fov: 44, side: 'left', marks: [O(7.86, 7.44, 1.52), O(8.42, 7.47, 2.05)] }
    ] },
    // ---- the classroom
    { id: 'class-ceiling', reel: 3, at: 2.2, beats: [
      { long: 1.0, eye: C(8.4, 1.2, 1.7), to: C(3.8, 6.4, 2.75), fov: 56, side: 'left', point: C(3.4, 5.35, 3.27), box: C_DISCS },
      { long: 1.1, eye: C(5.8, 3.6, 1.8), to: C(3.8, 5.6, 3.15), fov: 48, side: 'left' }
    ] },
    { id: 'class-walls', reel: 3, at: 2.2, beats: [
      { long: 1.0, eye: C(3.4, 3.4, 1.65), to: C(.05, 5.0, 1.7), fov: 50, side: 'left', point: C(.05, 4.6, 1.9), box: C_FELT },
      { long: 1.1, eye: C(1.3, 4.3, 1.75), to: C(.05, 4.9, 1.65), fov: 42, side: 'left' }
    ] },
    { id: 'class-floor', reel: 3, at: 2.2, beats: [
      { long: 1.0, eye: C(7.4, 5.4, 1.75), to: C(5.6, 8.6, 0), fov: 50, side: 'left', point: C(5.6, 8.6, 0), box: C_FLOOR },
      { long: 1.05, eye: C(6.4, 7.7, .75), to: C(5.6, 8.7, 0), fov: 46, side: 'left' }
    ] },
    { id: 'class-insulation', reel: 3, at: 2.2, beats: [
      { long: 1.0, eye: C(5.2, 6.6, 1.55), to: C(2.1, 10.5, 1.6), fov: 50, side: 'left', point: C(1.7, 10.5, 1.7), box: C_SLATS },
      { long: 1.1, eye: C(2.6, 9.55, 1.65), to: C(1.7, 10.55, 1.6), fov: 42, side: 'left' }
    ] },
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
    if (!s.beats) { const f = (t) => ECO.film(t, s.reel); BEATS.push({ id: s.id, story: s, reel: s.reel, start: f(s.from) - .1, end: f(s.to), first: f(s.from), last: f(s.to), side: s.side, point: s.point, marks: [], tall: s.tall || {}, n: 1, of: 1 }); continue }
    let t = s.from
    s.beats.forEach((b, i) => { BEATS.push(Object.assign(b, { id: `${s.id}-${i + 1}`, story: s, reel: s.reel, start: t, end: t + b.long, first: t + b.go - .06, last: t + b.long, point: b.point || (b.marks ? b.marks[0] : b.to), marks: b.marks || [], tall: b.tall || {}, n: i + 1, of: s.beats.length })); t += b.long })
  }
  BEATS.forEach((b, i) => { b.i = i })
  /** film time where a beat of a story begins (without its `easy`), for example ECO.beat('hall-walls', 3) */
  ECO.beat = (id, n = 1) => { const b = BEATS.find(b => b.id === `${id}-${n}`); return b.start + b.easy }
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
      const w = { told: 1, eye: b.eye, to: b.to, fov: b.fov, sx: b.sx ?? .15 * left, sy: b.sy || 0 }, u = { told: 1, eye: b.eye, to: b.to, fov: Math.min(80, b.fov * 1.32), sx: 0, sy: -.15, ...b.tall }
      const via = b.via || []; via.forEach((k, i) => { const at = b.start + (on - b.start) * (i + 1) / (via.length + 1); wide.push({ at, told: 1, pass: 1, sx: 0, sy: 0, ...k }); tall.push({ at, told: 1, pass: 1, sx: 0, sy: -.1, ...k, fov: Math.min(80, k.fov * 1.32) }) })
      wide.push({ at: on, ...w }, { at: b.end, ...w, eye: go(w) }); tall.push({ at: on, ...u }, { at: b.end, ...u, eye: go(u) })
    }
    return { wide, tall }
  }
})()

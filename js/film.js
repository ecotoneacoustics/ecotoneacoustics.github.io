/* The film, in three reels that follow each other without a gap: 1 the auditorium and the home theatre, 2 the office, 3 the classroom (js/reels/). A reel is one GSAP timeline, moved by the scroll bar.
   One second on a timeline is one step of scrolling. A reel changes its own set of numbers (lamps, building progress, sound) and its texts;
   the camera reads the same clock. The numbers of the reel on screen are copied into ECO.state, from which the picture is drawn.
   Between two reels the camera stands before the model of all rooms (js/zoom.js), so the last picture of one is the first of the next. */
(function () {
  'use strict'
  /** every number the picture knows, as it is in the empty space */
  ECO.numbers = (more) => Object.assign({
    t: 0, reel: 1, floor: 0, stage: 0, walls: 0, panels: 0, tiers: 0, seats: 0, shellCeiling: 0, fins: 0, doors: 0, open: 0, finLight: 0,
    house: 0, wallLamps: 0, ceilLamps: 0, stageLamps: 0, ceilFront: 0,
    draw: 0, lines: .0,
    fx: 14, fy: 2, fz: -6, fr: 100, outside: 1, spot: 0, sxx: 14, syy: 4, szz: -10, spotSize: 5,
    hallOn: 1,
    passage: 0, theatre: 0, ways: 0, office: 0, classroom: 0, passLamps: 0, theatreLamps: 0, officeLamps: 0, classLamps: 0,    // the passage and the rooms (js/rooms.js): is it there, and its lamps
    layers: 0, divide: 0,                                                                   // a wall panel of the home theatre taken apart, the movable wall of the office
    bay: 0, lid: 0, slits: 0,                                                               // components taken apart in their stories: a wall panel of the hall, the ceiling of the home theatre, the slatted wall of the office
    strip: 0, shell: 0,                                                                     // finish taken away, bare concrete
    sound: 0, reach: 0, calm: 0, echoes: 1, paths: 0, place: 0, g1: 1, g2: 1, g3: 1, gap: 1,        // sound: how visible, metres travelled, through a bare (0) or finished (1) room, how much comes back, thin lines, 0 the hall or 1 the home theatre, groups of loudspeakers, distance of the fronts (js/acoustics.js)
    peel: 0, hang: 0, disc: 0, pull: 0, soak: 0,                                             // the same for the floors, a felt baffle of the office, a round panel and a wall panel of the classroom. soak: sound on its way through a wall panel (js/soak.js)
    near: 0, nearOf: 0, part: 0, hold: 1,                                                    // an open annotation (js/legend.js): how far the camera is with it, which beat, which part of it, how dark everything else is
    dots: 1, run: 1, low: 1, row: 1, screen: 1, seam: 0,                                     // lamps that come on one after the other: in the passage the points of light, the long lines and those near the floor, in the mini theatre the lines behind the panels and the picture. seam: light in the joint of the double door
    split: 1, B: null,                                                                      // the line between two halves (part of the width), and the numbers that are different in the second half
    model: 0, dive: 0, into: 1, table: 0, names: 0, cutaway: 0,                               // the model of all rooms between two reels (js/model.js): is it drawn, the way from it (0) into a room (1), which room, the ground, the names of the rooms, the near walls of the hall taken away
    lit0: 1, lit1: 1, lit2: 1,                                                               // the light on auditorium and home theatre, office, classroom
    roof1: 1, roof2: 1, roof3: 1, up0: 0, up1: 0, up2: 0, up3: 0,                            // the ceilings of home theatre, office and classroom, and how far the ceilings hover above their rooms
    planGrid: 0, planWalls: 0, planCeiling: 0, planSeats: 0, planFine: 0, planLight: 0      // the blueprint of the opening, moved by its own timeline below
  }, more)
  ECO.state = ECO.numbers()
  ECO.reels = []
  /** a reel: id = the part of the page it belongs to, from and to = its clock, gates = [film time, what has to be loaded before the film goes on]. Reels are counted from 1 */
  ECO.reel = (id, from, to, gates, numbers, build) => { const i = ECO.reels.length + 1, r = { id, i, from, to, gates, s: ECO.numbers({ ...numbers, t: from, reel: i }), build }; ECO.reels.push(r); return r }
  /** places the menu and the page can jump to: which reel, and where on its clock (A, O, C: from walk time, js/stories.js) */
  const A = (t) => ECO.film(t, 1), O = (t) => ECO.film(t, 2), C = (t) => ECO.film(t, 3)
  ECO.marks = {
    home: [1, 0],
    auditorium: [1, .8], hall: [1, 8.0], speakers: [1, ECO.beat('hall-speakers') + .6], 'hall-ceiling': [1, ECO.beat('hall-ceiling') + .8], 'hall-walls': [1, ECO.beat('hall-walls') + .6], 'hall-seats': [1, ECO.beat('hall-seats') + .8], untreated: [1, A(10.55)], compare: [1, A(11.75)], passage: [1, A(17.0)], 'home-theatre': [1, A(19.8)], 'theatre-parts': [1, A(20.25) + .6],
    office: [2, .1], 'office-ceiling': [2, 1.95], 'office-parts': [2, ECO.beat('office-glass') + .5], partition: [2, O(4.5)],
    classroom: [3, .1], 'class-ceiling': [3, 1.95], 'class-parts': [3, ECO.beat('class-walls') + .5], 'last-row': [3, C(3.8)]
  }
  // the names these places had in earlier versions, for links from elsewhere
  Object.entries({ beyond: 'hall', echo: 'untreated', calm: 'compare', acoustics: 'hall', paneling: 'hall-walls', wood: 'hall-walls', ceiling: 'hall-ceiling' }).forEach(([was, is]) => { ECO.marks[was] = ECO.marks[is] })
  /** the chapters for the list at the lower right: where each one begins */
  ECO.chapters = [
    [1, .75, 'auditorium'], [1, 7.6, 'hall'], [1, A(8.6) + .02, 'speakers'], [1, ECO.beat('hall-ceiling'), 'hall-ceiling'], [1, ECO.beat('hall-walls'), 'hall-walls'], [1, ECO.beat('hall-seats'), 'hall-seats'], [1, A(8.9), 'untreated'], [1, A(10.9), 'compare'], [1, A(14.6), 'passage'], [1, A(19.2), 'home-theatre'], [1, A(20.25) + .02, 'theatre-parts'],
    [2, 0, 'office'], [2, 1.05, 'office-ceiling'], [2, ECO.beat('office-glass'), 'office-parts'], [2, O(2.8), 'partition'],
    [3, 0, 'classroom'], [3, 1.0, 'class-ceiling'], [3, ECO.beat('class-walls'), 'class-parts'], [3, C(2.8), 'last-row']
  ]
  /** the blueprint draws itself: reference lines, outline of the hall, ceiling, seats and stage, fine lines, then the light starts to move */
  ECO.drawBlueprint = function (speed = 1) {
    if (ECO.blueprintTimeline) ECO.blueprintTimeline.kill()
    const S = ECO.reels[0].s
    return ECO.blueprintTimeline = gsap.timeline({ defaults: { ease: 'sine.inOut' } })
      .set(S, { planGrid: 0, planWalls: 0, planCeiling: 0, planSeats: 0, planFine: 0, planLight: 0 })
      .to(S, { planGrid: 1, duration: 2.2 }, 0).to(S, { planWalls: 1, duration: 2.4 }, .9).to(S, { planCeiling: 1, duration: 2.8 }, 1.9)
      .to(S, { planSeats: 1, duration: 3.2 }, 2.9).to(S, { planFine: 1, duration: 3 }, 4.3).to(S, { planLight: 1, duration: 1.8 }, 5.6).timeScale(speed)
  }
  /** builds the timeline of one reel, if that has not happened yet. film.time(t) is the clock of the reel. Office and classroom begin with the way into the room, before 0 on their clock.
      GSAP knows no times below 0, so there everything is moved along by `early` */
  ECO.buildReel = function (r) {
    if (!r.film) {
      const line = gsap.timeline({ paused: true, defaults: { ease: 'none' } }), S = r.s, early = Math.max(0, -r.from), tl = { to (x, v, at) { line.to(x, v, at + early); return tl }, set (x, v, at) { line.set(x, v, at + early); return tl }, fromTo (x, a, b, at) { line.fromTo(x, a, b, at + early); return tl } }
      r.film = { time: (t) => line.time(t + early) }
      tl.to(S, { t: r.to, duration: r.to - r.from }, r.from)
      r.build({ tl, S, E: 'power2.inOut', to: (v, at, d, ease = 'none', o = S) => tl.to(o, { duration: d, ease, ...v }, at), set: (v, at, o = S) => tl.set(o, v, at) })
      if (ECO.filmTexts) ECO.filmTexts[r.id](tl)
      r.film.time(r.from)
    }
    return r
  }
})()

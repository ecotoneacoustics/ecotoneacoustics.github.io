/* Reel 1: the auditorium and the home theatre. The hall is built out of the drawing of the opening. Then it stands finished, is told part by part and shown without its finish,
   and the door beside the stage leads down the passage into the home theatre. From there the camera rises to the model of all rooms (js/zoom.js).
   Times are walk time: 1 = one step of scrolling. Where the walk stops, stories of single components are told (js/stories.js). What moves in a story is written with story(): its name, the beat, and steps after the beginning of this beat.
   Sound is drawn in this reel only: in the hall and in the home theatre, and in both it is gone before the way out opens. */
ECO.reel('opening', 0, ECO.after(ECO.film(22.4, 1)), [[.72, 'ready'], [ECO.film(10.9, 1), 'shell'], [ECO.film(15.85, 1), 'rooms'], [ECO.film(15.9, 1), 'ways']], {
  // what is different in the second half of the picture: the finished hall beside the bare one
  B: { strip: 0, shell: 0, house: .5, wallLamps: .85, ceilLamps: .85, stageLamps: .9, calm: 1 }
}, (film) => {
  const { E } = film, walk = (t) => ECO.film(t, 1), to = (v, at, d, ease) => film.to(v, walk(at), d, ease), set = (v, at) => film.set(v, walk(at)), story = (id, build) => { const at = (beat, more = 0) => ECO.beat(id, beat) + more; build({ to: (v, beat, more, d, ease) => film.to(v, at(beat, more), d, ease), set: (v, beat, more) => film.set(v, at(beat, more)) }) }
  // ---- opening to foundation
  to({ lines: 1 }, .1, .9, 'power1.in'); to({ floor: 1 }, .75, 1.15, 'power1.inOut'); to({ house: .20 }, .8, .9); to({ stage: 1 }, 1.25, .85); to({ stageLamps: .9 }, 1.85, .5)
  // ---- walls
  to({ walls: 1 }, 1.95, 1.2); to({ panels: 1 }, 2.45, 1.35); to({ wallLamps: 1 }, 2.95, .9); to({ house: .34 }, 2.2, 1)
  // ---- tiers, stairs, seats
  to({ tiers: 1 }, 3.15, 1.15); to({ seats: 1 }, 3.75, 1.35); to({ house: .5 }, 3.6, 1.2)
  // ---- ceiling
  to({ shellCeiling: 1 }, 5.05, .8); to({ fins: 1 }, 5.25, 1.25); to({ ceilLamps: 1 }, 6.0, .05); to({ ceilFront: 1 }, 6.05, .95, 'power1.inOut'); to({ lines: 0 }, 5.6, .9)
  to({ house: 1, stageLamps: 1 }, 6.5, .8, E)

  // ---- the finished hall stands still, then one sound is followed through it: out of the loudspeakers, along the ceiling, into the walls and to the seats
  to({ house: .46, wallLamps: .72, ceilLamps: .72, stageLamps: .8 }, 8.25, .35, E); set({ reach: .2, calm: 1, echoes: 0, paths: 0, g1: 1, g2: 0, g3: 0 }, 8.4)
  story('hall-speakers', ({ to, set }) => {
    set({ sxx: 6.0, syy: 4.5, szz: -6.7, spotSize: 2.4 }, 1, 0); to({ spot: 1.5 }, 1, .1, .4, E)                                       // one lamp for the black cabinets
    set({ gap: .3 }, 2, 0); to({ sound: 1 }, 2, .45, .15); to({ reach: 4 }, 2, .45, .6); to({ gap: 1, reach: 14 }, 3, .2, .6, E); to({ reach: 38 }, 3, .8, .85); to({ spot: 0 }, 3, .3, .4); to({ paths: 1 }, 3, .9, .3); to({ g2: 1 }, 3, 1.1, .3)
    to({ echoes: 1, g3: 1 }, 4, .55, .5, E); to({ reach: 90 }, 4, 0, .6); to({ paths: .8 }, 4, .2, .3)
  })
  story('hall-ceiling', ({ to }) => {
    to({ paths: 0, g3: 0, g2: .4 }, 1, .05, .3); to({ house: .34 }, 1, .1, .5, E); to({ ceilLamps: 1 }, 1, .1, .5, E); to({ sound: .8 }, 1, .1, .4)
    to({ sound: 0 }, 3, .0, .3); to({ open: 1 }, 3, .1, .6, E); to({ finLight: .3 }, 3, .1, .5, E); to({ open: 0, finLight: 0 }, 3, 1.02, .3, E)
  })
  story('hall-walls', ({ to, set }) => {
    to({ wallLamps: 1, ceilLamps: .7, house: .42 }, 1, .1, .5, E); set({ sxx: 24.2, syy: 5.0, szz: -7.4, spotSize: 3.6 }, 1, .3); to({ spot: .45 }, 2, .1, .4, E); set({ g2: 0, g3: 0 }, 1, .5); to({ sound: .8 }, 2, .15, .3); to({ sound: 0 }, 2, .95, .15)
    to({ bay: 1 }, 3, .15, .6, E); to({ bay: 0 }, 3, 1.05, .3, E); to({ spot: 0 }, 3, 1.1, .2)
  })
  // ---- the same wall in other kinds of wood
  to({ house: .3, ceilLamps: .3, stageLamps: .3, wallLamps: 1 }, 8.62, .4, E); set({ sxx: 25.2, syy: 3.4, szz: -2.4, spotSize: 5 }, 8.61); to({ spot: .5 }, 8.75, .35, E); to({ spot: 0 }, 9.8, .19, E)
  story('hall-seats', ({ to, set }) => {
    to({ house: .62, wallLamps: .8, ceilLamps: .8, stageLamps: .8 }, 1, .05, .5, E); set({ g2: 1, g3: 1 }, 1, .02); to({ sound: .75 }, 1, .3, .3); to({ sound: 0 }, 2, .62, .3)
  })
  // ---- the same hall without any treatment: a line crosses the picture, stands still between the two, and goes back
  to({ house: .5, wallLamps: .85, ceilLamps: .85, stageLamps: .9 }, 10.4, .4, E)
  set({ strip: 1, shell: 1, house: .8, wallLamps: 0, ceilLamps: 0, calm: 0, reach: 90, echoes: 1, paths: 0, g1: 1, g2: 1, g3: 1, split: 0 }, 10.95); to({ sound: 1 }, 10.9, .4); to({ split: 1 }, 11.0, .75, 'power2.inOut')
  to({ split: .5 }, 12.35, .6, 'power2.inOut'); to({ split: 0 }, 13.65, .55, 'power2.inOut'); set({ strip: 0, shell: 0, house: .5, wallLamps: .85, ceilLamps: .85, calm: 1, split: 1 }, 14.21); to({ sound: 0 }, 15.0, .5)

  // ---- the door beside the stage opens, and the way leads down the passage and into the home theatre
  set({ passage: 1, passLamps: .35 }, 16.15); to({ doors: 1 }, 16.18, .55, E); to({ passLamps: 1 }, 16.35, .65, 'power1.inOut'); to({ house: .42 }, 15.8, .5, E)
  set({ theatre: 1, theatreLamps: 1 }, 17.15); set({ hallOn: 0 }, 17.95); set({ passage: 0 }, 20.8)
  story('theatre-walls', ({ to }) => { to({ layers: 1 }, 3, .12, .6); to({ layers: 0 }, 3, 1.02, .3) })
  // the three loudspeakers one after the other, then together
  story('theatre-speakers', ({ to, set }) => {
    set({ place: 1, reach: .1, calm: 1, echoes: 0, paths: 0, g1: 1, g2: 0, g3: 0 }, 1, 0); to({ sound: 1 }, 1, .6, .2); to({ reach: 5 }, 1, .6, .6)
    to({ g1: 0 }, 2, 0, .3); to({ g2: 1 }, 2, .3, .3); set({ reach: 7 }, 2, .1)
    to({ g1: 1, g3: 1 }, 3, .1, .4, E); to({ echoes: 1 }, 3, .45, .4, E); to({ paths: 1 }, 3, .45, .3); to({ sound: 0 }, 3, 1.18, .2)
  })
  story('theatre-ceiling', ({ to }) => { to({ lid: 1 }, 3, .12, .65); to({ lid: 0 }, 3, 1.05, .35) })

  // ---- out through the open ceiling: all rooms from outside
  ECO.wayOut(film, 1, walk(22.4), { place: 0, doors: 0 })
})

/* Reel 2: the office. The camera goes down into it from the model of all rooms. It is bare when the visitor arrives; the ceiling comes down first, then the parts are told, and at the end the movable wall divides the room.
   Then the camera rises to the model again. No sound is drawn here. Times are walk time, see js/reels/auditorium.js */
KE.reel('office', KE.before, KE.after(KE.film(7.05, 2)), [[-KE.WAY, 'rooms'], [-KE.WAY + .3, 'ways']], { ...KE.MODEL, into: 2 }, (film) => {
  const walk = (t) => KE.film(t, 2), to = (v, at, d, ease) => film.to(v, walk(at), d, ease)
  KE.wayIn(film, { classroom: 0 })
  // the ceiling, baffle by baffle
  to({ roof2: 1 }, 1.15, .85)
  // the movable wall comes out of its pocket, and goes back
  to({ divide: 1 }, 3.2, 1.35); to({ divide: 0 }, 6.35, .6)
  // ---- the ceiling lifts off, and out
  KE.wayOut(film, 2, walk(7.05))
})

/* Reel 3: the classroom, again from the model of all rooms and back to it. The round panels come down first, then the parts are told, and at the end one sits in the last row. No sound is drawn here.
   Times are walk time, see js/reels/auditorium.js */
ECO.reel('classroom', ECO.before, ECO.after(ECO.film(4.35, 3)) + ECO.STILL / 2, [[-ECO.WAY, 'rooms'], [-ECO.WAY + .3, 'ways']], { ...ECO.MODEL, into: 3 }, (film) => {
  const walk = (t) => ECO.film(t, 3), to = (v, at, d, ease) => film.to(v, walk(at), d, ease)
  ECO.wayIn(film, { office: 0 })
  // the round panels, from the board to the last row
  to({ roof3: 1 }, 1.1, .95)
  // ---- the panels lift off, and out
  ECO.wayOut(film, 3, walk(4.35))
})

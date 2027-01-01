/* Reel 3: the classroom, again from the model of all rooms and back to it. The round panels come down first, then the parts are told, and at the end one sits in the last row. No sound is drawn here.
   Times are walk time, see features/film/reels/auditorium.js */

import type { ReelPlan } from '@/features/film/reels/types'
import { filmTime } from '@/engine/film/stories'
import { before, after, STILL, WAY, MODEL, wayIn, wayOut } from '@/features/film/zoom'

export const classroom: ReelPlan = {
  id: 'classroom',
  from: before,
  to: after(filmTime(4.35, 3)) + STILL / 2,
  gates: [
    [-WAY, 'rooms'],
    [-WAY + 0.3, 'ways'],
  ],
  numbers: { ...MODEL, into: 3 },
  build: (film) => {
    const walk = (t) => filmTime(t, 3),
      to = (v, at, d, ease?) => film.to(v, walk(at), d, ease)
    wayIn(film, { office: 0 })
    // the round panels, from the board to the last row
    to({ roof3: 1 }, 1.1, 0.95)
    // ---- the panels lift off, and out
    wayOut(film, 3, walk(4.35))
  },
}

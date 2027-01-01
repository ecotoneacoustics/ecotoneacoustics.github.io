/* Reel 2: the office. The camera goes down into it from the model of all rooms. It is bare when the visitor arrives; the ceiling comes down first, then the parts are told, and at the end the movable wall divides the room.
   Then the camera rises to the model again. No sound is drawn here. Times are walk time, see features/film/reels/auditorium.js */

import type { ReelPlan } from '@/features/film/reels/types'
import { filmTime } from '@/engine/film/stories'
import { before, after, WAY, MODEL, wayIn, wayOut } from '@/features/film/zoom'

export const office: ReelPlan = {
  id: 'office',
  from: before,
  to: after(filmTime(7.05, 2)),
  gates: [
    [-WAY, 'rooms'],
    [-WAY + 0.3, 'ways'],
  ],
  numbers: { ...MODEL, into: 2 },
  build: (film) => {
    const walk = (t) => filmTime(t, 2),
      to = (v, at, d, ease?) => film.to(v, walk(at), d, ease)
    wayIn(film, { classroom: 0 })
    // the ceiling, baffle by baffle
    to({ roof2: 1 }, 1.15, 0.85)
    // the movable wall comes out of its pocket, and goes back
    to({ divide: 1 }, 3.2, 1.35)
    to({ divide: 0 }, 6.35, 0.6)
    // ---- the ceiling lifts off, and out
    wayOut(film, 2, walk(7.05))
  },
}

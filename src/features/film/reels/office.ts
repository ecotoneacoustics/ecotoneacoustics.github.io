/* Reel 2: the office. One goes in from the model of all rooms, and its clock runs by itself: the room is bare when the visitor arrives, then the ceiling comes down and the clock rests.
   From there its button "See the movable wall" lets the clock go on: the wall comes out of its pocket and divides the room, and goes back again. No sound is drawn here.
   Times are walk time, see features/film/reels/auditorium.ts */

import type { ReelPlan } from '@/features/film/reels/types'
import { WAY, MODEL, wayIn } from '@/features/film/zoom'

/** where the clock stands while the movable wall is shown: closed, and close to it */
export const WALL = { shut: 4.5, near: 5.9, back: 7.0 }

export const office: ReelPlan = {
  id: 'office',
  from: -WAY,
  rest: 2.2,
  to: 7.1,
  gates: [
    [-WAY, 'rooms'],
    [-WAY + 0.3, 'ways'],
  ],
  numbers: { ...MODEL, into: 2 },
  build: (film) => {
    const { to } = film
    wayIn(film, { office: 1 })
    // the ceiling, baffle by baffle
    to({ roof2: 1 }, 0.45, 1.05)
    to({ legend: 1 }, 1.3, 0.3)
    // the movable wall comes out of its pocket, and goes back
    to({ legend: 0 }, 2.25, 0.2)
    to({ divide: 1 }, 3.2, 1.35)
    to({ divide: 0 }, 6.35, 0.6)
    to({ legend: 1 }, 6.8, 0.2)
  },
}

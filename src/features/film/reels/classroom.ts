/* Reel 3: the classroom. One goes in from the model of all rooms, and its clock runs by itself: the round panels come down, then it rests. No sound is drawn here.
   Times are walk time, see features/film/reels/auditorium.ts */

import type { ReelPlan } from '@/features/film/reels/types'
import { WAY, MODEL, wayIn } from '@/features/film/zoom'

export const classroom: ReelPlan = {
  id: 'classroom',
  from: -WAY,
  rest: 2,
  to: 2,
  gates: [
    [-WAY, 'rooms'],
    [-WAY + 0.3, 'ways'],
  ],
  numbers: { ...MODEL, into: 3 },
  build: (film) => {
    const { to } = film
    wayIn(film, { classroom: 1 })
    // the round panels, from the board to the last row
    to({ roof3: 1 }, 0.4, 1.05)
    to({ legend: 1 }, 1.3, 0.3)
  },
}

/* Reel 4: the mini theatre. One goes in from the model of all rooms, and its clock runs by itself: the ceiling closes slat by slat, then it rests.
   Times are walk time, see features/film/reels/auditorium.ts */

import type { ReelPlan } from '@/features/film/reels/types'
import { WAY, MODEL, wayIn } from '@/features/film/zoom'

export const theatre: ReelPlan = {
  id: 'theatre',
  from: -WAY,
  rest: 2,
  to: 2,
  gates: [[-WAY, 'rooms']],
  numbers: { ...MODEL, into: 1 },
  build: (film) => {
    const { to } = film
    wayIn(film, { theatre: 1, ways: 0 })
    to({ roof1: 1 }, 0.1, 1.05)
    to({ legend: 1 }, 1.3, 0.3)
  },
}

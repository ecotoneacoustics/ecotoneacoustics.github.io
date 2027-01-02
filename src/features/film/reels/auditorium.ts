/* Reel 1, the film that is scrolled. The hall is built out of the drawing of the opening. Then it stands finished and waits for a moment: its two groups can be opened (features/film/legend.ts). After that it is shown without its finish, and finished again.
   The lights go down, a line of light opens the double door beside the stage, and the lamps of the passage run ahead of the visitor to the mini theatre, where they come on behind its entrance. Nobody goes in:
   from there the camera rises to the model of all rooms (features/film/zoom.ts), and the page goes on below it.
   Times are walk time: 1 = one step of scrolling. filmTime() turns them into the clock of the reel (engine/film/stories.ts). What a component looks like when it is opened is not here but in `num` and `inside` there.
   Sound is drawn in this reel, and when the loudspeakers and the ceiling are told. */

import type { ReelPlan } from '@/features/film/reels/types'
import { filmTime } from '@/engine/film/stories'
import { after, WAY, wayOut } from '@/features/film/zoom'

/** before the entrance of the mini theatre, where the camera lifts off */
const END = 18.95

export const auditorium: ReelPlan = {
  id: 'opening',
  from: 0,
  to: after(filmTime(END, 1)),
  gates: [
    [0.72, 'ready'],
    [filmTime(9.4, 1), 'shell'],
    [filmTime(14.3, 1), 'rooms'],
    [filmTime(14.4, 1), 'ways'],
  ],
  numbers: {
    // what is different in the second half of the picture: the finished hall beside the bare one
    B: { strip: 0, shell: 0, house: 0.5, wallLamps: 0.85, ceilLamps: 0.85, stageLamps: 0.9, calm: 1 },
  },
  build: (film) => {
    const { E } = film,
      walk = (t) => filmTime(t, 1),
      to = (v, at, d, ease?) => film.to(v, walk(at), d, ease),
      set = (v, at) => film.set(v, walk(at))
    // ---- opening to foundation
    to({ lines: 1 }, 0.1, 0.9, 'power1.in')
    to({ floor: 1 }, 0.75, 1.15, 'power1.inOut')
    to({ house: 0.2 }, 0.8, 0.9)
    to({ stage: 1 }, 1.25, 0.85)
    to({ stageLamps: 0.9 }, 1.85, 0.5)
    // ---- walls
    to({ walls: 1 }, 1.95, 1.2)
    to({ panels: 1 }, 2.45, 1.35)
    to({ wallLamps: 1 }, 2.95, 0.9)
    to({ house: 0.34 }, 2.2, 1)
    // ---- tiers, stairs, seats
    to({ tiers: 1 }, 3.15, 1.15)
    to({ seats: 1 }, 3.75, 1.35)
    to({ house: 0.5 }, 3.6, 1.2)
    // ---- ceiling
    to({ shellCeiling: 1 }, 5.05, 0.8)
    to({ fins: 1 }, 5.25, 1.25)
    to({ ceilLamps: 1 }, 6.0, 0.05)
    to({ ceilFront: 1 }, 6.05, 0.95, 'power1.inOut')
    to({ lines: 0 }, 5.6, 0.9)
    to({ house: 1, stageLamps: 1 }, 6.5, 0.8, E)

    // ---- the finished hall stands still: the small numbers of its two groups
    to({ legend: 1 }, 8.2, 0.3)
    set({ reach: 0.2, calm: 1, echoes: 0, paths: 0, g1: 1, g2: 0, g3: 0 }, 8.4)
    to({ legend: 0 }, 8.62, 0.2)
    // ---- the same hall without any treatment: a line crosses the picture, stands still between the two, and goes back
    to({ house: 0.5, wallLamps: 0.85, ceilLamps: 0.85, stageLamps: 0.9 }, 9.0, 0.4, E)
    set(
      {
        strip: 1,
        shell: 1,
        house: 0.8,
        wallLamps: 0,
        ceilLamps: 0,
        calm: 0,
        reach: 90,
        echoes: 1,
        paths: 0,
        g1: 1,
        g2: 1,
        g3: 1,
        split: 0,
      },
      9.55,
    )
    to({ sound: 1 }, 9.56, 0.34) // after the numbers above are set, so the waves of the comparison begin at their beginning
    to({ split: 1 }, 9.6, 0.75, 'power2.inOut')
    to({ split: 0.5 }, 10.95, 0.6, 'power2.inOut')
    to({ split: 0 }, 12.25, 0.55, 'power2.inOut')
    set({ strip: 0, shell: 0, house: 0.5, wallLamps: 0.85, ceilLamps: 0.85, calm: 1, split: 1 }, 12.81)
    to({ sound: 0 }, 13.5, 0.5)

    // ---- the lights of the hall go down. In the dark a thin line of light grows in the joint of the double door, gets brighter, and the leaves part
    to({ house: 0.035, wallLamps: 0.055, ceilLamps: 0.035, stageLamps: 0.05 }, 14.05, 0.95, 'power2.inOut')
    set({ passage: 1, passLamps: 1, dots: 0, run: 0, low: 0 }, 14.7)
    to({ seam: 1 }, 14.72, 0.55, 'power1.in')
    to({ doors: 1 }, 15.12, 0.72, E)
    set({ seam: 0 }, 15.9)
    // ---- the passage is dark, only its far end is lit. Points of light wake up in the walls, then the lamps run ahead along the vault, and at last along the floor
    to({ dots: 1 }, 15.3, 1.0, 'sine.inOut')
    to({ run: 1 }, 15.72, 1.35, 'sine.in')
    to({ low: 1 }, 16.15, 1.35, 'sine.in')
    set({ hallOn: 0 }, 17.15)
    // ---- the mini theatre lies in the dark. First the picture on the screen, then the lines of light between the panels, pair by pair from the front to the last row: its light is seen through the entrance
    set({ theatre: 1, theatreLamps: 1, row: 0, screen: 0 }, 16.35)
    to({ screen: 1 }, 17.55, 0.6, 'power1.inOut')
    to({ row: 1 }, 17.9, 1.0, 'sine.inOut')

    // ---- nobody goes in: the camera rises out of the passage, and all rooms are seen from outside
    wayOut(film, 1, walk(END), { doors: 0 })
    film.set({ passage: 0 }, walk(END) + WAY * 0.8)
  },
}

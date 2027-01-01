/* Reel 1: the auditorium and the mini theatre. The hall is built out of the drawing of the opening. Then it stands finished, is told part by part and shown without its finish.
   The lights go down, a line of light opens the double door beside the stage, and the lamps of the passage run ahead of the visitor to the mini theatre, where they come on in the dark. From there the camera rises to the model of all rooms (features/film/zoom.ts).
   Times are walk time: 1 = one step of scrolling. Where the walk stops, single components are told (engine/film/stories.ts). What moves then is written with story(): its name, and steps after its beginning. What opens when an annotation is clicked is not here but in `inside` in engine/film/stories.ts.
   Sound is drawn in this reel only: in the hall and in the mini theatre, and in both it is gone before the way out opens. */

import type { ReelPlan } from '@/features/film/reels/types'
import { filmTime, beat } from '@/engine/film/stories'
import { after, wayOut } from '@/features/film/zoom'

export const auditorium: ReelPlan = {
  id: 'opening',
  from: 0,
  to: after(filmTime(21.8, 1)),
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
      set = (v, at) => film.set(v, walk(at)),
      story = (id, build, shot?) => {
        const at = beat(id, shot)
        build({ to: (v, more, d, ease) => film.to(v, at + more, d, ease), set: (v, more) => film.set(v, at + more) })
      }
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

    // ---- the finished hall stands still, then the sound starts at the loudspeakers and runs out over the rows and along the ceiling while the parts are told
    to({ house: 0.46, wallLamps: 0.72, ceilLamps: 0.72, stageLamps: 0.8 }, 8.25, 0.35, E)
    set({ reach: 0.2, calm: 1, echoes: 0, paths: 0, g1: 1, g2: 0, g3: 0 }, 8.4)
    story('hall-speakers', ({ to, set }) => {
      set({ sxx: 6.0, syy: 4.5, szz: -6.7, spotSize: 2.4 }, 0)
      to({ spot: 1.5 }, 0.1, 0.4, E)
      set({ gap: 0.3 }, 0)
      to({ sound: 1 }, 0.5, 0.15)
      to({ reach: 4 }, 0.5, 0.5)
    }) // one lamp for the black cabinets
    story(
      'hall-speakers',
      ({ to }) => {
        to({ gap: 1, reach: 14 }, 0.1, 0.5, E)
        to({ reach: 38 }, 0.6, 0.75)
        to({ spot: 0 }, 0.1, 0.4)
        to({ g2: 1 }, 0.75, 0.3)
      },
      true,
    )
    story('hall-ceiling', ({ to }) => {
      to({ reach: 90 }, 0, 0.7)
      to({ echoes: 1 }, 0.25, 0.5, E)
      to({ house: 0.34, ceilLamps: 1 }, 0.1, 0.5, E)
      to({ sound: 0.8 }, 0.1, 0.4)
      to({ sound: 0 }, 0.92, 0.2)
    })
    story('hall-walls', ({ to }) => {
      to({ wallLamps: 1, ceilLamps: 0.7, house: 0.42 }, 0.1, 0.5, E)
    })
    story('hall-seats', ({ to, set }) => {
      set({ echoes: 0, g2: 1, g3: 1 }, 0)
      to({ house: 0.62, wallLamps: 0.8, ceilLamps: 0.8, stageLamps: 0.8 }, 0.05, 0.5, E)
      to({ sound: 0.7 }, 0.35, 0.3)
      to({ sound: 0 }, 0.9, 0.2)
    })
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
    set({ passage: 0 }, 20.2)
    // ---- the mini theatre lies in the dark. First the picture on the screen, then the lines of light between the panels, pair by pair from the front to the last row
    set({ theatre: 1, theatreLamps: 1, row: 0, screen: 0 }, 16.35)
    to({ screen: 1 }, 18.35, 0.6, 'power1.inOut')
    to({ row: 1 }, 18.8, 1.15, 'sine.inOut')

    // ---- out through the open ceiling: all rooms from outside
    wayOut(film, 1, walk(21.8), { place: 0, doors: 0 })
  },
}

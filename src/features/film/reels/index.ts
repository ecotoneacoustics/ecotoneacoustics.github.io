/* The film in four reels: 1 the auditorium, which is scrolled, and the three rooms that one goes into when one chooses them: 2 the office, 3 the classroom, 4 the mini theatre (one file each).
   A reel is one GSAP timeline. Reel 1 is moved by the scroll bar: one second on its timeline is one step of scrolling. The clock of a room runs by itself (film-page.ts).
   A reel changes its own set of numbers (lamps, building progress, sound) and its texts; the camera reads the same clock. The numbers of the reel on screen are copied into filmStore.state, from which the picture is drawn.
   Reel 1 ends before the model of all rooms (zoom.ts), and every room begins there, so the last picture of one is the first of the next. */

import { gsap } from '@/lib/gsap'
import { createFilmState, type FilmState } from '@/engine/film/state'
import { auditorium } from '@/features/film/reels/auditorium'
import { classroom } from '@/features/film/reels/classroom'
import { office } from '@/features/film/reels/office'
import { theatre } from '@/features/film/reels/theatre'
import type { Reel } from '@/features/film/reels/types'
import { filmTexts } from '@/features/film/texts'

/** the four reels for one visit of the page. Each has its own numbers, so they start from the beginning every time */
export const createReels = (): Reel[] =>
  [auditorium, office, classroom, theatre].map((plan, k) => ({
    ...plan,
    i: k + 1,
    s: createFilmState({
      ...plan.numbers,
      B: plan.numbers.B ? { ...plan.numbers.B } : null,
      t: plan.from,
      reel: k + 1,
    }),
    at: 0,
    out: 0,
    limit: plan.from,
    now: null,
    film: null,
    box: null,
  }))

/** the blueprint draws itself: reference lines, outline of the hall, ceiling, seats and stage, fine lines, then the light starts to move */
export const drawBlueprint = (S: FilmState, speed = 1): gsap.core.Timeline =>
  gsap
    .timeline({ defaults: { ease: 'sine.inOut' } })
    .set(S, { planGrid: 0, planWalls: 0, planCeiling: 0, planSeats: 0, planFine: 0, planLight: 0 })
    .to(S, { planGrid: 1, duration: 2.2 }, 0)
    .to(S, { planWalls: 1, duration: 2.4 }, 0.9)
    .to(S, { planCeiling: 1, duration: 2.8 }, 1.9)
    .to(S, { planSeats: 1, duration: 3.2 }, 2.9)
    .to(S, { planFine: 1, duration: 3 }, 4.3)
    .to(S, { planLight: 1, duration: 1.8 }, 5.6)
    .timeScale(speed)

/** builds the timeline of one reel, if that has not happened yet. film.time(t) is the clock of the reel. The rooms begin with the way into them, before 0 on their clock.
      GSAP knows no times below 0, so there everything is moved along by `early` */
export function buildReel(r: Reel): Reel {
  if (!r.film) {
    const line = gsap.timeline({ paused: true, defaults: { ease: 'none' } }),
      S = r.s,
      early = Math.max(0, -r.from),
      tl = {
        to(x, v, at) {
          line.to(x, v, at + early)
          return tl
        },
        set(x, v, at) {
          line.set(x, v, at + early)
          return tl
        },
        fromTo(x, a, b, at) {
          line.fromTo(x, a, b, at + early)
          return tl
        },
      }
    r.film = { time: (t) => line.time(t + early), kill: () => line.kill() }
    tl.to(S, { t: r.to, duration: r.to - r.from }, r.from)
    r.build({
      tl,
      S,
      E: 'power2.inOut',
      to: (v, at, d, ease = 'none', o = S) => tl.to(o, { duration: d, ease, ...v }, at),
      set: (v, at, o = S) => tl.set(o, v, at),
    })
    filmTexts[r.id](tl)
    r.film.time(r.from)
  }
  return r
}

/* The words of the film. They sit on the same timeline as the building, the light and the camera,
   so everything moves together, forwards and backwards. Times are film times (1 = one step of scrolling), W() turns the walk time of a reel into film time (engine/film/stories.ts). */

import { filmTime } from '@/engine/film/stories'
import type { FilmLine } from '@/features/film/reels/types'
import { $, $$ } from '@/lib/dom'

const STEPS = [
  [1.0, 1.95],
  [1.95, 3.25],
  [3.25, 5.0],
  [5.0, 6.15],
  [6.15, 7.35],
]
const words = (tl: FilmLine, reel: string) => {
  const own = (sel) => sel && $(`.veil-${reel} ${sel}`)
  return {
    set: (sel, v, at) => tl.set(sel, v, at),
    /** a chapter text comes in piece by piece and leaves as one */
    chapter: (id, a, b, shade, strength = 1) => {
      shade = own(shade)
      const box = $('#' + id),
        parts = $$('.copy > *, .four', box)
      tl.set(box, { visibility: 'visible' }, a)
      tl.fromTo(
        parts,
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, stagger: 0.07, ease: 'power2.out', immediateRender: true },
        a,
      )
      if (shade)
        tl.fromTo(
          shade,
          { opacity: 0 },
          { opacity: strength, duration: 0.45, ease: 'power1.inOut', immediateRender: false },
          a - 0.15,
        )
      if (b) {
        tl.to($('.copy', box), { y: -40, opacity: 0, duration: 0.32, ease: 'power1.in' }, b)
        if (shade) tl.to(shade, { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, b)
        tl.set(box, { visibility: 'hidden' }, b + 0.33)
      }
    },
    /** one line of a chapter that says little: it comes, stays and goes on its own. shade: how dark the picture gets below it */
    line: (box, sel, a, b, shade?, strength = 1) => {
      box = $('#' + box)
      shade = own(shade)
      const el = box.querySelectorAll(sel)
      tl.set(box, { visibility: 'visible' }, a)
      tl.fromTo(
        el,
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.2, stagger: 0.05, ease: 'power2.out', immediateRender: true },
        a,
      )
      if (shade)
        tl.fromTo(
          shade,
          { opacity: 0 },
          { opacity: strength, duration: 0.24, ease: 'power1.inOut', immediateRender: false },
          a - 0.06,
        )
      if (b) {
        tl.to(el, { y: -22, autoAlpha: 0, duration: 0.15, ease: 'power1.in' }, b)
        if (shade) tl.to(shade, { opacity: 0, duration: 0.24, ease: 'power1.inOut' }, b)
        tl.set(box, { visibility: 'hidden' }, b + 0.16)
      }
    },
  }
}
export const filmTexts: Record<string, (tl: FilmLine) => void> = {
  opening(tl) {
    const W = (t) => filmTime(t, 1),
      { set, line } = words(tl, 'opening'),
      foot = $('.veil-opening .shade-foot')
    // the headline leaves upwards, the row below it downwards, and the camera begins to show the hall
    tl.to('.hint', { autoAlpha: 0, duration: 0.22 }, 0.06)
    tl.to('.hero-head', { y: () => -innerHeight * 0.2, duration: 0.95, ease: 'power1.in' }, 0.08)
    tl.to('.hero-head', { opacity: 0, duration: 0.5, ease: 'power1.in' }, 0.36)
    tl.to('.hero-shots', { y: () => -innerHeight * 0.1, autoAlpha: 0, duration: 0.5, ease: 'power1.in' }, 0.1)
    tl.to('.hero-base', { y: () => innerHeight * 0.1, opacity: 0, duration: 0.5, ease: 'power1.in' }, 0.06)
    tl.set('.hero', { visibility: 'hidden' }, 1.24)
    // names of the building stages
    set('.steps', { visibility: 'visible' }, 1.05)
    tl.fromTo('.steps', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: true }, 1.05)
    tl.to('.steps', { opacity: 0, duration: 0.3 }, 7.15)
    tl.fromTo(foot, { opacity: 0 }, { opacity: 0.55, duration: 0.5, immediateRender: true }, 1.6)
    tl.to(foot, { opacity: 0, duration: 0.4 }, 7.05)
    set('.steps', { visibility: 'hidden' }, 7.46)
    $$('.steps li').forEach((li, i) => {
      const [a, b] = STEPS[i]
      tl.fromTo(li, { '--p': 0 }, { '--p': 1, duration: b - a, immediateRender: true }, a)
      tl.fromTo(
        li,
        { color: 'rgba(181, 197, 194, .5)' },
        { color: '#F4F3EF', duration: 0.15, immediateRender: true },
        a,
      )
    })
    // one sentence in two halves over the finished hall, then the two groups
    line('hall', '.see', 7.7, 0, '.shade-corner', 0.95)
    line('hall', '.feel', 7.95, 0)
    line('hall', '.group', 8.2, 0)
    tl.to('#hall .see, #hall .feel, #hall .group', { y: -22, autoAlpha: 0, duration: 0.16, ease: 'power1.in' }, W(8.62))
    tl.to('.veil-opening .shade-corner', { opacity: 0, duration: 0.3 }, W(8.62))
    tl.set('#hall', { visibility: 'hidden' }, W(8.8))
    // the same hall without treatment, side by side, and finished again
    line('untreated', '.copy > *', W(9.9), W(10.8), '.shade-corner', 1)
    line('compare', '.half', W(11.1), W(12.15), '.shade-halves', 0.85)
    line('calm', '.copy > *', W(12.55), W(13.55), '.shade-corner', 1)
    // the passage needs no words
  },
  office(tl) {
    const W = (t) => filmTime(t, 2)
    stop(tl, 'office', 'office-stop')
    // while the movable wall is shown, these words step back
    const copy = $('#office-stop .copy'),
      shade = $('.veil-office .shade-corner')
    tl.to(copy, { y: -22, autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, 2.25)
    tl.to(shade, { opacity: 0, duration: 0.3 }, 2.25)
    words(tl, 'office').chapter('partition', W(3.35), W(4.75), '.shade-left', 1)
    tl.to(copy, { y: 0, autoAlpha: 1, duration: 0.25, ease: 'power2.out' }, 6.7)
    tl.to(shade, { opacity: 0.95, duration: 0.3 }, 6.7)
  },
  classroom(tl) {
    stop(tl, 'classroom', 'classroom-stop')
  },
  theatre(tl) {
    stop(tl, 'theatre', 'theatre-stop')
  },
}
/** the words of a room: its name and a sentence when one arrives, then its groups, and another sentence when the room is complete */
function stop(tl: FilmLine, reel: string, id: string): void {
  const box = $('#' + id),
    come = (sel: string, at: number) =>
      tl.fromTo(
        $$(sel, box),
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.24, stagger: 0.05, ease: 'power2.out', immediateRender: true },
        at,
      )
  tl.set(box, { visibility: 'visible' }, -0.3)
  tl.fromTo(
    $(`.veil-${reel} .shade-corner`),
    { opacity: 0 },
    { opacity: 0.95, duration: 0.4, ease: 'power1.inOut', immediateRender: false },
    -0.35,
  )
  come('h3, .swap-first', -0.25)
  come('.group, .actions', 1.05)
  tl.to($('.swap-first', box), { y: -14, autoAlpha: 0, duration: 0.16, ease: 'power1.in' }, 1.5)
  come('.swap-then', 1.64)
}

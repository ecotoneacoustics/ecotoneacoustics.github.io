/* The first seconds of the landing page: the golden lines draw the hall, the header and the headline come in. */

import { $, $$ } from '@/lib/dom'
import { gsap, SplitText } from '@/lib/gsap'
import { BLUEPRINT } from '@/engine/scene/blueprint-settings'
import { drawBlueprint } from '@/features/film/reels'
import type { Reel } from '@/features/film/reels/types'

/** first: the reel with the blueprint. covered: the black screen is still leaving, so that the golden lines run below its edge */
export function playIntro(first: Reel, covered: boolean): void {
  const phone = matchMedia('(max-width: 1000px)').matches
  const nav = ['.logo', ...(phone ? [] : ['.menu > a']), '.chat', '.picked', '.talk', '.burger']
  const bits = [...nav, '.hero .eyebrow', '.hero .lead', '.hero .fold-knob', '.hero .actions > *', '.hint']
  const show = () => {
    gsap.to(first.s, { draw: 1, duration: 2.6, ease: 'power1.inOut' })
    drawBlueprint(first.s, BLUEPRINT.drawSpeed / 100)
  }
  if (scrollY > innerHeight * 0.5) return show() // a link to a place further down
  // SplitText begins a new line at every <br>, also at those of the other screen sizes that are not displayed: they are left out while the lines move
  const title = $('.hero h1'),
    text = title.innerHTML
  $$('br', title)
    .filter((br) => getComputedStyle(br).display === 'none')
    .forEach((br) => br.remove())
  const lines = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'row', autoSplit: false })
  gsap
    .timeline({ delay: covered ? 0.12 : 0, defaults: { ease: 'expo.out', duration: 1.2 } })
    .set(bits, { opacity: 0 })
    .set(lines.lines, { yPercent: 128 })
    .fromTo(nav, { y: -14 }, { y: 0, opacity: 1, stagger: 0.05, clearProps: 'transform,opacity' }, 0.3)
    .fromTo('.hero .eyebrow', { y: 14 }, { y: 0, opacity: 1 }, '<.1')
    .to(lines.lines, { yPercent: 0, stagger: 0.1, duration: 1.4 }, '<.05')
    .fromTo('.hero .lead, .hero .fold-knob', { y: 18 }, { y: 0, opacity: 1 }, '<.3')
    .fromTo('.hero .actions > *', { y: 14 }, { y: 0, opacity: 1, stagger: 0.08 }, '<.1')
    .to('.hint', { opacity: 1 }, '<.2')
    .add(() => {
      lines.revert()
      title.innerHTML = text
    })
  show()
}

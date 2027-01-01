/* About us: the plan draws itself, the lamps over the framed names come up, the picture columns move. */

import { gsap } from '@/lib/gsap'
import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'

export function mountAboutReveals(scope: Scope): void {
  const seen = (el, share, f, always?) => {
    if (el)
      scope
        .watch(
          new IntersectionObserver(
            (e, me) => {
              const on = e[e.length - 1].isIntersecting
              if (on || always) f(on)
              if (on && !always) me.disconnect()
            },
            { threshold: share },
          ),
        )
        .observe(el)
  }
  seen($('.plan-sheet'), 0.3, () => $('.plan-sheet').classList.add('in'))
  const split = $('.a-split')
  if (split) {
    seen(split, 0, (on) => split.classList.toggle('on', on), true)
    if (!device.reduced)
      for (const [q, far] of [
        ['.a-reel-l', -90],
        ['.a-reel-r', 90],
      ])
        gsap.fromTo(
          $(q + ' > div', split),
          { '--slide': -far + 'px' },
          {
            '--slide': far + 'px',
            ease: 'none',
            scrollTrigger: { trigger: split, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
  }
}

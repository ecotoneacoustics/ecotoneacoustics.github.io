import { gsap } from '@/lib/gsap'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'

/** Read more: on phones a text shows its first two lines, the button below it opens the rest */
export function mountReadMore(scope: Scope): void {
  $$('.brief').forEach((box) => {
    const text = $('p', box),
      knob = $('.fold-knob', box),
      say = $('span', knob)
    const fits = () => {
      if (!box.classList.contains('open')) box.classList.toggle('fits', text.scrollHeight <= text.clientHeight + 2)
    }
    scope.after(document.fonts.ready, fits)
    scope.on(window, 'resize', fits) // nothing is hidden: no button
    scope.on(knob, 'click', () => {
      const open = !box.classList.contains('open'),
        was = text.offsetHeight
      knob.setAttribute('aria-expanded', open)
      say.textContent = open ? 'Read less' : 'Read more'
      gsap.killTweensOf(text, 'height')
      text.style.height = ''
      box.classList.toggle('open', open)
      const now = text.offsetHeight
      if (device.reduced) return
      if (!open) box.classList.add('open', 'folding') // all lines stay until it is closed
      gsap.fromTo(
        text,
        { height: was },
        {
          height: now,
          duration: 0.55,
          ease: 'power3.inOut',
          onComplete: () => {
            text.style.height = ''
            if (!open) box.classList.remove('open', 'folding')
          },
        },
      )
    })
  })
}

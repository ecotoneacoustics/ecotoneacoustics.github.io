/* A link to a place far away does not race through all the rooms on the way: the picture goes dark, and comes back at the new place. */

import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'

export class Curtain {
  private el = document.createElement('div')

  constructor(private scope: Scope) {
    this.el.className = 'curtain'
    this.el.setAttribute('aria-hidden', 'true')
    scope.put(this.el)
    scope.end(() => gsap.killTweensOf(this.el))
  }
  /** goes dark. When somebody else closes or opens it in the meantime, this is never answered */
  async close(duration: number): Promise<void> {
    gsap.killTweensOf(this.el)
    await this.scope.hold(gsap.to(this.el, { autoAlpha: 1, duration, ease: 'power1.in' }))
  }
  open(delay: number): void {
    gsap.to(this.el, { autoAlpha: 0, duration: 0.7, delay, ease: 'power1.inOut' })
  }
}

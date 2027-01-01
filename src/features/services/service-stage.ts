/* The stage on the Services page: one card that never moves. The picture behind it, the picture in it and the words change one by one while the page is scrolled, each on its own.
   Every service holds still for a while. In between, the next picture comes up from below in its own window: the window moves one way and the picture in it the other, so it seems to be uncovered.
   Without this script the services stand below each other. */

import { $, $$, easeInOut } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'
import { smooth } from '@/features/scroll/smooth-scroll'
import { iconMarkup } from '@/icons/markup'
import { plus, x } from '@/icons/paths'

export function mountServiceStage(scope: Scope): void {
  const deeds = $('.deeds')
  if (!deeds) return

  const D = $$('.deed', deeds),
    n = D.length,
    low = matchMedia('(max-width: 900px)'),
    stage = document.createElement('div'),
    HOLD = 0.3,
    WAY = 0.62
  let now = -1,
    was: number | null = null,
    idle = 0,
    opened = false,
    openAt = 0,
    top = 0,
    touching = false
  stage.className = 'stage'
  stage.innerHTML =
    '<div class="stage-backs"></div><div class="card paper"><div class="card-face"><div class="card-pics"></div><div class="card-words"></div><div class="card-foot"><button type="button" class="button" aria-expanded="false" aria-controls="card-more"><span>Read more</span>' +
    iconMarkup(plus) +
    '</button><span class="card-count"></span></div></div><div class="card-more" id="card-more" tabindex="-1" data-lenis-prevent></div><button type="button" class="card-shut" aria-label="Close the details">' +
    iconMarkup(x) +
    '</button></div>'
  const card = $('.card', stage),
    more = $('.card-more', stage),
    knob = $('.card-foot .button', stage),
    say = $('span', knob),
    count = $('.card-count', stage),
    shut = $('.card-shut', stage)
  const L = D.map((d, i) => {
    const o: Record<string, any> = {
      back: $('.deed-back', d),
      pic: $('.deed-pic', d),
      words: $('.deed-words', d),
      more: $('.deed-more', d),
    }
    d.style.setProperty('--i', i)
    d.removeAttribute('aria-labelledby')
    $('.stage-backs', stage).append(o.back)
    $('.card-pics', stage).append(o.pic)
    $('.card-words', stage).append(o.words)
    more.append(o.more)
    // every part knows its way home, for the end
    scope.end(() => {
      d.setAttribute('aria-labelledby', `${d.id}-title`)
      d.append(o.back, o.pic, o.words, o.more)
      for (const b of [o.back, o.pic, o.words, o.more])
        Object.assign(b.style, { transform: '', opacity: '', zIndex: '' })
      o.back.hidden = o.pic.hidden = false
    })
    o.backImg = $('img', o.back)
    o.picImg = $('img', o.pic)
    o.back.hidden = o.pic.hidden = true
    return o
  })
  more.inert = true
  deeds.style.setProperty('--n', n)
  deeds.classList.add('staged')
  deeds.prepend(stage)
  scope.end(() => {
    stage.remove()
    deeds.classList.remove('staged')
  })
  const io = easeInOut,
    out = (t) => 1 - Math.pow(1 - t, 3)
  const step = () => D[1].offsetTop - D[0].offsetTop,
    at = () => clamp((scrollY - top) / step(), 0, n - 1)
  /** a window that uncovers its picture from below. e: 0 = below, 1 = there */
  const come = (box, img, e, deep) => {
    box.style.transform = e < 1 ? `translate3d(0, ${((1 - e) * 100).toFixed(3)}%, 0)` : ''
    img.style.transform = e < 1 ? `translate3d(0, ${(-(1 - e) * deep).toFixed(3)}%, 0)` : ''
  }
  /** the one that is covered goes up a little */
  const leave = (box, img, e) => {
    box.style.transform = ''
    img.style.transform = e > 0 ? `translate3d(0, ${(-e * 14).toFixed(3)}%, 0)` : ''
  }
  const set = (on) => {
    if (opened === on) return
    opened = on
    openAt = scrollY
    card.classList.toggle('open', on)
    stage.classList.toggle('open', on)
    knob.setAttribute('aria-expanded', on)
    say.textContent = on ? 'Show less' : 'Read more'
    more.inert = !on
    if (on) more.scrollTop = 0
  }
  const draw = () => {
    const t = at()
    if (t === was) return
    was = t
    const i = Math.min(n - 1, Math.floor(t)),
      p = i < n - 1 ? clamp((t - i - HOLD) / WAY) : 0,
      next = p > 0.5 ? i + 1 : i,
      q = clamp((p - 0.1) / 0.8)
    if (opened && Math.abs(scrollY - openAt) > innerHeight * 0.1) set(false)
    L.forEach((o, k) => {
      const near = Math.abs(k - t) < 1.6,
        on = k === i || (k === i + 1 && p > 0),
        moving = on && p > 0 && p < 1
      for (const b of [o.back, o.pic]) {
        if (b.hidden === near) b.hidden = !near
        b.classList.toggle('near', on)
        b.classList.toggle('moves', moving)
        b.style.zIndex = k === i + 1 ? 1 : 0
      }
      if (on && device.reduced) o.back.style.opacity = o.pic.style.opacity = k === next ? 1 : 0
      else if (on && k === i) {
        leave(o.back, o.backImg, io(p))
        leave(o.pic, o.picImg, io(q))
      } else if (on) {
        come(o.back, o.backImg, io(p), 72)
        come(o.pic, o.picImg, io(q), 60)
      }
      // the words: the old ones are gone before the new ones come
      const a = k === i ? 1 - clamp(p / 0.42) : k === i + 1 ? clamp((p - 0.52) / 0.44) : 0,
        w = o.words
      w.classList.toggle('now', a > 0)
      w.style.opacity = a ? out(a).toFixed(3) : ''
      w.style.transform =
        a && a < 1 && !device.reduced
          ? `translate3d(0, ${((k === i ? -1 : 1) * (1 - out(a)) * 26).toFixed(2)}px, 0)`
          : ''
    })
    if (next !== now) {
      now = next
      L.forEach((o, k) => o.more.classList.toggle('now', k === now))
      count.textContent = `${now + 1} of ${n}`
    }
  }
  /** where the scrolling comes to rest between two services, it goes on to the nearer one by itself */
  const settle = () => {
    if (scrollY < top || scrollY > top + step() * (n - 1) || device.reduced) return
    const t = at(),
      i = Math.floor(t),
      p = (t - i - HOLD) / WAY
    if (p <= 0.01 || p >= 0.99) return
    const to = top + step() * (p > 0.42 ? i + 1 : i + HOLD * 0.8)
    if (smooth.lenis) smooth.lenis.scrollTo(to, { duration: 0.9, easing: out })
    else scrollTo({ top: to, behavior: 'smooth' })
  }
  const later = (ms) => {
      clearTimeout(idle)
      idle = scope.delay(settle, ms)
    },
    again = () => {
      top = deeds.getBoundingClientRect().top + scrollY
      was = null
      draw()
    }
  scope.on(
    window,
    'touchstart',
    () => {
      touching = true
      clearTimeout(idle)
    },
    { passive: true },
  )
  for (const e of ['touchend', 'touchcancel'])
    scope.on(
      window,
      e,
      () => {
        touching = false
        later(220)
      },
      { passive: true },
    )
  scope.on(
    window,
    'scroll',
    () => {
      draw()
      if (!touching) later(170)
    },
    { passive: true },
  )
  scope.on(window, 'resize', again)
  scope.size(document.body, again)
  again()
  scope.on(knob, 'click', () => {
    if (opened) return set(false)
    set(true)
    if (low.matches) shut.focus({ preventScroll: true })
  })
  scope.on(shut, 'click', () => {
    set(false)
    knob.focus({ preventScroll: true })
  })
  scope.on(stage, 'click', (e) => {
    if (opened && !e.target.closest('.card')) set(false)
  })
  scope.on(window, 'keydown', (e) => {
    if (e.key === 'Escape' && opened) {
      set(false)
      knob.focus({ preventScroll: true })
    }
  })
}

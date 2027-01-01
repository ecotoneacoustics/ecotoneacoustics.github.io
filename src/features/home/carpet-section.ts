/* A carpet that fills the screen. The room is a picture, the carpet in it is drawn by engine/webgl/carpet.ts. Another design: the old carpet is rolled up from its far end and
   rolls out of the room, the new one rolls in, and is laid from the near end. Without WebGL 2 there is one picture of the room for every design. */

import { gsap } from '@/lib/gsap'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { device, exactSize, sharpness } from '@/engine/core/device'
import { laid } from '@/engine/webgl/carpet'

export function mountCarpet(scope: Scope): void {
  const box = $('.carpet')
  if (!box) return

  const floor = $('.carpet-floor', box),
    pic = $('picture', floor),
    img = $('img', pic),
    buttons = $$('.carpet-names button', box),
    look = (i) => buttons[i].dataset.look,
    portrait = matchMedia('(max-aspect-ratio: 1/1)'),
    room = pic.dataset.room,
    still = new Map()
  let roll: any = null,
    canvas: HTMLCanvasElement | null = null,
    near = false,
    making = 0,
    now = 0,
    want = 0,
    busy = false,
    zoom = 1,
    kind = '',
    dirty = false
  const press = (i) => buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)))
  press(0)
  const paint = () => {
    dirty = false
    if (!roll) return
    const [w, h] = exactSize(floor)
    roll.frame(w, h, sharpness(w, h), zoom, 0.5, 0.6)
    roll.draw()
  }
  const draw = () => {
    if (!dirty) {
      dirty = true
      scope.frame(paint)
    }
  }
  const put = (z) => {
    zoom = z
    img.style.transform = z > 1.0005 ? `scale(${z.toFixed(4)})` : ''
    if (near) draw()
  }
  const show = (name) => {
    const t = portrait.matches ? 'tall' : 'wide',
      s = $('source', pic)
    s.srcset = `${room}${name}-tall.webp`
    img.removeAttribute('srcset')
    img.src = `${room}${name}-wide.webp`
    return t
  }
  // ---- made when the section comes near, and given back when it is far away
  const make = async () => {
    const id = ++making
    kind = portrait.matches ? 'tall' : 'wide'
    const c = document.createElement('canvas')
    c.setAttribute('aria-hidden', 'true')
    let r: any = null
    try {
      const bare = new Image()
      bare.src = `${room}bare-${kind}.webp`
      r = await laid(c, { tall: kind === 'tall' })
      if (r) {
        await Promise.all([r.wear(0, look(want)), bare.decode()])
        roomy(r)
      }
    } catch (e) {
      r = null
    }
    if (!r || id !== making || !near) {
      if (r) r.free()
      return
    }
    now = want
    roll = r
    canvas = c
    scope.on(
      canvas,
      'webglcontextlost',
      (e) => {
        e.preventDefault()
        drop()
        show(look(now))
      },
      { once: true },
    )
    floor.append(canvas)
    paint()
    show('bare')
    box.classList.add('laid')
  }
  const roomy = (r) => {
    r.at = r.LEN
    r.which = 0
  }
  const drop = () => {
    making++
    const r = roll
    roll = null
    busy = false
    gsap.killTweensOf(way)
    if (canvas) canvas.remove()
    canvas = null
    box.classList.remove('laid', 'waiting')
    if (r) r.free()
  }
  const way = { at: 0 }
  // ---- the change
  const choose = async (i) => {
    press(i)
    want = i
    if (busy) return
    if (!roll) {
      if (i !== now) {
        now = i
        if (!still.has(i)) {
          const m = new Image()
          m.src = `${room}${look(i)}-${portrait.matches ? 'tall' : 'wide'}.webp`
          still.set(i, m)
        }
        try {
          await still.get(i).decode()
        } catch (e) {
          /* the browser shows it when it is there */
        }
        if (!roll && now === i) {
          show(look(i))
          img.alt = buttons[i].dataset.alt
        }
      }
      return
    }
    if (i === now) return
    busy = true
    const r = roll,
      L = r.LEN,
      out = r.view.out,
      next = 1 - r.which
    let load = r.wear(next, look(i))
    if (device.reduced) {
      await load
      if (roll !== r) return
      r.which = next
      now = i
      img.alt = buttons[i].dataset.alt
      paint()
      busy = false
      if (want !== now) choose(want)
      return
    }
    way.at = L
    const set = () => {
      r.at = way.at
      paint()
    }
    // up: the end lifts and curls over, then the roll gathers speed and leaves
    await scope.hold(gsap.to(way, { at: out, duration: 2.4, ease: 'sine.in', onUpdate: set }))
    if (roll !== r) return
    if (want !== i) load = r.wear(next, look(want))
    const got = want,
      slow = scope.delay(() => box.classList.add('waiting'), 250)
    try {
      await load
    } catch (e) {
      /* no connection: the old one comes back */
    }
    clearTimeout(slow)
    box.classList.remove('waiting')
    if (roll !== r) return
    if (r.name(next) === look(got)) {
      r.which = next
      now = got
      img.alt = buttons[got].dataset.alt
    } else {
      want = now
      press(now)
    }
    // out: it rolls in, its end stays at the edge, and the rest runs off the roll until the last turn falls open
    await scope.hold(gsap.to(way, { at: L, duration: 2.9, ease: 'sine.out', onUpdate: set }))
    if (roll !== r) return
    busy = false
    if (want !== now) choose(want)
  }
  buttons.forEach((b, i) => {
    scope.on(b, 'click', () => choose(i))
    scope.on(b, 'pointerenter', () => {
      if (roll && !busy && i !== now) roll.wear(1 - roll.which, look(i)).catch(() => {})
    })
  })
  // ---- from close to the whole room, with the scroll bar
  if (!device.reduced) {
    const o = { z: 1.7 }
    put(o.z)
    gsap.to(o, {
      z: 1,
      ease: 'none',
      onUpdate: () => put(o.z),
      scrollTrigger: {
        trigger: box,
        start: 'top bottom',
        end: () => `+=${innerHeight * 1.7}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
    gsap.fromTo(
      $('.carpet-bar', box),
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        ease: 'power1.out',
        scrollTrigger: { trigger: box, start: 'top 42%', end: 'top 3%', scrub: true },
      },
    )
  }
  scope.on(window, 'resize', () => {
    if (roll && kind !== (portrait.matches ? 'tall' : 'wide')) {
      drop()
      show(look(want))
      if (near) make()
    } else draw()
  })
  scope
    .watch(
      new IntersectionObserver(
        (e) => {
          near = e[0].isIntersecting
          if (near && !roll) make()
          if (!near) {
            if (roll) {
              now = want
              show(look(now))
            }
            drop()
          }
        },
        { rootMargin: '90% 0px' },
      ),
    )
    .observe(box)
  scope.end(() => {
    near = false
    drop()
  })
}

/* Starts the pages behind the landing page: scrolling, links to a place on the page, the models, the stage and the guide on the Services page, the filter of the projects. */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], html = document.documentElement, { clamp } = KE, ask = new URLSearchParams(location.search)
  gsap.registerPlugin(ScrollTrigger, SplitText); gsap.config({ nullTargetWarn: false }); ScrollTrigger.config({ ignoreMobileResize: true })
  let lenis = null

  // ---------------------------------------------------------------- scrolling, the same as on the landing page
  if (!KE.reduced) { lenis = KE.header.lenis = new Lenis({ autoRaf: false, lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.lagSmoothing(0); gsap.ticker.add((t) => lenis.raf(t * 1000)) }
  /** the place of an element, below the bar where it needs that (scroll-margin-top in the style sheet) */
  const placeOf = (el) => {
    const y = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
    return Math.max(0, y)
  }
  function go (el, quick) {
    const y = placeOf(el), far = Math.abs(y - scrollY) / innerHeight
    if (quick || !lenis) { scrollTo({ top: y, behavior: 'instant' }); if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); return }
    lenis.scrollTo(y, { duration: clamp(.9 + far * .16, 1, 2.2), easing: (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 })
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]'); if (!a || a.pathname !== location.pathname || a.host !== location.host || e.metaKey || e.ctrlKey) return
    const el = document.getElementById(a.hash.slice(1)); if (!el) return
    e.preventDefault(); KE.header.menu(false); go(el); history.pushState(null, '', a.hash); if (a.classList.contains('skip')) { el.tabIndex = -1; el.focus({ preventScroll: true }) }
  })
  const land = () => { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) go(el, true) }
  let moved = false; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, () => { moved = true }, { once: true, passive: true })
  const again = /reload|back/.test((performance.getEntriesByType('navigation')[0] || {}).type || '')                             // then the browser returns to the last place by itself
  addEventListener('popstate', land); document.fonts.ready.then(() => { if (!moved && !(again && scrollY > 4)) land(); ScrollTrigger.refresh() })
  // with the keyboard: what has the focus never hides under the bar
  addEventListener('focusin', (e) => { const el = e.target; if (!el.matches(':focus-visible') || el.closest('.top, .skip, .where, .stage')) return; const y = el.getBoundingClientRect().top, bar = KE.header.top.offsetHeight + 24; if (y < bar && y > -innerHeight) { const to = Math.max(0, scrollY + y - bar - 40); scrollTo({ top: to, behavior: 'instant' }); if (lenis) lenis.scrollTo(to, { immediate: true, force: true }) } })

  // ---------------------------------------------------------------- the models, and texts that belong to them
  KE.bench()
  $$('.face-text').forEach((box) => { const b = document.getElementById(box.dataset.for); b.addEventListener('face', (e) => { for (const t of box.children) t.hidden = t.dataset.face !== e.detail }) })
  const face = ask.get('face'), wall = $('.bench[data-model=panel]'); if (face && wall && $(`[data-face="${face}"]`)) wall.place.choose(face)

  // ---------------------------------------------------------------- Services: where we are, with a list of all services behind it
  const where = $('.where')
  if (where) {
    const knob = $('button', where), name = $('span', knob), line = $('i', knob), links = $$('a', where), parts = links.map(a => document.getElementById(a.hash.slice(1))), phone = matchMedia('(max-width: 760px)'); let at = -2      // on phones the switcher comes when the card has arrived
    const list = (open) => { where.classList.toggle('open', open); knob.setAttribute('aria-expanded', open) }, step = () => {
      const h = innerHeight, tops = parts.map(p => p.getBoundingClientRect()); let i = -1; tops.forEach((r, k) => { if (r.top < h * .5) i = k }); const past = i === parts.length - 1 && tops[i].bottom < h * .6
      where.classList.toggle('on', i >= 0 && !past && (!phone.matches || tops[0].top < h * .08)); if (i < 0) return; line.style.setProperty('--p', clamp((h * .5 - tops[i].top) / tops[i].height).toFixed(3)); if (i === at) return
      at = i; name.textContent = parts[i].dataset.name; links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    }
    knob.addEventListener('click', () => list(!where.classList.contains('open'))); where.addEventListener('click', (e) => { if (e.target.closest('a')) list(false) })
    document.addEventListener('pointerdown', (e) => { if (!where.contains(e.target)) list(false) }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && where.classList.contains('open')) { list(false); knob.focus() } }); where.addEventListener('focusout', (e) => { if (e.relatedTarget && !where.contains(e.relatedTarget)) list(false) })
    addEventListener('scroll', step, { passive: true }); addEventListener('resize', step); step()
  }
  // ---- the stage: one card that never moves. The picture behind it, the picture in it and the words change one by one while the page is scrolled, each on its own.
  // Every service holds still for a while. In between, the next picture comes up from below in its own window: the window moves one way and the picture in it the other, so it seems to be uncovered
  const deeds = $('.deeds')
  if (deeds) {
    const D = $$('.deed', deeds), n = D.length, low = matchMedia('(max-width: 900px)'), stage = document.createElement('div'), HOLD = .3, WAY = .62
    let now = -1, was = null, idle = 0, opened = false, openAt = 0, top = 0, touching = false
    stage.className = 'stage'
    stage.innerHTML = '<div class="stage-backs"></div><div class="card paper"><div class="card-face"><div class="card-pics"></div><div class="card-words"></div><div class="card-foot"><button type="button" class="button" aria-expanded="false" aria-controls="card-more"><span>Read more</span>' + ICON.plus + '</button><span class="card-count"></span></div></div><div class="card-more" id="card-more" tabindex="-1" data-lenis-prevent></div><button type="button" class="card-shut" aria-label="Close the details">' + ICON.x + '</button></div>'
    const card = $('.card', stage), more = $('.card-more', stage), knob = $('.card-foot .button', stage), say = $('span', knob), count = $('.card-count', stage), shut = $('.card-shut', stage)
    const L = D.map((d, i) => {
      const o = { back: $('.deed-back', d), pic: $('.deed-pic', d), words: $('.deed-words', d), more: $('.deed-more', d) }
      d.style.setProperty('--i', i); d.removeAttribute('aria-labelledby')
      $('.stage-backs', stage).append(o.back); $('.card-pics', stage).append(o.pic); $('.card-words', stage).append(o.words); more.append(o.more)
      o.backImg = $('img', o.back); o.picImg = $('img', o.pic); o.back.hidden = o.pic.hidden = true; return o
    })
    more.inert = true; deeds.style.setProperty('--n', n); deeds.classList.add('staged'); deeds.prepend(stage)
    const io = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out = (t) => 1 - Math.pow(1 - t, 3)
    const step = () => D[1].offsetTop - D[0].offsetTop, at = () => clamp((scrollY - top) / step(), 0, n - 1)
    /** a window that uncovers its picture from below. e: 0 = below, 1 = there */
    const come = (box, img, e, deep) => { box.style.transform = e < 1 ? `translate3d(0, ${((1 - e) * 100).toFixed(3)}%, 0)` : ''; img.style.transform = e < 1 ? `translate3d(0, ${(-(1 - e) * deep).toFixed(3)}%, 0)` : '' }
    /** the one that is covered goes up a little */
    const leave = (box, img, e) => { box.style.transform = ''; img.style.transform = e > 0 ? `translate3d(0, ${(-e * 14).toFixed(3)}%, 0)` : '' }
    const set = (on) => {
      if (opened === on) return; opened = on; openAt = scrollY; card.classList.toggle('open', on); stage.classList.toggle('open', on)
      knob.setAttribute('aria-expanded', on); say.textContent = on ? 'Show less' : 'Read more'; more.inert = !on; if (on) more.scrollTop = 0
    }
    const draw = () => {
      const t = at(); if (t === was) return; was = t
      const i = Math.min(n - 1, Math.floor(t)), p = i < n - 1 ? clamp((t - i - HOLD) / WAY) : 0, next = p > .5 ? i + 1 : i, q = clamp((p - .1) / .8)
      if (opened && Math.abs(scrollY - openAt) > innerHeight * .1) set(false)
      L.forEach((o, k) => {
        const near = Math.abs(k - t) < 1.6, on = k === i || (k === i + 1 && p > 0), moving = on && p > 0 && p < 1
        for (const b of [o.back, o.pic]) { if (b.hidden === near) b.hidden = !near; b.classList.toggle('near', on); b.classList.toggle('moves', moving); b.style.zIndex = k === i + 1 ? 1 : 0 }
        if (on && KE.reduced) o.back.style.opacity = o.pic.style.opacity = k === next ? 1 : 0
        else if (on && k === i) { leave(o.back, o.backImg, io(p)); leave(o.pic, o.picImg, io(q)) }
        else if (on) { come(o.back, o.backImg, io(p), 72); come(o.pic, o.picImg, io(q), 60) }
        // the words: the old ones are gone before the new ones come
        const a = k === i ? 1 - clamp(p / .42) : k === i + 1 ? clamp((p - .52) / .44) : 0, w = o.words
        w.classList.toggle('now', a > 0); w.style.opacity = a ? out(a).toFixed(3) : ''
        w.style.transform = a && a < 1 && !KE.reduced ? `translate3d(0, ${((k === i ? -1 : 1) * (1 - out(a)) * 26).toFixed(2)}px, 0)` : ''
      })
      if (next !== now) { now = next; L.forEach((o, k) => o.more.classList.toggle('now', k === now)); count.textContent = `${now + 1} of ${n}` }
    }
    /** where the scrolling comes to rest between two services, it goes on to the nearer one by itself */
    const settle = () => {
      if (scrollY < top || scrollY > top + step() * (n - 1) || KE.reduced) return
      const t = at(), i = Math.floor(t), p = (t - i - HOLD) / WAY; if (p <= .01 || p >= .99) return
      const to = top + step() * (p > .42 ? i + 1 : i + HOLD * .8); if (lenis) lenis.scrollTo(to, { duration: .9, easing: out }); else scrollTo({ top: to, behavior: 'smooth' })
    }
    const later = (ms) => { clearTimeout(idle); idle = setTimeout(settle, ms) }, again = () => { top = deeds.getBoundingClientRect().top + scrollY; was = null; draw() }
    addEventListener('touchstart', () => { touching = true; clearTimeout(idle) }, { passive: true })
    for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { touching = false; later(220) }, { passive: true })
    addEventListener('scroll', () => { draw(); if (!touching) later(170) }, { passive: true })
    addEventListener('resize', again); new ResizeObserver(again).observe(document.body); again()
    knob.addEventListener('click', () => { if (opened) return set(false); set(true); if (low.matches) shut.focus({ preventScroll: true }) })
    shut.addEventListener('click', () => { set(false); knob.focus({ preventScroll: true }) })
    stage.addEventListener('click', (e) => { if (opened && !e.target.closest('.card')) set(false) })
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && opened) { set(false); knob.focus({ preventScroll: true }) } })
  }

  // ---------------------------------------------------------------- About: the plan draws itself, the lamps over the framed names come up, the picture columns move
  const seen = (el, share, f, always) => { if (el) new IntersectionObserver((e, me) => { const on = e[e.length - 1].isIntersecting; if (on || always) f(on); if (on && !always) me.disconnect() }, { threshold: share }).observe(el) }
  seen($('.plan-sheet'), .3, () => $('.plan-sheet').classList.add('in'))
  const split = $('.a-split')
  if (split) { seen(split, 0, (on) => split.classList.toggle('on', on), true); if (!KE.reduced) for (const [q, far] of [['.a-reel-l', -90], ['.a-reel-r', 90]]) gsap.fromTo($(q + ' > div', split), { '--slide': -far + 'px' }, { '--slide': far + 'px', ease: 'none', scrollTrigger: { trigger: split, start: 'top bottom', end: 'bottom top', scrub: .6 } }) }

  // ---------------------------------------------------------------- Projects: show one category
  const filter = $('.p-filter')
  if (filter) {
    const folio = $('.folio'), pieces = $$('.piece', folio), none = $('.p-none'), said = $('.sr', filter), buttons = $$('button', filter), of = (p, kind) => p.dataset.kind.split('|').includes(kind)      // a project can be in several categories
    const show = (kind, still) => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind)); const mine = pieces.filter(p => !kind || of(p, kind)), change = () => { folio.classList.toggle('chosen', !!kind); folio.hidden = !mine.length; none.hidden = !!mine.length; $('.eyebrow', none).textContent = kind; pieces.forEach(p => { p.hidden = !mine.includes(p) }); mine.forEach((p, i) => p.style.setProperty('--n', i)); ScrollTrigger.refresh() }
      if (still || KE.reduced) return change()
      said.textContent = `${mine.length} ${mine.length === 1 ? 'project' : 'projects'}`; gsap.to([folio, none], { opacity: 0, duration: .22, ease: 'power1.in', onComplete: () => { change(); $$('[data-frame]', folio).forEach(f => gsap.set([f, ...$$('img', f)], { clearProps: 'clipPath,scale' })); gsap.fromTo([folio, none], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', clearProps: 'transform' }) } })
      const u = new URL(location.href); kind ? u.searchParams.set('show', kind) : u.searchParams.delete('show'); history.replaceState(null, '', u)
    }
    filter.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.kind) }); none.addEventListener('click', (e) => { if (!e.target.closest('button')) return; show(''); buttons[0].focus({ preventScroll: true }) }); const first = ask.get('show'); if (first && buttons.some(b => b.dataset.kind === first)) show(first, true)
  }

  KE.motion(); html.classList.add('ready')
})()

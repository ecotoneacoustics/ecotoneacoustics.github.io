/* Starts the pages behind the landing page: scrolling, links to a place on the page, the models, the guide on the Services page, the filter of the projects. */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], html = document.documentElement, { clamp } = ECO, ask = new URLSearchParams(location.search)
  gsap.registerPlugin(ScrollTrigger, SplitText); gsap.config({ nullTargetWarn: false }); ScrollTrigger.config({ ignoreMobileResize: true })
  let lenis = null

  // ---------------------------------------------------------------- scrolling, the same as on the landing page
  if (!ECO.reduced) { lenis = ECO.header.lenis = new Lenis({ autoRaf: false, lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.lagSmoothing(0); gsap.ticker.add((t) => lenis.raf(t * 1000)) }
  /** the place of an element, below the bar where it needs that (scroll-margin-top in the style sheet) */
  const placeOf = (el) => {
    const y = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), words = $('.sv-door-text, .sv-last-text', el)       // a tall picture with its words below: go on until the words are there
    return Math.max(0, y, words ? words.getBoundingClientRect().bottom + scrollY - innerHeight : 0)
  }
  function go (el, quick) {
    const y = placeOf(el), far = Math.abs(y - scrollY) / innerHeight
    if (quick || !lenis) { scrollTo({ top: y, behavior: 'instant' }); if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); return }
    lenis.scrollTo(y, { duration: clamp(.9 + far * .16, 1, 2.2), easing: (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 })
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]'); if (!a || a.pathname !== location.pathname || a.host !== location.host || e.metaKey || e.ctrlKey) return
    const el = document.getElementById(a.hash.slice(1)); if (!el) return
    e.preventDefault(); ECO.header.menu(false); go(el); history.pushState(null, '', a.hash); if (a.classList.contains('skip')) { el.tabIndex = -1; el.focus({ preventScroll: true }) }
  })
  const land = () => { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) go(el, true) }
  let moved = false; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, () => { moved = true }, { once: true, passive: true })
  const again = /reload|back/.test((performance.getEntriesByType('navigation')[0] || {}).type || '')                             // then the browser returns to the last place by itself
  addEventListener('popstate', land); document.fonts.ready.then(() => { if (!moved && !(again && scrollY > 4)) land(); ScrollTrigger.refresh() })
  // with the keyboard: what has the focus never hides under the bar
  addEventListener('focusin', (e) => { const el = e.target; if (!el.matches(':focus-visible') || el.closest('.top, .skip, .where')) return; const y = el.getBoundingClientRect().top, bar = ECO.header.top.offsetHeight + 24; if (y < bar && y > -innerHeight) { const to = Math.max(0, scrollY + y - bar - 40); scrollTo({ top: to, behavior: 'instant' }); if (lenis) lenis.scrollTo(to, { immediate: true, force: true }) } })

  // ---------------------------------------------------------------- the models, and texts that belong to them
  ECO.bench()
  $$('.face-text').forEach((box) => { const b = document.getElementById(box.dataset.for); b.addEventListener('face', (e) => { for (const t of box.children) t.hidden = t.dataset.face !== e.detail }) })
  const face = ask.get('face'), wall = $('.bench[data-model=panel]'); if (face && wall && $(`[data-face="${face}"]`)) wall.place.choose(face)

  // ---------------------------------------------------------------- Services: where we are, with a list of all services behind it
  const where = $('.where')
  if (where) {
    const knob = $('button', where), name = $('span', knob), line = $('i', knob), links = $$('a', where), parts = links.map(a => document.getElementById(a.hash.slice(1))); let at = -2
    const list = (open) => { where.classList.toggle('open', open); knob.setAttribute('aria-expanded', open) }, step = () => {
      const h = innerHeight, tops = parts.map(p => p.getBoundingClientRect()); let i = -1; tops.forEach((r, k) => { if (r.top < h * .5) i = k }); const past = i === parts.length - 1 && tops[i].bottom < h * .6
      where.classList.toggle('on', i >= 0 && !past); if (i < 0) return; line.style.setProperty('--p', clamp((h * .5 - tops[i].top) / tops[i].height).toFixed(3)); if (i === at) return
      at = i; name.textContent = parts[i].dataset.name; links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    }
    knob.addEventListener('click', () => list(!where.classList.contains('open'))); where.addEventListener('click', (e) => { if (e.target.closest('a')) list(false) })
    document.addEventListener('pointerdown', (e) => { if (!where.contains(e.target)) list(false) }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && where.classList.contains('open')) { list(false); knob.focus() } }); where.addEventListener('focusout', (e) => { if (e.relatedTarget && !where.contains(e.relatedTarget)) list(false) })
    addEventListener('scroll', step, { passive: true }); addEventListener('resize', step); step()
  }
  // ---- the list at the beginning: every name shows its picture. Without a mouse they take turns
  const looks = $('.sv-looks')
  if (looks) {
    const pics = $$('img', looks), names = $$('.sv-index a'); let now = 0, timer = 0, hand = false
    const load = (i) => { const p = pics[i]; if (p.dataset.src) { p.src = p.dataset.src; p.removeAttribute('data-src') } return p.decode ? p.decode().catch(() => {}) : Promise.resolve() }
    const show = async (i) => { names.forEach((a, k) => a.classList.toggle('on', k === i)); if (i === now) return; const was = now; now = i; await load(i); if (now !== i) return; pics.forEach((p, k) => { p.classList.toggle('was', k === was); p.classList.remove('on') }); void pics[i].offsetWidth; pics[i].classList.add('on') }
    names[0].classList.add('on'); names.forEach((a, i) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hand = true; show(i) } }); a.addEventListener('focus', () => { hand = true; show(i) }) })
    const next = () => { if (!hand && !document.hidden) { const i = (now + 1) % pics.length; show(i); load((i + 1) % pics.length) } }
    if (!ECO.reduced) new IntersectionObserver((e) => { clearInterval(timer); if (e[0].isIntersecting) timer = setInterval(next, 2600) }).observe(looks)
  }
  // ---- the large pictures: they settle while they come in, and go dark under the next one
  if (!ECO.reduced) $$('.sv-full').forEach(s => {
    const img = $('.sv-pic img', s), shade = document.createElement('i'); shade.className = 'sv-shade'; $('.sv-stay', s).append(shade)
    gsap.fromTo(img, { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top top', scrub: true } })
    gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: true } }).to(shade, { opacity: .72, ease: 'none' }, 0).to(img, { yPercent: -5, scale: 1.08, ease: 'none' }, 0)
  })

  // ---------------------------------------------------------------- About: the wall of names turns around the visitor
  const names = $('.names')
  if (names) {
    const room = $('.names-room', names), ring = $('.names-ring', names), said = $('.names-now', names), plates = $$('li', ring), half = Math.ceil(plates.length / 2), at = plates.map((e, i) => (i % half + (i >= half ? .5 : 0)) * 20), title = plates.map(e => $('span', e).getAttribute('aria-label'))
    let turn = 0, speed = 0, held = null, near = -1, on = false, over = -1, last = 0; const drift = ECO.reduced ? 0 : 2.4, wrap = (a) => ((a + 180) % 360 + 360) % 360 - 180
    const draw = () => {
      ring.style.setProperty('--turn', turn.toFixed(3) + 'deg'); let best = -1, d = 1e3
      plates.forEach((e, i) => { const a = Math.abs(wrap(turn - at[i])); e.hidden = a > 74; if (over < 0 && a < d - (i === near ? 4 : 0)) { d = a; best = i } })
      if (over >= 0) best = over; if (best !== near) { if (near >= 0) plates[near].classList.remove('near'); near = best; plates[near].classList.add('near'); said.textContent = title[near] }
    }
    const step = (t) => { if (!on) return; const dt = Math.min(.05, t - last); last = t; if (!held) { speed += ((over >= 0 ? 0 : drift) - speed) * Math.min(1, dt * 1.7); turn += speed * dt } draw() }
    new IntersectionObserver((e) => { const v = e[0].isIntersecting; if (v) names.classList.add('seen'); if (v === on) return; on = v; last = gsap.ticker.time; v ? gsap.ticker.add(step) : gsap.ticker.remove(step) }, { rootMargin: '30% 0px' }).observe(room)
    room.addEventListener('pointerdown', (e) => { if (e.button) return; held = { x: e.clientX, t: e.timeStamp, id: e.pointerId }; speed = 0 })
    room.addEventListener('pointermove', (e) => {
      const r = room.getBoundingClientRect(); if (e.pointerType === 'mouse') { room.style.setProperty('--mx', (e.clientX - r.left) + 'px'); room.style.setProperty('--my', (e.clientY - r.top) + 'px'); const li = e.target.closest('li'); over = held || !li ? -1 : plates.indexOf(li) }
      if (!held || e.pointerId !== held.id) return; const dx = e.clientX - held.x, dt = Math.max(8, e.timeStamp - held.t); if (!held.on) { if (Math.abs(dx) < 4) return; held.on = true; room.classList.add('held'); try { room.setPointerCapture(e.pointerId) } catch (x) {} }
      const a = dx / r.width * -74; turn += a; speed = speed * .6 + a / dt * 1000 * .4; held.x = e.clientX; held.t = e.timeStamp
    })
    const free = () => { held = null; speed = clamp(speed, -140, 140); room.classList.remove('held') }; for (const n of ['pointerup', 'pointercancel']) room.addEventListener(n, free); room.addEventListener('pointerleave', () => { over = -1 }); room.addEventListener('dragstart', (e) => e.preventDefault())
    room.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); gsap.to({ v: 0 }, { v: 1, duration: .6, ease: 'power2.out', onUpdate () { const v = this.targets()[0].v; turn += (v - (this.was || 0)) * 20 * k; this.was = v } }) } }); draw()
  }

  // ---------------------------------------------------------------- Projects: show one category
  const filter = $('.p-filter')
  if (filter) {
    const folio = $('.folio'), pieces = $$('.piece', folio), said = $('.sr', filter), buttons = $$('button', filter)
    const show = (kind, still) => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind)); const mine = pieces.filter(p => !kind || p.dataset.kind === kind), change = () => { folio.classList.toggle('chosen', !!kind); pieces.forEach(p => { p.hidden = !mine.includes(p) }); mine.forEach((p, i) => p.style.setProperty('--n', i)); ScrollTrigger.refresh() }
      if (still || ECO.reduced) return change()
      said.textContent = `${mine.length} ${mine.length === 1 ? 'project' : 'projects'}`; gsap.to(folio, { opacity: 0, duration: .22, ease: 'power1.in', onComplete: () => { change(); $$('[data-frame]', folio).forEach(f => gsap.set([f, ...$$('img', f)], { clearProps: 'clipPath,scale' })); gsap.fromTo(folio, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', clearProps: 'transform' }) } })
      const u = new URL(location.href); kind ? u.searchParams.set('show', kind) : u.searchParams.delete('show'); history.replaceState(null, '', u)
    }
    filter.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.kind) }); const first = ask.get('show'); if (first && buttons.some(b => b.dataset.kind === first)) show(first, true)
  }

  ECO.motion(); html.classList.add('ready')
})()

/* Starts the pages behind the landing page: scrolling, links to a place on the page, the models, the guide on the Services page, the filter of the projects. */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], html = document.documentElement, { clamp } = ECO, ask = new URLSearchParams(location.search)
  gsap.registerPlugin(ScrollTrigger, SplitText); gsap.config({ nullTargetWarn: false }); ScrollTrigger.config({ ignoreMobileResize: true })
  let lenis = null

  // ---------------------------------------------------------------- scrolling, the same as on the landing page
  if (!ECO.reduced) { lenis = ECO.header.lenis = new Lenis({ autoRaf: false, lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.lagSmoothing(0); gsap.ticker.add((t) => lenis.raf(t * 1000)) }
  /** the place of an element, below the bar where it needs that (scroll-margin-top in the style sheet) */
  const placeOf = (el) => Math.max(0, el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0))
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
  // ---- the steps beside a model that stands still: the one being read is bright
  const read = new IntersectionObserver((L) => L.forEach(e => e.target.classList.toggle('now', e.isIntersecting)), { rootMargin: '-45% 0px -45% 0px' }); $$('.s-turnkey-steps li').forEach(e => read.observe(e))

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

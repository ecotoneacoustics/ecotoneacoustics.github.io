/* Motion of the sections after the film, and of the other pages. There are only a few kinds of movement on the page, all with the same curve:
   lines slide in, pictures open, hairlines draw, large pictures drift a little. */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], EASE = 'expo.out', SLOW = 1.2
  /** calls f once, when the element reaches the screen */
  const once = (els, f, edge = '-12%') => { const o = new IntersectionObserver((L) => { for (const e of L) if (e.isIntersecting) { o.unobserve(e.target); f(e.target) } }, { rootMargin: `0px 0px ${edge} 0px` }); els.forEach(e => o.observe(e)) }

  function heads () {
    document.fonts.ready.then(() => $$('[data-lines]').forEach((el) => SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'row', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 128, stagger: .1, duration: SLOW, ease: EASE, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) })))
  }
  /** pictures open from their lower edge, the photo inside comes to rest and then drifts with the scroll bar */
  function pictures () {
    $$('[data-frame]').forEach((f) => {
      const img = $$('img', f)
      gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: EASE, clearProps: 'clipPath', scrollTrigger: { trigger: f, start: 'top 84%', once: true } })
      gsap.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.9, ease: EASE, scrollTrigger: { trigger: f, start: 'top 84%', once: true } })
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }
  /** what we do: the line one points at opens, and its picture comes up over the one before. On phones it is the line in the middle of the screen */
  function services () {
    const pointer = matchMedia('(hover: hover) and (min-width: 1001px)').matches
    $$('.offer a').forEach((a) => {
      const box = $('i', a), img = $('img', a), move = gsap.timeline({ paused: true, defaults: { duration: .8, ease: EASE } }).fromTo(box, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0).fromTo(img, { scale: 1.2 }, { scale: 1 }, 0)
      gsap.from($('span', a), { yPercent: 112, duration: SLOW, ease: EASE, scrollTrigger: { trigger: a, start: 'top 92%', once: true } })
      if (!pointer) { ScrollTrigger.create({ trigger: a, start: 'top 82%', once: true, onEnter: () => move.play() }); return }
      for (const n of ['pointerenter', 'focus']) a.addEventListener(n, () => move.timeScale(1).play())
      for (const n of ['pointerleave', 'blur']) a.addEventListener(n, () => move.timeScale(1.6).reverse())
    })
  }
  /** the footer: the rows of seats come in, and a light follows the pointer */
  function seats () {
    const box = $('.seats'); if (!box) return
    // it starts when a good part of it is on the screen, never before, and is ready to start again once it has left the screen
    new IntersectionObserver((L) => { const e = L[L.length - 1]; if (e.intersectionRatio >= .38) box.classList.add('in'); else if (!e.isIntersecting) box.classList.remove('in') }, { threshold: [0, .38] }).observe(box)
    if (KE.reduced || !matchMedia('(hover: hover)').matches) return
    const svg = $('svg', box), lit = $('.seats-lit', box); box.parentElement.addEventListener('pointermove', (e) => { const m = svg.getScreenCTM(); if (!m) return; lit.style.setProperty('--x', ((e.clientX - m.e) / m.a).toFixed(1) + 'px'); lit.style.setProperty('--y', ((e.clientY - m.f) / m.d).toFixed(1) + 'px') }, { passive: true })
  }
  /** Read more: on phones a text shows its first two lines, the button below it opens the rest */
  $$('.brief').forEach((box) => {
    const text = $('p', box), knob = $('.fold-knob', box), say = $('span', knob)
    const fits = () => { if (!box.classList.contains('open')) box.classList.toggle('whole', text.scrollHeight <= text.clientHeight + 2) }; document.fonts.ready.then(fits); addEventListener('resize', fits)      // nothing is hidden: no button
    knob.addEventListener('click', () => {
      const open = !box.classList.contains('open'), was = text.offsetHeight; knob.setAttribute('aria-expanded', open); say.textContent = open ? 'Read less' : 'Read more'; gsap.killTweensOf(text, 'height'); text.style.height = ''
      box.classList.toggle('open', open); const now = text.offsetHeight; if (KE.reduced) return
      if (!open) box.classList.add('open', 'folding')                                                                    // all lines stay until it is closed
      gsap.fromTo(text, { height: was }, { height: now, duration: .55, ease: 'power3.inOut', onComplete: () => { text.style.height = ''; if (!open) box.classList.remove('open', 'folding') } })
    })
  })
  KE.motion = function () {
    once($$('[data-in]'), (e) => e.classList.add('in'))
    if (KE.strip) { KE.strip($('.strip')); KE.carpet($('.carpet')); KE.cut($('.cut')); } seats(); if (KE.reduced) return
    heads(); pictures(); services()
  }
})()

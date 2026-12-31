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
    const box = $('.offer'); if (!box) return
    const A = $$('a', box), P = $$('.offer-pics img', box), pointer = matchMedia('(hover: hover) and (min-width: 901px)'); let now = -1
    const show = (i) => {
      if (i === now || i < 0) return; const old = P[now], up = i > now; now = i; A.forEach((a, k) => a.classList.toggle('on', k === i))
      P.forEach((p, k) => { gsap.killTweensOf(p); p.classList.toggle('now', k === i); p.classList.toggle('was', p === old); if (k !== i && p !== old) gsap.set(p, { clearProps: 'all' }) }); if (!old || KE.reduced) return
      gsap.fromTo(P[i], { clipPath: up ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', scale: 1.14 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1, ease: EASE, onComplete: () => { if (old !== P[now]) old.classList.remove('was') } }); gsap.fromTo(old, { yPercent: 0 }, { yPercent: up ? -9 : 9, duration: 1, ease: EASE })
    }
    show(0); A.forEach((a, i) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(i) }); a.addEventListener('focus', () => show(i)) })
    const near = () => { if (pointer.matches) return; const m = innerHeight * .62; let b = 0, d = 1e9; A.forEach((a, i) => { const r = a.getBoundingClientRect(), q = Math.abs(r.top + r.height / 2 - m); if (q < d) { d = q; b = i } }); show(b) }
    addEventListener('scroll', near, { passive: true }); near(); if (KE.reduced) return
    gsap.from($$('.offer-name', box), { yPercent: 60, opacity: 0, duration: SLOW, ease: EASE, stagger: .07, clearProps: 'transform,opacity', scrollTrigger: { trigger: box, start: 'top 82%', once: true } })
  }
  /** the footer: the rows of seats come in, and a light follows the pointer */
  function seats () {
    const box = $('.seats'); if (!box) return; once([box], () => box.classList.add('in'), '-8%'); if (KE.reduced || !matchMedia('(hover: hover)').matches) return
    const svg = $('svg', box), lit = $('.seats-lit', box); box.parentElement.addEventListener('pointermove', (e) => { const m = svg.getScreenCTM(); if (!m) return; lit.style.setProperty('--x', ((e.clientX - m.e) / m.a).toFixed(1) + 'px'); lit.style.setProperty('--y', ((e.clientY - m.f) / m.d).toFixed(1) + 'px') }, { passive: true })
  }
  KE.motion = function () {
    once($$('[data-in]'), (e) => e.classList.add('in'))
    if (KE.strip) { KE.strip($('.strip')); KE.carpet($('.carpet')); KE.cut($('.cut')); KE.shots($('.hero-shots')) } services(); seats(); if (KE.reduced) return
    heads(); pictures()
  }
})()

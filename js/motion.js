/* Motion of the sections after the film, and of the other pages. There are only a few kinds of movement on the page, all with the same curve:
   lines slide in, pictures open, hairlines draw, large pictures drift a little. */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], EASE = 'expo.out', SLOW = 1.2
  /** calls f once, when the element reaches the screen */
  const once = (els, f, edge = '-12%') => { const o = new IntersectionObserver((L) => { for (const e of L) if (e.isIntersecting) { o.unobserve(e.target); f(e.target) } }, { rootMargin: `0px 0px ${edge} 0px` }); els.forEach(e => o.observe(e)) }

  function heads () {
    document.fonts.ready.then(() => $$('[data-lines]').forEach((el) => SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'row', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 128, stagger: .1, duration: SLOW, ease: EASE, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) })))
    const w = $('.wordmark span'); if (w) gsap.fromTo(w, { yPercent: 70 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top 100%', end: 'bottom 96%', scrub: .6 } })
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
  /** the page with the four services: each word comes up from its own line, and its picture opens beside it */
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
  /** one large picture, changed by the text that is being read */
  function materials () {
    if (!$('.materials')) return
    const pics = $$('.swatch img'), items = $$('.material'); let now = -1, top = 2
    pics.forEach(p => { p.style.zIndex = 'auto' })
    const show = (i, down) => {
      if (i === now) return; const a = pics[i], b = pics[now]; pics.forEach(p => p.classList.remove('was')); if (b) { b.classList.replace('now', 'was') } a.classList.add('now'); a.style.zIndex = ++top; now = i
      if (!b || ECO.reduced) return
      gsap.killTweensOf(pics, 'clipPath,scale'); gsap.set(pics.filter(p => p !== a), { clipPath: 'none', scale: 1 }); gsap.fromTo(a, { clipPath: down ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', scale: 1.14 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.25, ease: EASE, clearProps: 'clipPath' })
    }
    show(0)
    items.forEach((m, i) => ScrollTrigger.create({ trigger: m, start: 'top 62%', end: 'bottom 62%', onEnter: () => show(i, true), onEnterBack: () => show(i, false) }))
    // the other pictures wait until the section comes near
    once([$('.materials')], () => pics.forEach(p => { p.loading = 'eager' }), '60%')
  }

  ECO.motion = function () {
    $$('.marks [data-in], .block [data-in]').forEach(e => e.style.setProperty('--i', [...e.parentElement.children].indexOf(e))); $$('.plan-rows path').forEach((p, i) => p.style.setProperty('--i', i))
    once($$('[data-in], .clients'), (e) => e.classList.add('in')); once($$('.clients'), (e) => e.classList.add('near'), '90%'); if ($('.end-plan')) new IntersectionObserver((e) => $('.end').classList.toggle('in', e[0].isIntersecting)).observe($('.end-plan'))
    materials(); if (ECO.reduced) return
    heads(); pictures(); services()
  }
})()

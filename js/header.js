/* The header on every page: the menu for small screens, and a bar that takes the colors of the section below it.
   Also: links between the pages when the site is opened by double click. */
(function () {
  'use strict'
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], html = document.documentElement
  const top = $('.top'), burger = $('.burger'), menuBox = $('#menu'), filmOn = () => html.classList.contains('film')
  const H = KE.header = { top, lenis: null }

  // ---- menu for small screens
  H.menu = function (open) {
    if (burger.getAttribute('aria-expanded') === String(open)) return
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu'); menuBox.classList.toggle('open', open); top.classList.toggle('open', open)
    if (H.lenis) open ? H.lenis.stop() : H.lenis.start(); document.body.style.overflow = open ? 'hidden' : ''
  }
  burger.addEventListener('click', () => H.menu(burger.getAttribute('aria-expanded') !== 'true'))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuBox.classList.contains('open')) { H.menu(false); burger.focus() } })
  matchMedia('(min-width: 1001px)').addEventListener('change', () => H.menu(false)); addEventListener('pageshow', (e) => { if (e.persisted) H.menu(false) })
  $$('.menu > a').forEach((a, i) => a.style.setProperty('--i', i))

  // ---- the bar is clear over the first screen, compact and solid from then on
  const bar = () => top.classList.toggle('solid', scrollY > innerHeight * .09)
  addEventListener('scroll', bar, { passive: true }); bar()
  const parts = $$('main > [data-tone], .end'), inside = new Set(), under = new IntersectionObserver((L) => {
    for (const e of L) e.isIntersecting ? inside.add(e.target) : inside.delete(e.target)
    const el = parts.filter(e => inside.has(e)).pop(); if (!el) return                                    // where two overlap, the later one lies on top
    top.dataset.tone = el.dataset.tone; top.classList.toggle('glass', !(filmOn() && el.classList.contains('reel')))
  }, { rootMargin: '-4% 0px -95.5% 0px' })
  parts.forEach(e => under.observe(e))

  // ---- opened by double click: a browser does not look for index.html in a folder by itself
  if (location.protocol === 'file:') document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]'); if (!a || !a.href.startsWith('file:')) return
    const u = new URL(a.href); if (!u.pathname.endsWith('/')) return; e.preventDefault(); u.pathname += 'index.html'; location.href = u.href
  }, true)
})()

/* The words of the film. They sit on the same timeline as the building, the light and the camera,
   so everything moves together, forwards and backwards. Times are film times (1 = one step of scrolling), W() turns the walk time of a reel into film time (js/stories.js). */
(function () {
  'use strict'
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)]
  const STEPS = [[1.0, 1.95], [1.95, 3.25], [3.25, 5.0], [5.0, 6.15], [6.15, 7.35]]
  const words = (tl, reel) => {
    const own = (sel) => sel && $(`.veil-${reel} ${sel}`)
    return {
      set: (sel, v, at) => tl.set(sel, v, at),
      /** a chapter text comes in piece by piece and leaves as one */
      chapter: (id, a, b, shade, strength = 1) => {
        shade = own(shade)
        const box = $('#' + id), parts = box.querySelectorAll('.copy > *, .four')
        tl.set(box, { visibility: 'visible' }, a)
        tl.fromTo(parts, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .34, stagger: .07, ease: 'power2.out', immediateRender: true }, a)
        if (shade) tl.fromTo(shade, { opacity: 0 }, { opacity: strength, duration: .45, ease: 'power1.inOut', immediateRender: false }, a - .15)
        if (b) {
          tl.to(box.querySelector('.copy'), { y: -40, opacity: 0, duration: .32, ease: 'power1.in' }, b)
          if (shade) tl.to(shade, { opacity: 0, duration: .45, ease: 'power1.inOut' }, b)
          tl.set(box, { visibility: 'hidden' }, b + .33)
        }
      },
      /** one line of a chapter that says little: it comes, stays and goes on its own. shade: how dark the picture gets below it */
      line: (box, sel, a, b, shade, strength = 1) => {
        box = $('#' + box); shade = own(shade); const el = box.querySelectorAll(sel)
        tl.set(box, { visibility: 'visible' }, a); tl.fromTo(el, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .2, stagger: .05, ease: 'power2.out', immediateRender: true }, a)
        if (shade) tl.fromTo(shade, { opacity: 0 }, { opacity: strength, duration: .24, ease: 'power1.inOut', immediateRender: false }, a - .06)
        if (b) { tl.to(el, { y: -22, autoAlpha: 0, duration: .15, ease: 'power1.in' }, b); if (shade) tl.to(shade, { opacity: 0, duration: .24, ease: 'power1.inOut' }, b); tl.set(box, { visibility: 'hidden' }, b + .16) }
      }
    }
  }
  ECO.filmTexts = {
    opening (tl) {
      const W = (t) => ECO.film(t, 1), { set, chapter, line } = words(tl, 'opening'), foot = $('.veil-opening .shade-foot')
      // the headline leaves upwards, the row below it downwards, and the camera begins to show the hall
      tl.to('.hint', { autoAlpha: 0, duration: .22 }, .06); tl.to('.tune', { autoAlpha: 0, duration: .2 }, .06)
      tl.to('.hero-head', { y: () => -innerHeight * .2, duration: .95, ease: 'power1.in' }, .08); tl.to('.hero-head', { opacity: 0, duration: .5, ease: 'power1.in' }, .36)
      tl.to('.hero-base', { y: () => innerHeight * .1, opacity: 0, duration: .5, ease: 'power1.in' }, .06); tl.set('.hero', { visibility: 'hidden' }, 1.24)
      // names of the building stages
      set('.steps', { visibility: 'visible' }, 1.05); tl.fromTo('.steps', { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: true }, 1.05); tl.to('.steps', { opacity: 0, duration: .3 }, 7.15); tl.fromTo(foot, { opacity: 0 }, { opacity: .55, duration: .5, immediateRender: true }, 1.6); tl.to(foot, { opacity: 0, duration: .4 }, 7.05); set('.steps', { visibility: 'hidden' }, 7.46)
      $$('.steps li').forEach((li, i) => { const [a, b] = STEPS[i]; tl.fromTo(li, { '--p': 0 }, { '--p': 1, duration: b - a, immediateRender: true }, a); tl.fromTo(li, { color: 'rgba(181, 197, 194, .5)' }, { color: '#F4F3EF', duration: .15, immediateRender: true }, a) })
      // one sentence in two halves over the finished hall
      line('hall', '.see', 7.75, 0, '.shade-corner', .9); line('hall', '.feel', 8.1, 0); tl.to('#hall .see, #hall .feel', { y: -22, autoAlpha: 0, duration: .16, ease: 'power1.in' }, 8.62); tl.to('.veil-opening .shade-corner', { opacity: 0, duration: .3 }, 8.62)
      chapter('wood', W(8.95), W(9.62), '.shade-left', 1)
      // the same hall without treatment, side by side, and finished again
      line('untreated', '.copy > *', W(11.3), W(12.2), '.shade-corner', 1); line('compare', '.half', W(12.5), W(13.55), '.shade-halves', .85); line('calm', '.copy > *', W(13.95), W(14.75), '.shade-corner', 1)
      // the passage and the home theatre: a name and one sentence. The components are told by the annotations (js/stories.js, js/annotation.js)
      line('passage', '.copy > *', W(16.9), W(17.4), '.shade-corner', .85); line('home-theatre', '.copy > *', W(20.0), W(20.8), '.shade-corner', .7)
      line('listening', '.copy > *', W(21.6), W(22.25), '.shade-corner', 1)
    },
    office (tl) {
      const W = (t) => ECO.film(t, 2), { chapter, line } = words(tl, 'office')
      line('office-bare', '.copy > *', .02, 1.0, '.shade-corner', .85); chapter('office-ceiling', 1.3, 2.08, '.shade-foot', 1); chapter('partition', W(3.35), W(4.75), '.shade-left', 1); line('office-calm', '.copy > *', W(6.42), W(7.08), '.shade-corner', 1)
    },
    classroom (tl) {
      const W = (t) => ECO.film(t, 3), { line } = words(tl, 'classroom')
      line('class-bare', '.copy > *', .02, .98, '.shade-corner', .85); line('class-ceiling', '.copy > *', 1.25, 2.08, '.shade-corner', .9); line('last-row', '.copy > *', W(3.45), W(4.38), '.shade-corner', 1)
    }
  }
})()

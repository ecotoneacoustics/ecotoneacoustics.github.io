/* The opening of a visit: the logo forms in the middle of the screen (all of its movement is in css/style.css, .loader), then the page opens behind it.
   It is shown once in a visit, and on the landing page always, because the hall is loaded behind it. The script at the head of tools/pages/_page.html decides that.
   KE.opening.formed: the logo is complete. KE.opening.open(): let the page in, called by js/page.js as soon as the hall is there; the other pages open by themselves. */
(function () {
  'use strict'
  const html = document.documentElement, box = document.querySelector('.loader'), last = box && box.querySelector('.kay path:nth-child(4)'), on = html.classList.contains('forming'), wait = (ms) => new Promise(r => setTimeout(r, ms))
  // the last stroke of the letter is the end of the drawing. The clock is only there in case a browser does not report it
  const formed = !on || !last ? Promise.resolve() : Promise.race([Promise.all(last.getAnimations().map(a => a.finished.catch(() => {}))).then(() => wait(160)), wait(2600)])
  let done = null
  const open = () => done || (done = formed.then(() => {
    if (!on) return
    // the finished logo is put into both halves of the screen, a line of light runs along the seam, and the halves leave: one up, one down (css: .leaf, .seam)
    const svg = box.querySelector('svg')
    for (const side of ['up', 'down']) { const leaf = document.createElement('div'); leaf.className = `leaf ${side}`; leaf.append(svg.cloneNode(true)); box.append(leaf) }
    const seam = document.createElement('i'); seam.className = 'seam'; box.append(seam); svg.remove(); void box.offsetWidth
    html.classList.add('formed'); setTimeout(() => { html.classList.remove('forming', 'formed'); box.remove() }, 1950)
  }))
  KE.opening = { on, formed, open }
  if (html.classList.contains('film')) return
  // the first picture of the page should be there when it opens, but nobody waits long for it
  const first = document.querySelector('main img[fetchpriority=high]'); Promise.race([Promise.all([document.fonts.ready, first && first.decode ? first.decode().catch(() => {}) : 0]), wait(3200)]).then(open)
})()

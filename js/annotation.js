/* The one annotation on the screen: a thin line from the words to the component, and small numbers where layers or places are named.
   Words: li data-beat in index.html. When and where: js/stories.js. How far it has come out follows from the film time alone, so it goes back in when you scroll back. There is never more than one. */
(function () {
  'use strict'
  const { clamp, smooth } = ECO
  ECO.Annotation = class {
    constructor (box) {
      this.box = box; this.lines = [...box.querySelectorAll('polyline')]; this.ring = box.querySelector('.told-end'); this.numbers = [...box.querySelectorAll('.told-number')]; this.sides = { left: box.querySelector('.told-left'), right: box.querySelector('.told-right') }
      this.items = ECO.BEATS.map(b => { const el = document.querySelector(`[data-beat="${b.id}"]`); if (el && b.side === 'right') el.classList.add('right'); return el && { b, el, rule: el.querySelector('.rule'), parts: [...el.children].filter(e => !e.classList.contains('rule')) } }); this.on = null; this.size()
    }
    size () { this.small = matchMedia('(max-aspect-ratio: 37/40)').matches; for (const i of this.items) if (i) i.at = null }
    /** upright screens: where the words of each annotation begin, as a share of the height of the picture */
    tops (height) { return this.small ? this.items.map(i => i ? (i.rule.getBoundingClientRect().top - i.el.closest('.view').getBoundingClientRect().top) / height : 0) : null }
    /** spots: beat, then x, y, in sight for the end of the line and for each number, as the picture on screen has them */
    draw (spots, reel, clock) {
      const it = spots.length ? this.items[spots[0]] : null, b = it && it.b; if (!it || b.reel !== reel) return this.clear()
      const p = smooth((clock - b.first) / .2) * (1 - smooth((clock - b.last + .12) / .11)); if (p < .004) return this.clear()
      if (this.on !== it) { this.clear(); this.on = it; it.el.classList.add('on'); it.el.style.visibility = this.box.style.visibility = 'visible' }
      it.parts.forEach((e, i) => { const q = smooth(p * (1.5 + i * .12) - .12 * i - .1 * (i > 0)); e.style.opacity = q.toFixed(3); e.style.transform = `translate3d(0, ${((1 - q) * 14).toFixed(1)}px, 0)` })
      it.rule.style.setProperty('--draw', smooth(p * 2.2).toFixed(3))
      const side = this.small ? 'left' : b.side; for (const k in this.sides) this.sides[k].style.opacity = k === side ? p.toFixed(3) : 0
      if (!it.at) { const r = it.el.getBoundingClientRect(), k = document.createRange(); k.selectNodeContents(it.el.querySelector('.kind')); it.at = { left: r.left, right: r.right, kind: k.getBoundingClientRect().right, y: it.rule.getBoundingClientRect().top + .5 } }                       // measured once: the words stand still while they are read
      const at = it.at, x = spots[1], y = spots[2], seen = spots[3] && x > 4 && x < innerWidth - 4 && y > 54 && y < (this.small ? at.y - 6 : innerHeight - 20); let way = ''
      if (seen) {
        let a, e; if (this.small) { const u = clamp(x, at.kind + 12, at.right - 2); a = [u, at.y]; e = [u, Math.min(at.y, y + Math.abs(x - u))] }      // upright: straight up from the hairline, beside the small line above the title, then to the component
        else { const to = side === 'left' ? 1 : -1, from = to > 0 ? at.right : at.left, bend = x - to * Math.abs(y - at.y) * .8; a = [from, at.y]; e = [to > 0 ? Math.max(from + 18, Math.min(bend, x)) : Math.min(from - 18, Math.max(bend, x)), at.y] }
        way = `${a[0].toFixed(1)},${a[1].toFixed(1)} ${e[0].toFixed(1)},${e[1].toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`; const long = Math.hypot(e[0] - a[0], e[1] - a[1]) + Math.hypot(x - e[0], y - e[1]), q = smooth(p * 2 - .86)
        for (const l of this.lines) l.style.strokeDasharray = `${(long * q).toFixed(1)} ${(long + 9).toFixed(1)}`; this.ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${b.marks.length && b.point === b.marks[0] ? 0 : smooth(p * 3 - 2).toFixed(3)})`
      }
      for (const l of this.lines) l.setAttribute('points', way); this.ring.style.visibility = seen ? 'visible' : 'hidden'
      this.numbers.forEach((e, i) => { const k = 4 + i * 3, on = spots[k + 2] && spots[k] > 8 && spots[k] < innerWidth - 8 && spots[k + 1] > 62 && spots[k + 1] < (this.small ? at.y - 14 : innerHeight - 10), q = on ? smooth(p * 3 - 1.4 - .25 * i) : 0; e.style.visibility = q > .01 ? 'visible' : 'hidden'; if (on) e.style.transform = `translate3d(${spots[k].toFixed(1)}px, ${spots[k + 1].toFixed(1)}px, 0) scale(${q.toFixed(3)})` })
    }
    clear () { if (!this.on) return; this.on.el.classList.remove('on'); this.on.el.style.visibility = this.box.style.visibility = 'hidden'; this.ring.style.visibility = ''; for (const e of this.numbers) e.style.visibility = ''; this.on = null }
  }
})()

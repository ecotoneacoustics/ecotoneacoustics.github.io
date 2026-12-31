/* The five themes. The panel opens from the palette button in the header (on phones from the menu). Pointing at a theme shows it on the page behind;
   choosing it keeps it, also on the other pages and the next visit (localStorage "khushnuma-look"). The colours themselves are at the top of css/style.css.
   Whoever draws with colours of the theme listens to the event "khushnuma:look" */
(function () {
  'use strict'
  const root = document.documentElement, box = document.getElementById('looks'), KEY = 'khushnuma-look'; if (!box) return
  const L = [...box.querySelectorAll('.look')], openers = [...document.querySelectorAll('.look-open, [data-looks]')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let kept = root.dataset.theme || 'studio', from = null, clock = 0
  const show = (id) => {
    if (root.dataset.theme === id) return
    if (!calm) { root.classList.add('recolour'); clearTimeout(clock); clock = setTimeout(() => root.classList.remove('recolour'), 620) }
    root.dataset.theme = id; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(root).getPropertyValue('--slate').trim()
    dispatchEvent(new CustomEvent('khushnuma:look', { detail: id }))
  }
  const mark = () => L.forEach(b => { const on = b.dataset.to === kept; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1 })
  const keep = (id) => { kept = id; try { localStorage.setItem(KEY, id) } catch (e) {} show(id); mark() }
  const open = (by) => { from = by; box.hidden = false; void box.offsetWidth; box.classList.add('on'); openers.forEach(b => b.setAttribute('aria-expanded', true)); mark(); L.find(b => b.dataset.to === kept).focus({ preventScroll: true }) }
  const shut = (back) => { if (box.hidden || !box.classList.contains('on')) return; box.classList.remove('on'); openers.forEach(b => b.setAttribute('aria-expanded', false)); show(kept); setTimeout(() => { if (!box.classList.contains('on')) box.hidden = true }, 320); if (back && from) (from.offsetParent ? from : document.querySelector('.burger') || from).focus({ preventScroll: true }) }
  openers.forEach(b => { b.setAttribute('aria-expanded', false); b.addEventListener('click', () => box.classList.contains('on') ? shut(true) : open(b)) })
  box.querySelector('.looks-shut').addEventListener('click', () => shut(true))
  L.forEach((b, i) => {
    b.addEventListener('click', () => keep(b.dataset.to)); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(b.dataset.to) })
    b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = L[(i + d + L.length) % L.length]; keep(n.dataset.to); n.focus() })
  })
  box.querySelector('.looks-list').addEventListener('pointerleave', () => show(kept))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('on')) { e.stopPropagation(); shut(true) } }, true)
  document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target) && !openers.some(b => b.contains(e.target))) shut(false) })
  document.addEventListener('focusin', (e) => { if (box.classList.contains('on') && !box.contains(e.target) && !openers.some(b => b.contains(e.target))) shut(false) })
  addEventListener('storage', (e) => { if (e.key === KEY && e.newValue && L.some(b => b.dataset.to === e.newValue)) { kept = e.newValue; show(kept); mark() } })
  dispatchEvent(new CustomEvent('khushnuma:look', { detail: kept }))
})()

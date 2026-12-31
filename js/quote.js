/* The quotation list: what was chosen on the Products and VR pages. It stays in this browser (localStorage) until the enquiry is sent.
   Quote.list(), add({ id, name, kind, choice, image, link }), drop(id), amount(id, text), empty(), text(), on(fn) */
(() => {
  const root = document.documentElement.dataset.root || '', KEY = 'khushnuma-quote-1', $$ = s => [...document.querySelectorAll(s)], heard = []
  let list = []
  const read = () => { try { const q = JSON.parse(localStorage.getItem(KEY)); list = Array.isArray(q) ? q.filter(x => x && x.id && x.name) : [] } catch (e) { list = [] } }
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(list)) } catch (e) {} }
  const show = fresh => {
    $$('.picked').forEach(a => {
      const b = a.querySelector('b'); b.hidden = !list.length; b.textContent = list.length; a.classList.toggle('new', false)
      a.href = root + (list.length ? 'products/#quote' : 'contact/#enquiry'); a.setAttribute('aria-label', list.length ? `Inquiry: ${list.length} ${list.length === 1 ? 'product' : 'products'} on your list` : 'Inquiry')      // with products on the list it opens the list, otherwise the form
      if (fresh) { void a.offsetWidth; a.classList.add('new') }
    })
    heard.forEach(f => f(list))
  }
  window.Quote = {
    list: () => list.slice(), has: id => list.some(q => q.id === id),
    add(q) { const i = list.findIndex(x => x.id === q.id); if (i < 0) list.push(q); else list[i] = { ...list[i], ...q }; store(); show(i < 0) },
    drop(id) { list = list.filter(q => q.id !== id); store(); show() },
    amount(id, t) { const q = list.find(x => x.id === id); if (q) { q.amount = t.trim().slice(0, 40); store() } },
    empty() { list = []; store(); show() },
    text: () => list.map((q, i) => `${i + 1}. ${q.name}${q.choice ? ': ' + q.choice : ''}${q.amount ? ' (' + q.amount + ')' : ''}`).join('\n'),
    on(f) { heard.push(f); f(list) }
  }
  read(); show()
  addEventListener('storage', e => { if (e.key === KEY) { read(); show() } })
  addEventListener('pageshow', e => { if (e.persisted) { read(); show() } })
})()

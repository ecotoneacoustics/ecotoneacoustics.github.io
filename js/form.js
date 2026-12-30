/* The enquiry form.
   On Netlify, with "form detection" switched on, it sends the enquiry with the documents straight to Khushnuma (Netlify Forms, no server of our own).
   Everywhere else, and when the visitor prefers it, it writes the message and opens WhatsApp or the mail program with it. Those two cannot take documents along, so the page says which ones to add there.
   How it knows: Netlify takes the word data-netlify out of the form when it has understood it. As long as the word is there, nobody would receive the form.
   Links can fill in a part: contact/?for=ceilings chooses a service, &like=felt-maze names a project. */
(function () {
  'use strict'
  const form = document.getElementById('enquiry'); if (!form) return
  const $ = (s, b = form) => b.querySelector(s), $$ = (s, b = form) => [...b.querySelectorAll(s)], done = document.getElementById('enquiry-done'), ask = new URLSearchParams(location.search)
  const field = (n) => form.elements[n], value = (n) => field(n).value.trim(), needs = () => $$('[name=need]:checked').map(e => e.value), direct = !form.hasAttribute('data-netlify') && location.protocol !== 'file:'; let last = null

  // ---- what the link brought along
  const wish = (ask.get('for') || '').split(','); $$('[name=need]').forEach(e => { if (wish.includes(e.dataset.id)) e.checked = true })
  try { const name = JSON.parse(document.getElementById('project-names').textContent)[ask.get('like')]; if (name) field('about').value = `Something like your project "${name}".\n` } catch (e) { /* no list of names on this page */ }

  // ---- the door beside the form: it opens a little further with every answer
  const door = document.querySelector('.bench[data-model=portal]')
  const open = () => { if (!door || !door.place) return; const n = !!value('name') + !!value('reply') + !!needs().length + (value('about').length > 12); door.place.set([.16, .34, .56, .78, 1][n]) }
  form.addEventListener('input', open); addEventListener('load', () => setTimeout(open, 900))
  if (door) new IntersectionObserver((e) => { if (e[0].isIntersecting && form.hidden === false) setTimeout(open, 60) }).observe(door)

  // ---- the products from the quotation list (js/quote.js)
  const chosen = document.getElementById('chosen'), Q = window.Quote, products = () => Q ? Q.text() : ''
  if (chosen && Q) {
    const L = $('ul', chosen), more = $('.chosen-more', chosen), FEW = 3; let all = false, count = 0      // a long list shows its first three lines, the button opens the rest
    const cut = () => { [...L.children].forEach((li, i) => { li.hidden = !all && i >= FEW }); more.hidden = count <= FEW; more.setAttribute('aria-expanded', all); $('span', more).textContent = all ? 'Show fewer' : `Show all ${count}`; chosen.classList.toggle('all', all && count > FEW) }
    more.addEventListener('click', () => {
      const from = L.offsetHeight; all = !all; if (!all) L.scrollTop = 0; cut(); const to = L.offsetHeight
      if (L.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) L.animate([{ height: from + 'px', overflow: 'hidden' }, { height: to + 'px', overflow: 'hidden' }], { duration: 520, easing: 'cubic-bezier(.16, 1, .3, 1)' })
      if (!all && chosen.getBoundingClientRect().top < 0) chosen.scrollIntoView({ block: 'start' })
    })
    const line = (q) => {
      const li = document.createElement('li'), a = document.createElement('a'), t = document.createElement('span'), s = document.createElement('small'), m = document.createElement('input'), x = document.createElement('button'), root = document.documentElement.dataset.root || '../'
      if (q.image && /^[\w/.-]+$/.test(q.image)) { const i = new Image(); i.src = root + q.image; i.alt = ''; i.width = 72; i.height = 54; a.append(i) } a.href = root + 'products/#' + encodeURIComponent(q.product || ''); t.textContent = q.name; s.textContent = q.choice || ''; t.append(s); a.append(t)
      m.type = 'text'; m.placeholder = 'Amount, m²'; m.value = q.amount || ''; m.maxLength = 40; m.setAttribute('aria-label', `Amount of ${q.name}`); m.addEventListener('input', () => Q.amount(q.id, m.value))
      x.type = 'button'; x.setAttribute('aria-label', `Take ${q.name} off the list`); x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14"/></svg>'; x.addEventListener('click', () => Q.drop(q.id)); li.append(a, m, x); return li
    }
    Q.on((list) => { chosen.hidden = !list.length; count = list.length; if (count <= FEW) all = false; const y = L.scrollTop; L.replaceChildren(...list.map(line)); L.scrollTop = y; $('[data-count]', chosen).textContent = `(${count})`; cut() })
    if (Q.list().length) field('about').placeholder = 'For example: a meeting room, about 5 by 7 m, needed in March'
  }

  // ---- the documents
  const MOST = 5, ROOM = 7e6, KINDS = 'pdf dwg dxf skp ifc rvt jpg jpeg png webp heic heif gif tif tiff doc docx xls xlsx csv ppt pptx odt ods txt rtf zip'.split(' ')
  const box = document.getElementById('papers'), pick = $('[type=file]', box), list = $('.papers-list', box), note = document.getElementById('wrong-papers'); let papers = []
  const size = (n) => n < 1e3 ? '1 KB' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB', kind = (f) => (/\.([a-z0-9]{1,5})$/i.exec(f.name) || [0, ''])[1].toLowerCase(), sum = () => papers.reduce((s, p) => s + p.file.size, 0)
  pick.multiple = true

  function row (p, fixed) {
    const li = document.createElement('li'), a = document.createElement('i'), n = document.createElement('span'), s = document.createElement('small'); a.textContent = kind(p.file).slice(0, 4); a.setAttribute('aria-hidden', 'true'); n.textContent = p.file.name; s.textContent = size(p.file.size); li.append(a, n, s)
    if (!fixed) { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Remove ${p.file.name}`); b.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14"/></svg>'; b.addEventListener('click', () => { const i = papers.indexOf(p); papers.splice(i, 1); note.textContent = ''; draw(); ($$('button', list)[Math.min(i, papers.length - 1)] || pick).focus() }); li.append(b) }
    return li
  }
  const draw = () => { list.replaceChildren(...papers.map(p => row(p))); list.hidden = !papers.length }

  // a photo from a phone has 3 to 12 MB. For the enquiry 2400 points are plenty, so it is made smaller here, before it travels
  async function lighter (f) {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 1.2e6) return f
    try {
      const img = await createImageBitmap(f, { imageOrientation: 'from-image' }), k = Math.min(1, 2400 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); img.close()
      const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .84)); return b && b.size < f.size * .9 ? new File([b], f.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : f
    } catch (e) { return f }
  }
  async function add (files) {
    const no = []; note.textContent = ''; box.classList.add('busy')
    for (const f of files) {
      if (papers.some(p => p.name === f.name && p.size === f.size)) continue
      if (papers.length >= MOST) { no.push(`"${f.name}" was not added, because an enquiry takes ${MOST} files. Several files fit into one ZIP.`); break }
      if (!KINDS.includes(kind(f))) { no.push(`"${f.name}" was not added. Please use PDF, DWG, DXF, SKP, photos, Office files or ZIP.`); continue }
      if (!f.size) { no.push(`"${f.name}" was not added, because it is empty.`); continue }
      const file = await lighter(f)
      if (sum() + file.size > ROOM) { no.push(`"${f.name}" (${size(file.size)}) was not added, because the documents together may have 7 MB. Send it by WhatsApp or email, or put a link to it into the text.`); continue }
      papers.push({ file, name: f.name, size: f.size })
    }
    box.classList.remove('busy'); note.textContent = no.join('\n'); draw()
  }
  pick.addEventListener('change', async () => { const L = [...pick.files]; pick.value = ''; await add(L) })
  let over = 0; const drag = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files')      // the whole form takes them, the field shows where they go
  form.addEventListener('dragenter', (e) => { if (drag(e)) { e.preventDefault(); over++; box.classList.add('over') } }); form.addEventListener('dragover', (e) => { if (drag(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy' } })
  form.addEventListener('dragleave', (e) => { if (drag(e) && --over <= 0) { over = 0; box.classList.remove('over') } }); form.addEventListener('drop', (e) => { if (drag(e)) { e.preventDefault(); over = 0; box.classList.remove('over'); add([...e.dataTransfer.files]) } })
  for (const n of ['dragover', 'drop']) addEventListener(n, (e) => { if (drag(e)) e.preventDefault() })      // dropped beside the form: the browser must not leave the page for the file

  // ---- the message
  function text (way) {
    const about = value('about')
    return ['Hello Khushnuma,', `my name is ${value('name')}.`, needs().length && `I need: ${needs().join(', ')}.`, products() && `Please quote for:\n${products()}`, about && `About the project: ${about}`, `You can reach me at ${value('reply')}.`, way !== 'direct' && papers.length && `Documents: ${papers.map(p => p.name).join(', ')}`].filter(Boolean).join('\n')
  }
  const wrong = (n, words) => { words ? field(n).setAttribute('aria-invalid', 'true') : field(n).removeAttribute('aria-invalid'); document.getElementById('wrong-' + n).textContent = words }
  const isMail = (s) => /^\S+@\S+\.\S+$/.test(s)
  function check () {
    const n = value('name'), r = value('reply'), bad = { name: n ? '' : 'Please tell us your name.', reply: !r ? 'Please leave a phone number or an email address, so that we can answer.' : !/\S+@\S+\.\S+/.test(r) && r.replace(/\D/g, '').length < 7 ? 'This does not look like a phone number or an email address. Please check it.' : '' }
    for (const k in bad) wrong(k, bad[k]); const first = Object.keys(bad).find(k => bad[k]); if (first) field(first).focus(); return !first
  }
  form.addEventListener('input', (e) => { if (e.target.value && e.target.getAttribute('aria-invalid')) wrong(e.target.name, '') })

  // ---- three ways: straight to us, WhatsApp, mail
  const send = (way) => { const t = encodeURIComponent(text(way)); last = way; if (way === 'mail') location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Project enquiry')}&body=${t.replace(/%0A/g, '%0D%0A')}`; else window.open(`https://wa.me/${form.dataset.whatsapp}?text=${t}`, '_blank', 'noopener') }
  function finish (way) {   // sent straight to us, the list of products is emptied; with WhatsApp and mail it stays until a new enquiry is started
    $('pre', done).textContent = text(way); $$('[data-way]', done).forEach(e => { e.hidden = !e.dataset.way.split(' ').includes(way) }); $('[data-reply]', done).textContent = value('reply')
    $('[data-papers]', done).hidden = !papers.length; $('.papers-list', done).replaceChildren(...papers.map(p => row(p, true)))
    form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); if (door && door.place) door.place.set(1)
    if (done.getBoundingClientRect().top < 80 || done.getBoundingClientRect().top > innerHeight * .7) done.scrollIntoView({ block: 'center' })
  }
  const go = $('[type=submit]'), wait = $('.sending'), sorry = document.getElementById('wrong-send'); let on = false
  function busy (is) { on = is; form.setAttribute('aria-busy', is); go.setAttribute('aria-disabled', is); $('span', go).textContent = is ? 'Sending' : 'Submit'; wait.hidden = !is; $$('[data-send], .papers button, .papers input').forEach(e => { e.disabled = is }) }
  function straight () {
    if (on || !check()) return; const d = new FormData(), r = value('reply'), x = new XMLHttpRequest(), bar = $('progress', wait), say = $('p', wait); sorry.textContent = ''
    d.append('form-name', form.getAttribute('name')); d.append('subject', `Project enquiry from ${value('name')}`); d.append('company-website', value('company-website'))
    d.append('name', value('name')); d.append('reply', r); if (isMail(r)) d.append('email', r); d.append('need', needs().join(', ')); d.append('products', products()); d.append('about', value('about')); papers.forEach((p, i) => d.append(`document-${i + 1}`, p.file, p.file.name))
    busy(true); bar.value = 0; say.textContent = papers.length ? 'Your documents are being sent.' : 'Your enquiry is being sent.'; bar.hidden = !papers.length
    const fail = (why) => { busy(false); sorry.textContent = `${why} Nothing is lost: please try again, or send it by WhatsApp or email.`; go.focus() }
    x.open('POST', location.pathname); x.timeout = 45e3; x.upload.onprogress = (e) => { if (e.lengthComputable) bar.value = e.loaded / e.total * 100 }
    x.onload = () => { if (x.status >= 200 && x.status < 400) { busy(false); last = 'direct'; finish('direct'); if (Q) Q.empty() } else fail('The enquiry could not be delivered.') }
    x.onerror = () => fail('There was no connection.'); x.ontimeout = () => fail(papers.length ? 'Sending the documents took too long. A slow connection carries fewer or smaller files.' : 'Sending took too long.'); x.send(d)
  }
  const other = (way) => { if (check()) { sorry.textContent = ''; send(way); finish(way) } }
  form.addEventListener('submit', (e) => { e.preventDefault(); direct ? straight() : other('mail') }); $$('[data-send]').forEach(b => b.addEventListener('click', () => other(b.dataset.send)))
  // the address under the buttons: always there to read, and a click takes along what is already written
  const post = $('.send-mail a'), bare = post.href
  post.addEventListener('click', () => { const s = [value('about'), products() && `Please quote for:\n${products()}`, value('name') && `Name: ${value('name')}`].filter(Boolean).join('\n\n'); post.href = s ? `${bare}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(s).replace(/%0A/g, '%0D%0A')}` : bare })
  draw()

  // ---- afterwards: open it again, copy it, change it, or start a new one
  $('[data-again]', done).addEventListener('click', () => send(last)); $('[data-back]', done).addEventListener('click', () => { done.hidden = true; form.hidden = false; field('name').focus() })
  $('[data-new]', done).addEventListener('click', () => { const n = value('name'), r = value('reply'); form.reset(); if (Q) Q.empty(); field('name').value = n; field('reply').value = r; papers = []; draw(); done.hidden = true; form.hidden = false; open(); field('about').focus() })
  $('[data-copy]', done).addEventListener('click', async (e) => {
    const b = e.currentTarget, say = (s) => { b.textContent = s; setTimeout(() => { b.textContent = 'Copy the text' }, 2200) }
    try { await navigator.clipboard.writeText(text(last)); say('Copied') } catch (x) { const r = document.createRange(); r.selectNodeContents($('pre', done)); getSelection().removeAllRanges(); getSelection().addRange(r); say('Text is selected') }
  })
})()

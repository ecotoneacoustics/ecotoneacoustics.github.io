/* The enquiry form.
   It sends the enquiry with the documents straight to Khushnuma (services/enquiry.ts). Where nobody would receive it, and when the visitor prefers it, it writes the message and opens WhatsApp
   or the mail program with it. Those two cannot take documents along, so the page says which ones to add there.
   Links can fill in a part: contact/?for=ceilings chooses a service, &like=felt-maze names a project. */

import { $ as pick, $$ as pickAll } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { mountChosenProducts } from '@/features/contact/chosen-products'
import { mountDocuments } from '@/features/contact/documents'
import { quote } from '@/features/quote/quote-store'
import { canDeliver, sendEnquiry, type EnquiryProblem } from '@/services/enquiry'

const problem = (why: EnquiryProblem, withDocuments: boolean): string =>
  why === 'offline'
    ? 'There was no connection.'
    : why !== 'slow'
      ? 'The enquiry could not be delivered.'
      : withDocuments
        ? 'Sending the documents took too long. A slow connection carries fewer or smaller files.'
        : 'Sending took too long.'

/** projects: their names by slug, for links that say "something like this" */
export function mountEnquiryForm(scope: Scope, projects: Record<string, string>): void {
  const form: any = document.getElementById('enquiry')
  if (!form) return
  mountChosenProducts(scope, form)
  const documents = mountDocuments(scope, form)
  scope.delay(() => void canDeliver(), 1500)
  const $ = (s, b: ParentNode = form) => pick(s, b),
    $$ = (s, b: ParentNode = form) => pickAll(s, b),
    done = document.getElementById('enquiry-done')!,
    ask = new URLSearchParams(location.search)
  const field = (n) => form.elements[n],
    value = (n) => field(n).value.trim(),
    needs = () => $$('[name=need]:checked').map((e) => e.value)
  let last: any = null

  // ---- what the link brought along
  const wish = (ask.get('for') || '').split(',')
  $$('[name=need]').forEach((e) => {
    if (wish.includes(e.dataset.id)) e.checked = true
  })
  const like = projects[ask.get('like') ?? '']
  if (like) field('about').value = `Something like your project "${like}".\n`

  // ---- the door beside the form: it opens a little further with every answer
  const door = $('.bench[data-model=portal]')
  const open = () => {
    if (!door || !door.place) return
    const n = [value('name'), value('reply'), needs().length, value('about').length > 12].filter(Boolean).length
    door.place.set([0.16, 0.34, 0.56, 0.78, 1][n])
  }
  scope.on(form, 'input', open)
  if (document.readyState === 'complete') scope.delay(open, 900)
  else scope.on(window, 'load', () => scope.delay(open, 900))
  if (door)
    scope
      .watch(
        new IntersectionObserver((e) => {
          if (e[0].isIntersecting && form.hidden === false) scope.delay(open, 60)
        }),
      )
      .observe(door)

  // ---- the message
  function text(way) {
    const about = value('about')
    return [
      'Hello Khushnuma,',
      `my name is ${value('name')}.`,
      needs().length && `I need: ${needs().join(', ')}.`,
      quote.text() && `Please quote for:\n${quote.text()}`,
      about && `About the project: ${about}`,
      `You can reach me at ${value('reply')}.`,
      way !== 'direct' &&
        documents.list().length &&
        `Documents: ${documents
          .list()
          .map((p) => p.name)
          .join(', ')}`,
    ]
      .filter(Boolean)
      .join('\n')
  }
  const wrong = (n, words) => {
    words ? field(n).setAttribute('aria-invalid', 'true') : field(n).removeAttribute('aria-invalid')
    document.getElementById('wrong-' + n)!.textContent = words
  }
  const isMail = (s) => /^\S+@\S+\.\S+$/.test(s)
  function check() {
    const n = value('name'),
      r = value('reply'),
      bad = {
        name: n ? '' : 'Please tell us your name.',
        reply: !r
          ? 'Please leave a phone number or an email address, so that we can answer.'
          : !/\S+@\S+\.\S+/.test(r) && r.replace(/\D/g, '').length < 7
            ? 'This does not look like a phone number or an email address. Please check it.'
            : '',
      }
    for (const k in bad) wrong(k, bad[k])
    const first = Object.keys(bad).find((k) => bad[k])
    if (first) field(first).focus()
    return !first
  }
  scope.on(form, 'input', (e) => {
    if (e.target.value && e.target.getAttribute('aria-invalid')) wrong(e.target.name, '')
  })

  // ---- three ways: straight to us, WhatsApp, mail
  const send = (way) => {
    const t = encodeURIComponent(text(way))
    last = way
    if (way === 'mail')
      location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Project enquiry')}&body=${t.replace(/%0A/g, '%0D%0A')}`
    else window.open(`https://wa.me/${form.dataset.whatsapp}?text=${t}`, '_blank', 'noopener')
  }
  function finish(way) {
    // sent straight to us, the list of products is emptied; with WhatsApp and mail it stays until a new enquiry is started
    $('pre', done).textContent = text(way)
    $$('[data-way]', done).forEach((e) => {
      e.hidden = !e.dataset.way.split(' ').includes(way)
    })
    $('[data-reply]', done).textContent = value('reply')
    $('[data-papers]', done).hidden = !documents.list().length
    $('.papers-list', done).replaceChildren(...documents.lines())
    form.hidden = true
    done.hidden = false
    done.focus({ preventScroll: true })
    if (door && door.place) door.place.set(1)
    if (done.getBoundingClientRect().top < 80 || done.getBoundingClientRect().top > innerHeight * 0.7)
      done.scrollIntoView({ block: 'center' })
  }
  const go = $('[type=submit]'),
    wait = $('.sending'),
    sorry = document.getElementById('wrong-send')!
  let on = false
  function busy(is) {
    on = is
    form.setAttribute('aria-busy', is)
    go.setAttribute('aria-disabled', is)
    $('span', go).textContent = is ? 'Sending' : 'Submit'
    wait.hidden = !is
    $$('[data-send], .papers button, .papers input').forEach((e) => {
      e.disabled = is
    })
  }
  async function straight() {
    if (on || !check()) return
    const bar = $('progress', wait)
    const r = value('reply')
    sorry.textContent = ''
    busy(true)
    bar.value = 0
    bar.hidden = !documents.list().length
    $('p', wait).textContent = documents.list().length
      ? 'Your documents are being sent.'
      : 'Your enquiry is being sent.'
    const enquiry = {
      name: value('name'),
      reply: r,
      email: isMail(r) ? r : undefined,
      need: needs(),
      products: quote.text(),
      about: value('about'),
      documents: documents.list(),
      trap: value('company-website'),
    }
    try {
      await scope.hold(sendEnquiry(enquiry, (percent) => (bar.value = percent), scope.signal))
      busy(false)
      last = 'direct'
      finish('direct')
      quote.empty()
    } catch (why) {
      busy(false)
      sorry.textContent = `${problem(why as EnquiryProblem, documents.list().length > 0)} Nothing is lost: please try again, or send it by WhatsApp or email.`
      go.focus()
    }
  }
  const other = (way) => {
    if (check()) {
      sorry.textContent = ''
      send(way)
      finish(way)
    }
  }
  scope.on(form, 'submit', (e) => {
    e.preventDefault()
    // where nobody would receive the form, the message goes the way of mail
    void canDeliver().then((direct) => (direct ? straight() : other('mail')))
  })
  $$('[data-send]').forEach((b) => scope.on(b, 'click', () => other(b.dataset.send)))
  // the address under the buttons: always there to read, and a click takes along what is already written
  const post = $('.send-mail a'),
    bare = post.href
  scope.on(post, 'click', () => {
    const s = [
      value('about'),
      quote.text() && `Please quote for:\n${quote.text()}`,
      value('name') && `Name: ${value('name')}`,
    ]
      .filter(Boolean)
      .join('\n\n')
    post.href = s
      ? `${bare}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(s).replace(/%0A/g, '%0D%0A')}`
      : bare
  })

  // ---- afterwards: open it again, copy it, change it, or start a new one
  scope.on($('[data-again]', done), 'click', () => send(last))
  scope.on($('[data-back]', done), 'click', () => {
    done.hidden = true
    form.hidden = false
    field('name').focus()
  })
  scope.on($('[data-new]', done), 'click', () => {
    const n = value('name'),
      r = value('reply')
    form.reset()
    quote.empty()
    field('name').value = n
    field('reply').value = r
    documents.clear()
    done.hidden = true
    form.hidden = false
    open()
    field('about').focus()
  })
  scope.on($('[data-copy]', done), 'click', async (e) => {
    const b = e.currentTarget,
      say = (s) => {
        b.textContent = s
        scope.delay(() => {
          b.textContent = 'Copy the text'
        }, 2200)
      }
    try {
      await navigator.clipboard.writeText(text(last))
      say('Copied')
    } catch (x) {
      const r = document.createRange()
      r.selectNodeContents($('pre', done))
      getSelection()!.removeAllRanges()
      getSelection()!.addRange(r)
      say('Text is selected')
    }
  })
}

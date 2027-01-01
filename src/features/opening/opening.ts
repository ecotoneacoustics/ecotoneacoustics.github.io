/* The opening of a visit: the logo forms in the middle of the screen (all of its movement is in the styles, .loader), then the whole black screen slides up and the page stands behind it.
   It is shown once in a visit, and on the landing page always, because the hall is loaded behind it. On the first page of a visit the small script in the head (first-paint.ts) decides that,
   before anything is painted. */

import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'

export interface Opening {
  /** the black screen is there */
  on: boolean
  /** the logo is complete */
  formed: Promise<void>
  /** let the page in */
  open(): Promise<void>
}

const settled = (list: Animation[]) => Promise.all(list.map((a) => a.finished.catch(() => {})))

/** again: show it now, also when this is not the first page of the visit */
export function beginOpening(scope: Scope, { again = false } = {}): Opening {
  const html = document.documentElement
  const box = $('.loader')
  if (again && box) html.classList.add('forming')
  const on = html.classList.contains('forming')
  const last = box?.querySelector('.kay path:nth-child(4)')
  const gone = () => html.classList.remove('forming', 'formed')
  scope.end(gone)
  // the last stroke of the letter is the end of the drawing. The clock is only there in case a browser does not report it
  const formed: Promise<void> =
    !on || !last
      ? Promise.resolve()
      : Promise.race([settled(last.getAnimations()).then(() => scope.wait(160)), scope.wait(2600)])
  let done: Promise<void> | null = null
  const open = () =>
    (done ??= scope.hold(formed).then(() => {
      if (!on) return
      html.classList.add('formed') // the black screen leaves in one piece, upwards, and takes the finished logo along
      const lifts = box.getAnimations().filter((a) => a.animationName === 'lift')
      void Promise.race([settled(lifts).then(() => scope.wait(40)), scope.wait(2400)]).then(gone)
    }))
  return { on, formed, open }
}

/** a page without a film opens by itself, as soon as its first picture is there. Nobody waits long for it */
export function openWithPicture(scope: Scope, opening: Opening): void {
  const first = $('main img[fetchpriority=high]')
  const ready = Promise.all([document.fonts.ready, first?.decode ? first.decode().catch(() => {}) : 0])
  void Promise.race([ready, scope.wait(3200)]).then(opening.open)
}

/** the pages behind the landing page */
export function mountOpening(scope: Scope): void {
  openWithPicture(scope, beginOpening(scope))
}

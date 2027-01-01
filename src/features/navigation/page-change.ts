/* Going from page to page without loading the website again. The new page opens from its lower edge and the old one gives way (::view-transition in the styles).
   1. A link or the back button begins the change. 2. Next.js fetches the new page while the old one stays as it is.
   3. React wants to show it: PageGate holds it back until the browser has a picture of the old one. 4. The new page is there, its scripts have started: the two pictures move. */

import { toggleMenu } from '@/features/navigation/header'
import { LEAVE, visit } from '@/features/navigation/visit'
import { jumpTo } from '@/features/scroll/smooth-scroll'

interface Change {
  /** React may show the new page */
  allowed: Promise<void>
  allow(): void
  /** the new page is complete */
  done(): void
  started: boolean
}
let change: Change | null = null

export function beginPageChange(by: 'link' | 'history'): void {
  if (by === 'link') {
    window.dispatchEvent(new Event(LEAVE))
    history.scrollRestoration = 'manual' // the place on a page is restored in arrive(), not by the browser while the old page is still there
  }
  visit.begins(by)
  if (change && !change.started) return // another link before the first page has arrived
  let allow = () => {}
  const allowed = new Promise<void>((ok) => {
    allow = ok
  })
  change = { allowed, allow, done: () => {}, started: false }
}

/** for PageGate, while React prepares a page: what it has to wait for */
export function pageAllowed(): Promise<void> | null {
  const c = change
  if (!c) return null
  if (!c.started) {
    c.started = true
    setTimeout(() => swap(c))
  }
  return c.allowed
}
function swap(c: Change): void {
  const show = () => {
    c.allow()
    return new Promise<void>((ok) => {
      c.done = ok
      setTimeout(ok, 3000)
    })
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) void show()
  else document.startViewTransition(show).ready.catch(() => {}) // the window is hidden, or its size has changed: then without movement
}

/** The new page is in the document. `start` starts its scripts */
export function arrive(start: () => void): void {
  const c = change
  change = null
  visit.arrived(location.pathname)
  if (!c) return start()
  const html = document.documentElement
  html.classList.add('arriving') // header and menu take their new look at once
  toggleMenu(false)
  ;(document.activeElement as HTMLElement | null)?.blur()
  jumpTo(0)
  start()
  const place = visit.returns() ? history.state?.y : undefined
  if (place && !html.classList.contains('film')) jumpTo(place)
  setTimeout(() => {
    c.done()
    requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('arriving')))
  })
}

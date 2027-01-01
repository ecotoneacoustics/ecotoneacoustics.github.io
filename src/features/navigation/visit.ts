/* How the visitor came to the page that is open: by a link, or back to a page they had already seen. Pages use it to open at the place where they were left. */

import type { Scope } from '@/lib/scope'

/** sent to the window just before a page is left by a link on the website */
export const LEAVE = 'page-leave'

let kind: 'load' | 'link' | 'history' = 'load'
let path = typeof location === 'undefined' ? '' : location.pathname

export const visit = {
  /** a page is about to open */
  begins(by: 'link' | 'history'): void {
    kind = by
  },
  /** it is there */
  arrived(pathname: string): void {
    path = pathname
  },
  /** was this page open before, so that it should open where it was left? */
  returns(): boolean {
    if (kind !== 'load') return kind === 'history'
    const [e] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    return /reload|back_forward/.test(e?.type ?? '')
  },
  /** the back button stays on the same page, only the place on it is another one */
  stays(): boolean {
    return location.pathname === path
  },
}

/** Keeps the place on the page in the history of the browser, so that its back button leads there again. read: what has to be known */
export function keepPlace(scope: Scope, read: () => object | null): void {
  let timer = 0
  const note = () => {
    clearTimeout(timer)
    const place = visit.stays() && read()
    if (place) history.replaceState(place, '')
  }
  scope.on(window, LEAVE, note)
  scope.on(window, 'pagehide', note)
  scope.on(
    window,
    'scroll',
    () => {
      clearTimeout(timer)
      timer = scope.delay(note, 250)
    },
    { passive: true },
  )
  scope.end(() => clearTimeout(timer))
}

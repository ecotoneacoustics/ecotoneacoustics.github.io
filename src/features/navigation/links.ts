/* Links from page to page. Next.js fetches and shows the pages, this decides how: with the movement between them, and with the page fetched as soon as one points at a link. */

import { BASE_PATH } from '@/lib/asset-url'
import { SITE } from '@/config/site'
import type { Scope } from '@/lib/scope'
import { beginPageChange } from '@/features/navigation/page-change'
import { visit } from '@/features/navigation/visit'

interface Router {
  push(href: string, options: { scroll: boolean }): void
  prefetch(href: string): void
}

/** the page of this website a link leads to. Files, other websites, and the VR page, which is a document of its own, are left to the browser */
function pageLink(a: HTMLAnchorElement | null): string | null {
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.origin !== location.origin)
    return null
  const path = a.pathname
  if (!path.startsWith(`${BASE_PATH}/`) || /\.\w+$/.test(path) || path.startsWith(BASE_PATH + SITE.vr)) return null
  return path.slice(BASE_PATH.length) + a.search + a.hash
}

export function mountLinks(scope: Scope, router: Router): void {
  scope.on(
    document,
    'click',
    (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]')
      const href = pageLink(a)
      if (!a || !href) return
      e.preventDefault() // so the link itself does nothing
      if (a.pathname !== location.pathname) {
        beginPageChange('link')
        router.push(href, { scroll: false })
      } else if (!a.hash) location.assign(a.href) // the page that is open, once more from the beginning
      // a place on this page: smooth-scroll.ts, film-page.ts
    },
    { capture: true },
  )
  // comes before Next.js sees it
  scope.on(window, 'popstate', () => {
    if (!visit.stays()) beginPageChange('history')
  })
  // the page is fetched when somebody is about to open it, not for every link on the screen
  let wait = 0
  const fetched = new Set<string>()
  const fetchPage = (href: string) => {
    if (fetched.has(href)) return
    fetched.add(href)
    router.prefetch(href)
  }
  const linkOf = (e: Event) => pageLink((e.target as Element).closest?.<HTMLAnchorElement>('a[href]'))?.split('#')[0]
  scope.on(
    document,
    'pointerover',
    (e) => {
      clearTimeout(wait)
      const href = linkOf(e)
      if (href) wait = scope.delay(() => fetchPage(href), 80)
    },
    { passive: true },
  )
  for (const n of ['pointerdown', 'focusin'])
    scope.on(
      document,
      n,
      (e) => {
        const href = linkOf(e)
        if (href) fetchPage(href)
      },
      { passive: true },
    )
  // when the whole website is loaded again, the browser itself returns to the last place
  scope.on(window, 'pagehide', () => {
    if (!document.documentElement.classList.contains('film')) history.scrollRestoration = 'auto'
  })
}

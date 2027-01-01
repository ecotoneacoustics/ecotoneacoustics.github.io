/* What is the same on every page. */

export const SITE = {
  name: 'Khushnuma Enterprise',
  locale: 'en_IN',
  language: 'en',
  color: '#2B2B2A',
  title: 'Khushnuma Enterprise | Acoustic and interior solutions',
  vr: '/vr-visualisation/',
}
export interface Page {
  id: string
  name: string
  href: string
  /** the tone of its first section: the bar has the right colors from the first moment */
  tone: 'light' | 'dark'
}
/** the menu, in its order */
export const PAGES: Page[] = [
  { id: 'home', name: 'Home', href: '/', tone: 'dark' },
  { id: 'about', name: 'About Us', href: '/about/', tone: 'light' },
  { id: 'services', name: 'Services', href: '/services/', tone: 'light' },
  { id: 'products', name: 'Products', href: '/products/', tone: 'dark' },
  { id: 'projects', name: 'Projects', href: '/projects/', tone: 'light' },
  { id: 'vr', name: 'VR Visualisation', href: '/vr-visualisation/', tone: 'dark' },
  { id: 'contact', name: 'Contact Us', href: '/contact/', tone: 'light' },
]
/** pages that are in no menu, and that search engines leave out */
const OTHERS: Page[] = [
  { id: 'privacy', name: 'Privacy Policy', href: '/privacy-policy/', tone: 'light' },
  { id: 'terms', name: 'Terms & Conditions', href: '/terms/', tone: 'light' },
]
/** the page an address belongs to: a project belongs to Projects. Nothing for an address that does not exist */
export const pageOf = (pathname: string): Page | undefined =>
  pathname === '/' ? PAGES[0] : [...PAGES.slice(1), ...OTHERS].find((p) => `${pathname}/`.startsWith(p.href))

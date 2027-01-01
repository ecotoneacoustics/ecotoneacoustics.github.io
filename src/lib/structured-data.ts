/* Facts for search engines in the words of schema.org. Only what the company has confirmed: no ratings, prices, opening hours or years.
   They go onto a page with <JsonLd>. */

import { SITE } from '@/config/site'
import { fullUrl } from '@/lib/seo'
import type { Company, Product, Project, Service } from '@/types/content'

const COMPANY_ID = `${fullUrl('/')}#company`
const company = { '@id': COMPANY_ID }

/** the company itself, on the landing page and on Contact Us */
export const companyData = (c: Company) => ({
  '@type': 'GeneralContractor',
  '@id': COMPANY_ID,
  name: SITE.name,
  description: c.text,
  url: fullUrl('/'),
  logo: fullUrl('/assets/images/khushnuma-icon.png'),
  image: fullUrl('/assets/images/share/khushnuma.jpg'),
  telephone: [c.phoneLink, c.phone2Link],
  email: c.mail,
  address: {
    '@type': 'PostalAddress',
    streetAddress: c.officeParts.street,
    addressLocality: c.officeParts.city,
    postalCode: c.officeParts.code,
    addressRegion: c.officeParts.state,
    addressCountry: c.officeParts.country,
  },
  areaServed: { '@type': 'State', name: c.officeParts.state },
})

export const websiteData = () => ({
  '@type': 'WebSite',
  name: SITE.name,
  url: fullUrl('/'),
  inLanguage: SITE.locale.replace('_', '-'),
  publisher: company,
})

/** where a page stands: Home, then the given steps */
export const breadcrumbData = (...steps: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...steps].map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: fullUrl(path),
  })),
})

export const serviceData = (s: Service) => ({
  '@type': 'Service',
  name: s.name,
  description: s.lead,
  url: fullUrl(`/services/${s.id}/`),
  image: fullUrl(`/assets/images/share/service-${s.id}.jpg`),
  provider: company,
})

export const projectData = (p: Project) => ({
  '@type': 'CreativeWork',
  name: p.title,
  description: p.overview[0],
  genre: p.kind,
  url: fullUrl(`/projects/${p.slug}/`),
  image: p.photos.map(({ n }) => fullUrl(`/assets/images/projects/${n}.webp`)),
  creator: company,
})

const listData = (name: string, items: { name: string; path: string }[]) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: fullUrl(item.path),
  })),
})
export const servicesData = (all: Service[]) =>
  listData(
    'Services',
    all.map((s) => ({ name: s.name, path: `/services/${s.id}/` })),
  )
export const projectsData = (all: Project[]) =>
  listData(
    'Projects',
    all.map((p) => ({ name: p.title, path: `/projects/${p.slug}/` })),
  )
export const productsData = (all: Product[]) =>
  listData(
    'Products',
    all.map((p) => ({ name: p.name, path: `/products/#${p.id}` })),
  )

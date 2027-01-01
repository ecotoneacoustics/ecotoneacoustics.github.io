import type { MetadataRoute } from 'next'
import { env } from '@/config/env'
import { PAGES } from '@/config/site'
import { fullUrl } from '@/lib/seo'
import { getProjects } from '@/services/projects'
import { getServices } from '@/services/services'

export const dynamic = 'force-static'

/** /sitemap.xml: every page that search engines may show. It needs the address of the website, without it the list stays empty */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!env.siteUrl) return []
  const [services, projects] = await Promise.all([getServices(), getProjects()])
  return [
    ...PAGES.map(({ href }) => ({ url: fullUrl(href), priority: href === '/' ? 1 : 0.8 })),
    ...services.map(({ id }) => ({
      url: fullUrl(`/services/${id}/`),
      priority: 0.7,
      images: [fullUrl(`/assets/images/share/service-${id}.jpg`)],
    })),
    ...projects.map(({ slug, photos }) => ({
      url: fullUrl(`/projects/${slug}/`),
      priority: 0.6,
      images: photos.map(({ n }) => fullUrl(`/assets/images/projects/${n}.webp`)),
    })),
  ]
}

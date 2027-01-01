import type { MetadataRoute } from 'next'
import { env } from '@/config/env'
import { fullUrl } from '@/lib/seo'

export const dynamic = 'force-static'

/** /robots.txt: everything may be read */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(env.siteUrl && { sitemap: fullUrl('/sitemap.xml') }),
  }
}

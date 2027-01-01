/* What search engines and shared links are told about a page. */

import type { Metadata, Viewport } from 'next'
import { env } from '@/config/env'
import { SITE } from '@/config/site'
import { publicUrl } from '@/lib/asset-url'

interface PageInfo {
  /** its name. The name of the company is added */
  title: string
  text: string
  /** address, with a slash at both ends */
  path: string
  /** picture of a shared link, 1200 by 630, in assets/images/share */
  picture?: string
  /** false: search engines should leave it out */
  index?: boolean
  type?: 'website' | 'article'
}

/** the whole address of a page or a file. Without NEXT_PUBLIC_SITE_URL there is none */
export const fullUrl = (path: string): string => `${env.siteUrl}${publicUrl(path.replace(/^\//, ''))}`

/** search engines show about 160 letters: as many whole sentences as fit */
function short(text: string, most = 165): string {
  const fits = text.slice(0, most + 1).match(/^.*[.?!](?=\s|$)/)
  return text.length <= most || !fits ? text : fits[0]
}

export function pageMetadata({
  title,
  text: long,
  path,
  picture = 'khushnuma',
  index = true,
  type = 'website',
}: PageInfo): Metadata {
  const text = short(long)
  const whole = title === SITE.title ? title : `${title} | ${SITE.name}`
  const images = [{ url: fullUrl(`/assets/images/share/${picture}.jpg`), width: 1200, height: 630 }]
  return {
    title: whole,
    description: text,
    ...(!index && { robots: { index: false } }),
    // a canonical link and the pictures of shared links only work with the whole address
    ...(env.siteUrl && { alternates: { canonical: fullUrl(path) } }),
    openGraph: {
      type,
      title: whole,
      description: text,
      siteName: SITE.name,
      locale: SITE.locale,
      ...(env.siteUrl && { url: fullUrl(path), images }),
    },
    twitter: { card: 'summary_large_image', title: whole, description: text, ...(env.siteUrl && { images }) },
  }
}

/** the same on all pages */
export const siteMetadata: Metadata = {
  ...(env.siteUrl && { metadataBase: new URL(env.siteUrl) }),
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: publicUrl('assets/images/khushnuma-icon.svg'), type: 'image/svg+xml' },
      { url: publicUrl('assets/images/khushnuma-icon.png'), sizes: '180x180' },
    ],
    apple: publicUrl('assets/images/khushnuma-icon.png'),
  },
  // phone numbers are links already
  formatDetection: { telephone: false },
}
export const siteViewport = (themeColor: string): Viewport => ({
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor,
})

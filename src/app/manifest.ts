import type { MetadataRoute } from 'next'
import { SITE } from '@/config/site'
import { publicUrl } from '@/lib/asset-url'
import { getCompany } from '@/services/company'

export const dynamic = 'force-static'

/** /manifest.webmanifest: name, icon and color when somebody puts the website on the home screen of a phone */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  return {
    name: SITE.name,
    short_name: 'Khushnuma',
    description: (await getCompany()).text,
    start_url: publicUrl(''),
    display: 'browser',
    theme_color: SITE.color,
    background_color: SITE.color,
    icons: [
      { src: publicUrl('assets/images/khushnuma-icon.png'), sizes: '180x180', type: 'image/png' },
      { src: publicUrl('assets/images/khushnuma-icon.svg'), sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}

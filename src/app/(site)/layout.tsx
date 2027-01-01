import type { ReactNode } from 'react'
import { SiteDocument } from '@/components/layout/site-document'
import { SITE } from '@/config/site'
import { siteMetadata, siteViewport } from '@/lib/seo'
import '@/styles/site.css'

export const metadata = siteMetadata
export const viewport = siteViewport(SITE.color)

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>
}

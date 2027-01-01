import { InnerPage } from '@/components/layout/inner-page'
import { LostPage } from '@/components/layout/lost-page'
import { PageControls } from '@/components/layout/page-controls'
import { SiteDocument } from '@/components/layout/site-document'
import { SITE } from '@/config/site'
import { pageMetadata, siteMetadata, siteViewport } from '@/lib/seo'
import '@/styles/site.css'

export const metadata = {
  ...siteMetadata,
  ...pageMetadata({ title: 'Page not found', text: 'This page does not exist.', path: '/404/', index: false }),
  alternates: undefined,
}
export const viewport = siteViewport(SITE.color)

/** For an address that does not exist */
export default function GlobalNotFound() {
  return (
    <SiteDocument lost>
      <InnerPage name="404" controls={<PageControls />}>
        <LostPage />
      </InnerPage>
    </SiteDocument>
  )
}

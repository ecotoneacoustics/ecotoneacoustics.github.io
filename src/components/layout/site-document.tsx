import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { Loader } from '@/components/layout/loader'
import { NoScript } from '@/components/layout/no-script'
import { SiteControls } from '@/components/layout/site-controls'
import { publicUrl } from '@/lib/asset-url'
import { SITE } from '@/config/site'
import { firstPaintScript } from '@/features/opening/first-paint'
import { fonts } from '@/fonts'
import { getCompany } from '@/services/company'

/** The document of all pages with header and footer. It stays while one goes from page to page, only what is between the two changes.
    lost: this address does not exist, so no entry of the menu is marked */
export async function SiteDocument({ children, lost }: { children: ReactNode; lost?: boolean }) {
  const { phone, phoneLink, phone2, phone2Link, whatsapp, mail } = await getCompany()
  return (
    // the script in the head adds classes before React starts
    <html lang={SITE.language} className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: firstPaintScript(publicUrl('')) }} />
      </head>
      <body>
        <NoScript />
        <Loader />
        <a className="skip" href="#start">
          Skip to the content
        </a>
        <SiteControls />
        <Header company={{ phone, phoneLink, phone2, phone2Link, whatsapp, mail }} lost={lost} />
        {children}
        <Footer />
      </body>
    </html>
  )
}

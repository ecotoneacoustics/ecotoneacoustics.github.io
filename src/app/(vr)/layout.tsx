import type { ReactNode } from 'react'
import { NoScript } from '@/components/layout/no-script'
import { ButtonLink } from '@/components/ui/button-link'
import { SITE } from '@/config/site'
import { fonts } from '@/fonts'
import { siteMetadata, siteViewport } from '@/lib/seo'
import '@/styles/site.css'
import '@/styles/vr.css'

export const metadata = siteMetadata
export const viewport = siteViewport('#0C0C0C')

/** The document of the VR page: one room over the whole screen, without header and footer */
export default function VrLayout({ children }: { children: ReactNode }) {
  return (
    // the script takes vr-loading away when the room is there
    <html lang={SITE.language} className={`vr-page vr-loading ${fonts}`} suppressHydrationWarning>
      <body className="slate">
        <NoScript
          other={
            <ButtonLink href="/products/" look="line">
              See the products
            </ButtonLink>
          }
        />
        {children}
      </body>
    </html>
  )
}

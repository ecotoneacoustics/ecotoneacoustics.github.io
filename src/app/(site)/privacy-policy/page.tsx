import { PrivacyText } from '@/components/legal/privacy-text'
import { PageControls } from '@/components/layout/page-controls'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  text: 'How this website of Khushnuma Enterprise handles personal information.',
  path: '/privacy-policy/',
  index: false,
})

export default function PrivacyPage() {
  return (
    <InnerPage name="privacy" controls={<PageControls />}>
      <PrivacyText />
    </InnerPage>
  )
}

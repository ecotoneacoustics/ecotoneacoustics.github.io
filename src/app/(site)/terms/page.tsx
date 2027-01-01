import { TermsText } from '@/components/legal/terms-text'
import { PageControls } from '@/components/layout/page-controls'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Terms & Conditions',
  text: 'Terms and conditions of Khushnuma Enterprise.',
  path: '/terms/',
  index: false,
})

export default function TermsPage() {
  return (
    <InnerPage name="terms" controls={<PageControls />}>
      <TermsText />
    </InnerPage>
  )
}

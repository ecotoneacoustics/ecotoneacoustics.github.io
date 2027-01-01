import { ContactOpen } from '@/components/contact/contact-open'
import { ContactPlaces } from '@/components/contact/contact-places'
import { ContactControls } from '@/components/contact/contact-controls'
import { getProjects } from '@/services/projects'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, companyData } from '@/lib/structured-data'
import { getCompany } from '@/services/company'

export const metadata = pageMetadata({
  title: 'Contact Us',
  text: 'Tell Khushnuma Enterprise about your room. Office and godown in Sarkhej, Ahmedabad, phone, WhatsApp, email and a short enquiry form.',
  path: '/contact/',
})

export default async function ContactPage() {
  const facts = [companyData(await getCompany()), breadcrumbData({ name: 'Contact Us', path: '/contact/' })]
  const names = Object.fromEntries((await getProjects()).map((p) => [p.slug, p.title]))
  return (
    <InnerPage name="contact" controls={<ContactControls names={names} />} facts={facts}>
      <ContactOpen />
      <ContactPlaces />
    </InnerPage>
  )
}

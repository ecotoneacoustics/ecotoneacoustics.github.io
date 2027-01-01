import { ServicesOpen } from '@/components/services/services-open'
import { ServicesStage } from '@/components/services/services-stage'
import { ServicesEnd } from '@/components/services/services-end'
import { ServicesControls } from '@/components/services/services-controls'
import { ServiceSwitcher } from '@/components/services/service-switcher'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, servicesData } from '@/lib/structured-data'
import { getServices } from '@/services/services'

export const metadata = pageMetadata({
  title: 'Services',
  text: 'Cinema and auditorium acoustics, false ceilings, plaster of Paris, drywall partitions, wall panelling, acoustic and thermal insulation, access flooring and more by Khushnuma Enterprise.',
  path: '/services/',
})

export default async function ServicesPage() {
  const facts = [servicesData(await getServices()), breadcrumbData({ name: 'Services', path: '/services/' })]
  return (
    <InnerPage name="services" controls={<ServicesControls />} beside={<ServiceSwitcher />} facts={facts}>
      <ServicesOpen />
      <ServicesStage />
      <ServicesEnd />
    </InnerPage>
  )
}

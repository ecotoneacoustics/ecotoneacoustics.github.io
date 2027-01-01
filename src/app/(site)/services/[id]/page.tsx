import { notFound } from 'next/navigation'
import { InnerPage } from '@/components/layout/inner-page'
import { PageControls } from '@/components/layout/page-controls'
import { ServiceDetail } from '@/components/services/service-detail'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, serviceData } from '@/lib/structured-data'
import { getService, getServices } from '@/services/services'

type Props = PageProps<'/services/[id]'>

/** the pages that are made in advance */
export const generateStaticParams = async () => (await getServices()).map(({ id }) => ({ id }))
export const dynamicParams = false

async function serviceOf({ params }: Props) {
  return (await getService((await params).id)) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { id, name, line } = await serviceOf(props)
  return pageMetadata({
    title: `${name} | Services`,
    text: line,
    path: `/services/${id}/`,
    picture: `service-${id}`,
  })
}

export default async function ServicePage(props: Props) {
  const service = await serviceOf(props)
  const { id, name } = service
  const steps = breadcrumbData({ name: 'Services', path: '/services/' }, { name, path: `/services/${id}/` })
  return (
    <InnerPage name="service" mainClass="sd" controls={<PageControls />} facts={[serviceData(service), steps]}>
      <ServiceDetail service={service} />
    </InnerPage>
  )
}

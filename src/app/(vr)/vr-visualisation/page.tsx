import { VrControls } from '@/components/vr/vr-controls'
import { VrScene } from '@/components/vr/vr-scene'
import { JsonLd } from '@/components/ui/json-ld'
import { SITE } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData } from '@/lib/structured-data'
import { getRoomCatalogue } from '@/services/products'

export const metadata = pageMetadata({
  title: 'VR: Visualise Your Space',
  text: 'Walk through an auditorium, a mini theatre, an office or a classroom and change carpets, panels, ceilings, light and wall colours in real time.',
  path: SITE.vr,
  picture: 'vr',
})

export default async function VrPage() {
  const range = await getRoomCatalogue()
  return (
    <>
      <VrControls range={range} />
      <VrScene />
      <JsonLd data={[breadcrumbData({ name: 'VR Visualisation', path: SITE.vr })]} />
    </>
  )
}

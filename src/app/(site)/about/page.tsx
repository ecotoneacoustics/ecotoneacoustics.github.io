import { AboutHero } from '@/components/about/about-hero'
import { AboutFigures } from '@/components/about/about-figures'
import { AboutClients } from '@/components/about/about-clients'
import { AboutSectors } from '@/components/about/about-sectors'
import { AboutManner } from '@/components/about/about-manner'
import { AboutSteps } from '@/components/about/about-steps'
import { AboutClose } from '@/components/about/about-close'
import { AboutControls } from '@/components/about/about-controls'
import { HERO_PHOTOS } from '@/components/about/about-hero'
import { getHeroShots } from '@/services/projects'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'About Us',
  text: 'Contractors for false ceilings, drywall, thermal and acoustic insulation and access flooring in Ahmedabad, with 85 cinema screens across Gujarat.',
  path: '/about/',
})

export default async function AboutPage() {
  const facts = [breadcrumbData({ name: 'About Us', path: '/about/' })]
  const shots = await getHeroShots(HERO_PHOTOS)
  return (
    <InnerPage name="about" controls={<AboutControls shots={shots} />} facts={facts}>
      <AboutHero />
      <AboutFigures />
      <AboutClients />
      <AboutSectors />
      <AboutManner />
      <AboutSteps />
      <AboutClose />
    </InnerPage>
  )
}

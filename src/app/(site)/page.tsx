import { AboutTeaser } from '@/components/home/about-teaser'
import { CarpetFloor } from '@/components/home/carpet-floor'
import { ClosingContact } from '@/components/home/closing-contact'
import { FilmPicture } from '@/components/home/film-picture'
import { Gates } from '@/components/home/gates'
import { HomeControls } from '@/components/home/home-controls'
import { LandingWorks } from '@/components/home/landing-works'
import { MaterialStrip } from '@/components/home/material-strip'
import { ReelAuditorium } from '@/components/home/reel-auditorium'
import { ReelClassroom } from '@/components/home/reel-classroom'
import { ReelOffice } from '@/components/home/reel-office'
import { ReelTheatre } from '@/components/home/reel-theatre'
import { VrTeaser } from '@/components/home/vr-teaser'
import { WhatWeDo } from '@/components/home/what-we-do'
import { WhereYouAre } from '@/components/home/where-you-are'
import { PageGate } from '@/components/layout/page-gate'
import { JsonLd } from '@/components/ui/json-ld'
import { SITE } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { companyData, websiteData } from '@/lib/structured-data'
import { getCompany } from '@/services/company'

export async function generateMetadata() {
  return pageMetadata({ title: SITE.title, text: (await getCompany()).text, path: '/' })
}

export default async function HomePage() {
  const facts = [companyData(await getCompany()), websiteData()]
  return (
    <PageGate>
      <HomeControls />
      <FilmPicture />
      <WhereYouAre />
      <p className="sr" id="said" aria-live="polite" />
      <main id="start">
        <ReelAuditorium />
        <Gates />
        <ReelTheatre />
        <ReelOffice />
        <ReelClassroom />
        <WhatWeDo />
        <VrTeaser />
        <CarpetFloor />
        <MaterialStrip />
        <LandingWorks />
        <AboutTeaser />
        <ClosingContact />
      </main>
      <JsonLd data={facts} />
    </PageGate>
  )
}

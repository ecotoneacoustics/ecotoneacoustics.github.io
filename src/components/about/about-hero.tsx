import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { SlatWall } from '@/components/about/slat-wall'
import { arrowLeft, arrowRight } from '@/icons/paths'

/** the photos on the wall of slats, in their order */
export const HERO_PHOTOS = ['gold-1', 'velvet-2', 'stage-1', 'arches-1', 'flow-2']

/** The first screen of About Us: pictures that turn into each other slat by slat (features/about/slats) */
export function AboutHero() {
  return (
    <section className="paper a-hero" data-tone="light">
      <SlatWall photo={HERO_PHOTOS[0]} />
      <div className="wrap pointer-events-none pt-[clamp(104px,15.6vh,158px)]">
        <p className="eyebrow">About us</p>
        <h1>We build what surrounds a&nbsp;room.</h1>
        <p className="lead">
          Khushnuma Enterprise is a contractor for false ceilings, thermal and acoustic insulation, drywall and access
          flooring. We work from Sarkhej in&nbsp;Ahmedabad.
        </p>
      </div>
      <div className="slats-bar">
        <p>
          <PageLink href="/projects/">Our projects</PageLink>
          <small></small>
        </p>
        <button type="button" className="slats-back" aria-label="Previous room">
          <Icon drawing={arrowLeft} />
        </button>
        <button type="button" className="slats-next" aria-label="Next room">
          <Icon drawing={arrowRight} />
        </button>
      </div>
    </section>
  )
}

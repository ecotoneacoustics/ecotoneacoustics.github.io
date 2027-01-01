import { ButtonLink } from '@/components/ui/button-link'
import { CinemaNames } from '@/components/home/cinema-names'
import { SectionHead } from '@/components/ui/section-head'
import { getFigures } from '@/services/projects'

export async function AboutTeaser() {
  const figures = await getFigures()
  return (
    <section className="about py-room paper" id="about" data-tone="light">
      <div className="wrap gap-x-gap tablet:grid-cols-[1fr] grid grid-cols-[7fr_5fr] gap-y-8">
        <SectionHead eyebrow="About us" title="Contractors for ceilings, walls, insulation and&nbsp;floors." />
        <div className="about-text">
          <p className="lead">
            Khushnuma Enterprise works from Sarkhej in Ahmedabad. We build false ceilings, drywall partitions, thermal
            and acoustic insulation and access flooring, in plaster, board, wool, fabric and&nbsp;timber.
          </p>
          <p>
            We look after the details while we build, and we answer quickly when you call us after the&nbsp;handover.
          </p>
          <ButtonLink href="/about/">About Khushnuma</ButtonLink>
        </div>
      </div>
      <div className="wrap about-names">
        <h3>{figures.screens} screens in cinemas across&nbsp;Gujarat</h3>
        <ul>
          <CinemaNames />
        </ul>
        <ButtonLink href="/projects/#cinemas">See the list</ButtonLink>
      </div>
    </section>
  )
}

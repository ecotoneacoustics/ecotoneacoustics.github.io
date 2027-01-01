import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'

/** The industries the company has worked in */
export function AboutSectors() {
  return (
    <section className="paper py-room a-sectors" data-tone="light">
      <div className="wrap tablet:grid-cols-[1fr] grid grid-cols-[6fr_6fr] items-start gap-x-[clamp(28px,6vw,120px)] gap-y-11">
        <SectionHead
          twoLines
          eyebrow="Who we work for"
          title={
            <>
              From the cold store
              <br />
              to the hotel lobby.
            </>
          }
          lead="The same trades keep a dairy cool, an office quiet and a cinema&nbsp;dark. These are the industries we have worked&nbsp;in."
          leadIn
        >
          <ButtonLink href="/projects/">See our projects</ButtonLink>
        </SectionHead>
        <ul className="a-names" data-in="">
          <li>Chemicals</li>
          <li>Dairies</li>
          <li>Pharmaceuticals</li>
          <li>Cold storage</li>
          <li>Cement</li>
          <li>Textiles</li>
          <li>Electronics</li>
          <li>Hotels</li>
          <li>Corporate offices</li>
        </ul>
      </div>
    </section>
  )
}

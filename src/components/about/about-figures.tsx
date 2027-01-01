import { FloorPlan } from '@/components/about/floor-plan'
import { SectionHead } from '@/components/ui/section-head'
import { getFigures } from '@/services/projects'

/** What has been built so far, in numbers on a floor plan */
export async function AboutFigures() {
  const figures = await getFigures()
  return (
    <section className="paper py-room a-plan" data-tone="light" aria-labelledby="numbers">
      <div className="wrap tablet:grid-cols-[1fr] grid grid-cols-[4fr_8fr] items-end gap-x-[clamp(28px,6vw,120px)] gap-y-10">
        <SectionHead
          id="numbers"
          eyebrow="In numbers"
          title="What we have built so&nbsp;far."
          lead="Counted from our list of cinemas in Gujarat, and drawn as one floor&nbsp;plan."
          leadIn
        />
        <div className="plan-sheet" data-plan="">
          <FloorPlan />
          <dl>
            <div className="p-a">
              <dt>Cinema screens</dt>
              <dd>{figures.screens}</dd>
            </div>
            <div className="p-b">
              <dt>Cinemas</dt>
              <dd>{figures.cinemas}</dd>
            </div>
            <div className="p-c">
              <dt>Services</dt>
              <dd>{figures.services}</dd>
            </div>
            <div className="p-d">
              <dt>Towns</dt>
              <dd>{figures.towns}</dd>
            </div>
            <div className="p-e">
              <dt>Makers</dt>
              <dd>{figures.makers}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

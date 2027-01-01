import { ButtonLink } from '@/components/ui/button-link'
import { PhotoColumn } from '@/components/about/photo-column'
import { SectionHead } from '@/components/ui/section-head'

/** the photos of the two columns, names in assets/images/projects */
const LEFT = ['gold-1', 'loops-1', 'velvet-2', 'slats-1', 'deco-2', 'columns-1', 'crimson-1']
const RIGHT = ['flow-1', 'lines-1', 'teal-1', 'arches-1', 'checks-1', 'arches-gold-1', 'tan-1']

/** How the company works, between two moving columns of photos */
export function AboutManner() {
  return (
    <section className="slate a-split" data-tone="dark">
      <div className="a-reel a-reel-l" aria-hidden="true">
        <div>
          <PhotoColumn names={LEFT} />
          <PhotoColumn names={LEFT} />
        </div>
      </div>
      <div className="a-split-text">
        <SectionHead eyebrow="How we work" title="What sets us apart is the attitude we bring to the&nbsp;work." />
        <dl>
          <div>
            <dt>Attention to detail</dt>
            <dd>
              Most of our work is seen from close by. We look after the joints, the edges and the lines of&nbsp;light.
            </dd>
          </div>
          <div>
            <dt>Prompt service</dt>
            <dd>We answer quickly, also after the job is&nbsp;complete.</dd>
          </div>
          <div>
            <dt>Ties that last</dt>
            <dd>We want to be the people you call for the next building&nbsp;too.</dd>
          </div>
        </dl>
        <div className="actions">
          <ButtonLink href="/contact/" look="prime" arrow>
            Start a New Project
          </ButtonLink>
          <ButtonLink href="/services/" look="line">
            Our services
          </ButtonLink>
        </div>
      </div>
      <div className="a-reel a-reel-r" aria-hidden="true">
        <div>
          <PhotoColumn names={RIGHT} />
          <PhotoColumn names={RIGHT} />
        </div>
      </div>
    </section>
  )
}

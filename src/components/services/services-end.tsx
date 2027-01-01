import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'

export function ServicesEnd() {
  return (
    <section className="paper py-room sv-end" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="Your project" title="Not sure what your room&nbsp;needs?">
          <div>
            <p className="lead">Tell us how large it is, what it is for and what bothers you&nbsp;today.</p>
            <div className="actions">
              <ButtonLink href="/contact/" look="prime" arrow>
                Start a New Project
              </ButtonLink>
              <ButtonLink href="/projects/" look="line">
                See our projects
              </ButtonLink>
            </div>
          </div>
        </SectionHead>
      </div>
    </section>
  )
}

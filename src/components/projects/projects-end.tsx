import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'

export function ProjectsEnd() {
  return (
    <section className="paper py-room closing" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="Your project" title="Do you have a room like one of&nbsp;these?">
          <div>
            <p className="lead">
              Send us a few words and, if you like, the name of the project that comes&nbsp;closest.
            </p>
            <div className="actions">
              <ButtonLink href="/contact/" look="prime" arrow>
                Start a New Project
              </ButtonLink>
              <ButtonLink href="/services/" look="line">
                See our services
              </ButtonLink>
            </div>
          </div>
        </SectionHead>
      </div>
    </section>
  )
}

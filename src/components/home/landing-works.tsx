import { ButtonLink } from '@/components/ui/button-link'
import { LandingProjects } from '@/components/home/landing-projects'
import { SectionHead } from '@/components/ui/section-head'

export function LandingWorks() {
  return (
    <section className="projects py-room slate" id="projects" data-tone="dark">
      <div className="wrap">
        <SectionHead side eyebrow="Projects" title="Cinemas, halls and lobbies we have worked&nbsp;on.">
          <ButtonLink href="/projects/">See all projects</ButtonLink>
        </SectionHead>
      </div>
      <div className="works">
        <LandingProjects />
      </div>
    </section>
  )
}

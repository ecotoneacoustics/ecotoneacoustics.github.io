import { ButtonLink } from '@/components/ui/button-link'
import { Folio } from '@/components/projects/folio'
import { ProjectFilters } from '@/components/projects/project-filters'
import { SectionHead } from '@/components/ui/section-head'
import { getFigures } from '@/services/projects'

/** The portfolio with its filters (features/projects/project-filter) */
export async function ProjectsOpen() {
  const figures = await getFigures()
  return (
    <section className="paper pb-room phone:pt-29 low:pt-23 pt-[clamp(140px,19vh,220px)]" data-tone="light">
      <div className="wrap p-open-head">
        <SectionHead
          level={1}
          eyebrow="Projects"
          title="Rooms we have worked&nbsp;on."
          lead="Cinemas, halls and lobbies, photographed on site. Open one to see its materials and how the ceiling or the wall is&nbsp;built."
          leadIn
        />
      </div>
      <div className="wrap p-filter chips" role="group" aria-label="Show projects by category">
        <button type="button" className="chip" data-kind="" aria-pressed="true">
          All <small>{figures.projects}</small>
        </button>
        <ProjectFilters />
        <p className="sr" aria-live="polite" />
      </div>
      <ul className="folio">
        <Folio />
      </ul>
      <div className="wrap p-none" hidden>
        <SectionHead
          lines={false}
          eyebrow=""
          title="No pictures here&nbsp;yet."
          lead="Are you planning a hall, an office or another room in a public building? Tell us about it, or look at the rooms in the other&nbsp;categories."
        />
        <div className="actions">
          <ButtonLink href="/contact/" look="prime" arrow>
            Start a New Project
          </ButtonLink>
          <button type="button" className="button line" data-kind="">
            Show all projects
          </button>
        </div>
      </div>
    </section>
  )
}

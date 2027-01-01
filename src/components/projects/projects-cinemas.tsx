import { CinemaList } from '@/components/projects/cinema-list'
import { SectionHead } from '@/components/ui/section-head'
import { getFigures } from '@/services/projects'

/** The list of cinemas with towns and screens */
export async function ProjectsCinemas() {
  const figures = await getFigures()
  return (
    <section className="slate py-room p-cinemas" id="cinemas" data-tone="dark">
      <div className="wrap">
        <SectionHead
          side
          eyebrow="Cinemas"
          title={<>{figures.screens} screens across&nbsp;Gujarat.</>}
          lead="The cinemas on our list so far, with their towns. There are many&nbsp;more."
          leadIn
        />
        <ul className="cinema-list">
          <CinemaList />
        </ul>
      </div>
    </section>
  )
}

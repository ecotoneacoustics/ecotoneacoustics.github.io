import type { CSSProperties } from 'react'
import { ModelSection } from '@/components/bench/model-section'
import { ProjectPair } from '@/components/projects/project-pair'
import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { Photo } from '@/components/ui/photo'
import { SectionHead } from '@/components/ui/section-head'
import { arrowLeft, arrowRight } from '@/icons/paths'
import { getPhotoBook } from '@/services/photos'
import { getNeighbours } from '@/services/projects'
import { getServiceNames } from '@/services/services'
import type { Project } from '@/types/content'

/** title, text and the first photo, in its own form */
async function ProjectOpen({ project }: { project: Project }) {
  const { title, kind, overview, photos } = project
  const [photo] = photos
  const [width, height] = (await getPhotoBook()).sizes[photo.n]
  return (
    <section className="paper pb-room small:pt-24 pt-[clamp(124px,15vh,170px)]" data-tone="light">
      <div className="wrap small:grid-cols-[1fr] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-end gap-x-[clamp(28px,5vw,100px)] gap-y-10">
        <div className="grid gap-[clamp(28px,4vw,64px)]">
          <SectionHead
            level={1}
            eyebrow={
              <>
                <PageLink href="/projects/">Projects</PageLink>, {kind}
              </>
            }
            title={title}
          />
          <div className="text-lead grid max-w-[30rem] gap-[1em] leading-[1.5] text-pretty">
            {overview.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <figure className="case-photo">
          <div style={{ aspectRatio: `${width} / ${height}` }}>
            <Photo name={photo.n} sizes="(max-width: 900px) 100vw, 62vw" alt={photo.alt} first />
          </div>
          <figcaption>{photo.note}</figcaption>
        </figure>
      </div>
    </section>
  )
}

async function ProjectWork({ services, materials }: Project) {
  const names = await getServiceNames()
  return (
    <section className="paper case-about" data-tone="light">
      <div className="wrap phone:grid-cols-[1fr] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-[clamp(28px,5vw,100px)] gap-y-10">
        <div>
          <h2 className="eyebrow">What we worked on</h2>
          <ul className="case-services">
            {services.map((id) => (
              <li key={id}>
                <PageLink href={`/services/#${id}`}>{names[id]}</PageLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">What you see</h2>
          <ul className="case-materials">
            {materials.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** all further photos */
async function ProjectShots({ photos }: Project) {
  const { sizes } = await getPhotoBook()
  const others = photos.slice(1)
  if (!others.length) return null
  return (
    <section className="paper shots" data-tone="light">
      <div className="wrap">
        {others.map(({ n, alt, note }) => (
          <figure key={n} className="shot">
            <div className="frame" data-frame="" style={{ '--r': sizes[n].join(' / ') } as CSSProperties}>
              <Photo name={n} sizes="(max-width: 760px) 100vw, 62vw" alt={alt} />
            </div>
            <figcaption>{note}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

async function MoreProjects({ project }: { project: Project }) {
  const { before, after, like } = await getNeighbours(project)
  return (
    <section className="paper py-room pb-0" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="More projects" title="Would something like this suit your&nbsp;room?">
          <ButtonLink href={`/contact/?for=${project.services[0]}&like=${project.slug}`} look="prime" arrow>
            Ask about this project
          </ButtonLink>
        </SectionHead>
        <ProjectPair projects={like} />
      </div>
      <nav className="case-next" aria-label="More projects">
        <PageLink href={`/projects/${before.slug}/`} rel="prev">
          <small>
            <Icon drawing={arrowLeft} />
            Previous
          </small>
          <span>{before.title}</span>
        </PageLink>
        <PageLink href={`/projects/${after.slug}/`} rel="next">
          <small>
            Next
            <Icon drawing={arrowRight} />
          </small>
          <span>{after.title}</span>
        </PageLink>
      </nav>
    </section>
  )
}

/** The page of one project */
export function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <ProjectOpen project={project} />
      <ProjectWork {...project} />
      <ProjectShots {...project} />
      <ModelSection model={project.model} view={project.model.view}>
        <p className="fine">General model of the construction, not a drawing of this project.</p>
      </ModelSection>
      <MoreProjects project={project} />
    </>
  )
}

import type { CSSProperties } from 'react'
import { PageLink } from '@/components/ui/page-link'
import { Photo } from '@/components/ui/photo'
import type { Project } from '@/types/content'

/** two projects side by side, below a service or another project */
export const ProjectPair = ({ projects }: { projects: Project[] }) => (
  <ul className="case-like">
    {projects.map(({ slug, title, kind, photos }) => (
      <li key={slug}>
        <PageLink href={`/projects/${slug}/`}>
          <div className="frame" style={{ '--r': '4 / 3' } as CSSProperties}>
            <Photo name={photos[0].n} sizes="(max-width: 760px) 100vw, 40vw" alt={photos[0].alt} />
          </div>
          <span>
            {title}
            <small>{kind}</small>
          </span>
        </PageLink>
      </li>
    ))}
  </ul>
)

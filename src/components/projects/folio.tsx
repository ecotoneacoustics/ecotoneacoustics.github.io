import type { CSSProperties } from 'react'
import { PageLink } from '@/components/ui/page-link'
import { Photo } from '@/components/ui/photo'
import { getProjects, kindsOf } from '@/services/projects'

/** how wide a picture is, from its class: w8 is eight of twelve columns */
const widthOf = (size: string) => Math.round((parseInt(size.slice(1)) / 12) * 100)

/** the portfolio: every project, large and small */
export async function Folio() {
  return (await getProjects()).map((project, i) => {
    const { slug, title, size, ratio = '16 / 9', photos, materials, location } = project
    const kinds = kindsOf(project)
    return (
      <li key={slug} className={`piece ${size}`} data-kind={kinds.join('|')}>
        <PageLink href={`/projects/${slug}/`}>
          <div className="frame" data-frame="" style={{ '--r': ratio } as CSSProperties}>
            <Photo
              name={photos[0].n}
              sizes={`(max-width: 760px) 100vw, ${widthOf(size)}vw`}
              alt={photos[0].alt}
              first={i === 0}
            />
          </div>
          <h2>{title}</h2>
          <p>
            {kinds.join(', ')}
            <span>{materials[0]}</span>
          </p>
          {location && <p className="piece-where">{location}</p>}
        </PageLink>
      </li>
    )
  })
}

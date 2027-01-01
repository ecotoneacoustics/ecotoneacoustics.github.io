import { PageLink } from '@/components/ui/page-link'
import { Photo } from '@/components/ui/photo'
import { getLandingProjects } from '@/services/projects'

/** how wide each of the six pictures is, in hundredths of the window */
const WIDTHS = [62, 34, 34, 50, 59, 34]

/** six projects, chosen in src/data/projects.json */
export async function LandingProjects() {
  return (await getLandingProjects()).map(({ slug, title, kind, photos }, i) => (
    <figure key={slug} className={`work work-${i + 1}`}>
      <PageLink href={`/projects/${slug}/`}>
        <div className="frame" data-frame="">
          <Photo
            name={photos[0].n}
            sizes={`(max-width: 760px) 100vw, ${WIDTHS[i % WIDTHS.length]}vw`}
            alt={photos[0].alt}
          />
        </div>
        <figcaption>
          <b>{title}</b>
          <span>{kind}</span>
        </figcaption>
      </PageLink>
    </figure>
  ))
}

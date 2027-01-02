import { Story } from '@/components/home/story'
import { ButtonLink } from '@/components/ui/button-link'
import { Arrow } from '@/components/ui/arrow'
import { Icon } from '@/components/ui/icon'
import { GROUPS } from '@/engine/film/stories'
import { arrowLeft } from '@/icons/paths'
import { getLanding } from '@/services/company'

/** the clock a room has in the film (engine/film/stories.ts) */
type Reel = 1 | 2 | 3 | 4

const groupsOf = async (reel: Reel) => {
  const { stories } = await getLanding()
  return GROUPS.filter((g) => g.reel === reel).map((g) => ({
    id: g.id,
    parts: g.tell.map((id) => ({ id, title: stories[id].title })),
  }))
}
const inWords = (names: string[]) => `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

/** The two buttons of a room. Each one names what it shows, and carries the number that the same things have in the picture */
export async function Groups({ reel }: { reel: Reel }) {
  return (
    <div className="groups">
      {(await groupsOf(reel)).map(({ id, parts }, i) => (
        <button
          key={id}
          type="button"
          className="group"
          data-group={id}
          aria-controls={`focus-${id}`}
          aria-expanded="false"
          aria-label={`Look closer: ${inWords(parts.map((p) => p.title))}`}
        >
          <b className="group-number">{i + 1}</b>
          <span className="group-names">
            {parts.map((p) => (
              <span key={p.id}>{p.title}</span>
            ))}
          </span>
          <Arrow />
        </button>
      ))}
    </div>
  )
}

/** What opens then: the camera goes to the first thing of the group, and its words stand beside it. The names above them lead to the others.
    The small numbers are put over the picture by features/film/annotation.ts */
export async function Focus({ reel, back }: { reel: Reel; back: string }) {
  const groups = await groupsOf(reel)
  return (
    <>
      <div className="marks" aria-hidden="true">
        {groups.flatMap(({ parts }, i) =>
          parts.map((p) => (
            <button key={p.id} type="button" className="mark" tabIndex={-1} data-mark={p.id} data-in-group={i + 1}>
              <b>{i + 1}</b>
              <span>{p.title}</span>
            </button>
          )),
        )}
      </div>
      {groups.map(({ id, parts }) => (
        <div
          key={id}
          className="focus"
          id={`focus-${id}`}
          role="group"
          aria-label={inWords(parts.map((p) => p.title))}
          data-lenis-prevent=""
        >
          <div className="focus-bar">
            <button type="button" className="focus-back">
              <Icon drawing={arrowLeft} />
              <span>{back}</span>
            </button>
            <div className="focus-names">
              {parts.map((p) => (
                <button key={p.id} type="button" data-tell={p.id} aria-pressed="false">
                  {p.title}
                </button>
              ))}
            </div>
          </div>
          <div className="focus-words">
            {parts.map((p) => (
              <Story key={p.id} id={p.id}>
                {MORE[p.id] && (
                  <p className="mt-3">
                    <ButtonLink href={MORE[p.id][0]}>{MORE[p.id][1]}</ButtonLink>
                  </p>
                )}
              </Story>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
/** where one reads on about a component */
const MORE: Record<string, [href: string, label: string]> = {
  'office-ceiling': ['/services/#ceilings', 'Explore ceilings'],
  'office-slats': ['/vr-visualisation/?room=office', 'Try other finishes in VR'],
  'class-ceiling': ['/services/#ceilings', 'Explore ceilings'],
}

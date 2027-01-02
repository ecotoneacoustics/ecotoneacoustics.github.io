import { Story } from '@/components/home/story'
import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { scenesIn } from '@/engine/film/stories'
import { plus } from '@/icons/paths'
import { getLanding } from '@/services/company'

/** The two scenes of a room (engine/film/stories.ts). The components of a scene stand together: each has its name and one line, and opens where it stands when it is pressed.
    The points on the components are put over the picture by features/film/annotation.ts, and the thin lines lead there. Without 3D every component is a picture with its words below it */
export async function Scenes({ reel }: { reel: 1 | 2 | 3 | 4 }) {
  const { stories } = await getLanding()
  const scenes = scenesIn(reel)
  return (
    <>
      <div className="marks" aria-hidden="true">
        {scenes
          .flatMap((c) => c.tell)
          .map((id) => (
            <button key={id} type="button" className="mark" tabIndex={-1} data-mark={id}>
              <i />
              <span>{stories[id].title}</span>
            </button>
          ))}
      </div>
      {scenes.map(({ id, tell }) => (
        <div
          key={id}
          className="focus"
          id={`focus-${id}`}
          role="group"
          aria-label={tell.map((id) => stories[id].title).join(', ')}
        >
          <div className="focus-items">
            {tell.map((id) => (
              <div key={id} className="item" data-item={id}>
                <i className="rule" />
                <button type="button" className="item-name" aria-expanded="false" aria-controls={`words-${id}`}>
                  <span>
                    <b>{stories[id].title}</b>
                    <span className="item-line">{stories[id].line}</span>
                  </span>
                  <Icon drawing={plus} />
                </button>
                <div className="fold item-words" id={`words-${id}`}>
                  <div>
                    <Story id={id}>
                      {MORE[id] && (
                        <p className="mt-3">
                          <ButtonLink href={MORE[id][0]}>{MORE[id][1]}</ButtonLink>
                        </p>
                      )}
                    </Story>
                  </div>
                </div>
              </div>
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

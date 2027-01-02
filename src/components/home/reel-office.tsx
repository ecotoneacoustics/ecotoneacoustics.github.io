import { Focus } from '@/components/home/legend'
import { RoomStop } from '@/components/home/room-stop'
import { Still } from '@/components/home/still'
import { Story } from '@/components/home/story'
import { ButtonLink } from '@/components/ui/button-link'
import { PageLink } from '@/components/ui/page-link'

/** The office, opened from the picture of all rooms or by a link. Its movable wall is shown on its own, after its button is pressed */
export function ReelOffice() {
  return (
    <div className="reel room" id="office" data-tone="dark" role="region" aria-label="Office" tabIndex={-1}>
      <div className="view">
        <RoomStop
          id="office-stop"
          reel={2}
          name="Office"
          first={<>Hard surfaces all around. Every call reaches every&nbsp;desk.</>}
          then={<>Ten people talk, and you still hear your own&nbsp;thoughts.</>}
          vr="office"
          still={{
            name: 'office-calm',
            alt: 'An office with felt baffles and lines of light below the ceiling, a slatted oak wall and a glass meeting room',
          }}
        >
          <button type="button" className="button line play" data-play="partition">
            See the movable wall
          </button>
        </RoomStop>
        <Focus reel={2} back="Office" />
        <section className="chapter" id="partition">
          <Still
            name="partition"
            alt="An open office, divided by a wall of sliding panels that comes out of its pocket"
          />
          <div className="copy">
            <p className="eyebrow">Partitions</p>
            <h2>
              <PageLink href="/services/#partitions">Make room for better&nbsp;possibilities.</PageLink>
            </h2>
            <p>One large room becomes two, and one again, whenever you need&nbsp;it.</p>
            <p className="actions">
              <ButtonLink href="/services/#partitions">Explore partitions</ButtonLink>
              <button type="button" className="button line play" data-play="divider">
                Look closer
              </button>
              <button type="button" className="button line play" data-play="rest">
                Back to the office
              </button>
            </p>
          </div>
        </section>
        <Story id="office-divider">
          <p className="mt-5">
            <button type="button" className="button small play" data-play="rest">
              Back to the office
            </button>
          </p>
        </Story>
      </div>
    </div>
  )
}

import { Focus } from '@/components/home/legend'
import { RoomStop } from '@/components/home/room-stop'

/** The mini theatre. Like the office and the classroom it is no part of the scroll: one goes in from the picture of all rooms, or by a link */
export function ReelTheatre() {
  return (
    <div className="reel room" id="theatre" data-tone="dark" role="region" aria-label="Mini Theatre" tabIndex={-1}>
      <div className="view">
        <RoomStop
          id="theatre-stop"
          reel={4}
          name="Mini Theatre"
          first={<>The film fills the room and stays in&nbsp;it.</>}
          then={<>A space is more than what you see. It is also how you experience&nbsp;it.</>}
          vr="theatre"
          still={{
            name: 'home-theatre',
            alt: 'A mini theatre with eight leather recliners, fabric wall panels with light between them and a slatted timber ceiling',
          }}
        />
        <Focus reel={4} back="Mini Theatre" />
      </div>
    </div>
  )
}

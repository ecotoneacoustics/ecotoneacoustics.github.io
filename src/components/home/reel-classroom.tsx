import { Focus } from '@/components/home/legend'
import { RoomStop } from '@/components/home/room-stop'

/** The classroom, opened from the picture of all rooms or by a link */
export function ReelClassroom() {
  return (
    <div className="reel room" id="classroom" data-tone="dark" role="region" aria-label="Classroom" tabIndex={-1}>
      <div className="view">
        <RoomStop
          id="classroom-stop"
          reel={3}
          name="Classroom"
          first={<>Bare walls, a hard floor, and one voice in front of it&nbsp;all.</>}
          then={<>Quiet comes down from above. The last row hears what the first row&nbsp;hears.</>}
          vr="classroom"
          still={{
            name: 'last-row',
            alt: 'The classroom from the last row of desks, with round panels below the ceiling',
          }}
        />
        <Focus reel={3} back="Classroom" />
      </div>
    </div>
  )
}

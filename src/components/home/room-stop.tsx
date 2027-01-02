import type { ReactNode } from 'react'
import { Still } from '@/components/home/still'
import { ButtonLink } from '@/components/ui/button-link'

interface Props {
  id: string
  name: string
  /** what one reads when one arrives, and when the room is complete */
  first: ReactNode
  then: ReactNode
  /** the room on the VR page */
  vr: string
  still: { name: string; alt: string }
}
/** Where one stands after the way into a room: its name and the ways on, and at the foot of the picture, where the landing page begins with the same one, the sign that scrolling leads on to its two scenes. Phones and small tablets do without the sign */
export function RoomStop({ id, name, first, then, vr, still }: Props) {
  return (
    <section className="chapter low place stop" id={id}>
      <Still {...still} />
      <div className="copy">
        <h3>{name}</h3>
        <div className="swap">
          <p className="swap-first">{first}</p>
          <p className="swap-then">{then}</p>
        </div>
        <div className="actions pair">
          <ButtonLink href={`/vr-visualisation/?room=${vr}`} look="prime" arrow>
            Explore VR Visualisation
          </ButtonLink>
          <ButtonLink href="/contact/" look="line">
            <span>Contact Us</span>
          </ButtonLink>
        </div>
      </div>
      <p className="cue" aria-hidden="true">
        <i className="mouse" />
        <span>Scroll to look&nbsp;closer</span>
      </p>
    </section>
  )
}

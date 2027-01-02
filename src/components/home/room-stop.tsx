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
/** Where one stands after the way into a room: its name, the sign that scrolling leads on to its two scenes, and the ways on */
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
        <p className="cue">
          <i className="mouse" aria-hidden="true" />
          <span>Scroll to look&nbsp;closer</span>
        </p>
        <div className="actions pair">
          <ButtonLink href={`/vr-visualisation/?room=${vr}`} look="prime" arrow>
            Explore VR Visualisation
          </ButtonLink>
          <ButtonLink href="/contact/" look="line">
            <span>Contact Us</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

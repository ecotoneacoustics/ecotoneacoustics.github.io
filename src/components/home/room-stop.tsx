import type { ReactNode } from 'react'
import { Groups } from '@/components/home/legend'
import { Still } from '@/components/home/still'
import { ButtonLink } from '@/components/ui/button-link'

interface Props {
  id: string
  reel: 2 | 3 | 4
  name: string
  /** what one reads when one arrives, and when the room is complete */
  first: ReactNode
  then: ReactNode
  /** the room on the VR page */
  vr: string
  still: { name: string; alt: string }
  children?: ReactNode
}
/** Where one stands after the way into a room: its name, its two groups, and the ways on */
export function RoomStop({ id, reel, name, first, then, vr, still, children }: Props) {
  return (
    <section className="chapter low place stop" id={id}>
      <Still {...still} />
      <div className="copy">
        <h3>{name}</h3>
        <div className="swap">
          <p className="swap-first">{first}</p>
          <p className="swap-then">{then}</p>
        </div>
        <Groups reel={reel} />
        <div className="actions pair">
          <ButtonLink href={`/vr-visualisation/?room=${vr}`} look="prime" arrow>
            Explore VR Visualisation
          </ButtonLink>
          <ButtonLink href="/contact/" look="line">
            <span>Contact Us</span>
          </ButtonLink>
          {children}
        </div>
      </div>
    </section>
  )
}

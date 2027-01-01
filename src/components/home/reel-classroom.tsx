import { ButtonLink } from '@/components/ui/button-link'
import { Still } from '@/components/home/still'
import { Story } from '@/components/home/story'

/** Third reel: the classroom */
export function ReelClassroom() {
  return (
    <div className="reel" id="classroom" data-tone="dark" role="region" aria-label="Classroom" tabIndex={-1}>
      <div className="view">
        <section className="chapter low place" id="class-bare">
          <Still name="class-bare" alt="A classroom in the morning sun with a plain ceiling" />
          <div className="copy">
            <h3>Classroom</h3>
            <p>Bare walls, a hard floor, and one voice in front of it&nbsp;all.</p>
          </div>
        </section>
        <section className="chapter low place" id="class-ceiling">
          <Still name="class-ceiling-in" alt="Round acoustic panels hang below the ceiling of the classroom" />
          <div className="copy">
            <h3>Quiet comes down from&nbsp;above.</h3>
            <p>Round panels take in the voices where they all&nbsp;meet.</p>
            <p className="actions">
              <ButtonLink href="/services/#ceilings">Explore ceilings</ButtonLink>
            </p>
          </div>
        </section>
        <Story id="class-ceiling" />
        <Story id="class-walls" />
        <Story id="class-floor" />
        <Story id="class-slats" />
        <section className="chapter low place last" id="last-row">
          <Still name="last-row" alt="The classroom from the last row of desks" />
          <div className="copy">
            <h3>The last row hears what the first row&nbsp;hears.</h3>
            <p className="actions pair">
              <ButtonLink href="/vr-visualisation/?room=classroom" look="prime" arrow>
                Explore VR Visualisation
              </ButtonLink>
              <ButtonLink href="/contact/" look="line">
                <span>Contact Us</span>
              </ButtonLink>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

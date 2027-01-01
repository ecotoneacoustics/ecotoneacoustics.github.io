import { ButtonLink } from '@/components/ui/button-link'
import { PageLink } from '@/components/ui/page-link'
import { Still } from '@/components/home/still'
import { Story } from '@/components/home/story'

/** Second reel: the office */
export function ReelOffice() {
  return (
    <div className="reel" id="office" data-tone="dark" role="region" aria-label="Office" tabIndex={-1}>
      <div className="view">
        <section className="chapter low place" id="office-bare">
          <Still
            name="office-bare"
            alt="An office in daylight with a bare ceiling, a slatted oak wall and a glass meeting room"
          />
          <div className="copy">
            <h3>Office</h3>
            <p>Hard surfaces all around. Every call reaches every&nbsp;desk.</p>
          </div>
        </section>
        <section className="chapter foot" id="office-ceiling">
          <Still name="office-ceiling" alt="Felt baffles with lines of light between them" />
          <div className="copy">
            <div>
              <p className="eyebrow">Ceilings</p>
              <h2>
                <PageLink href="/services/#ceilings">Look up. Experience the&nbsp;difference.</PageLink>
              </h2>
            </div>
            <div className="aside">
              <p>
                Felt baffles come down between the lights. From here on, voices rise and do not come back&nbsp;down.
              </p>
              <ButtonLink href="/services/#ceilings">Explore ceilings</ButtonLink>
            </div>
          </div>
        </section>
        <Story id="office-ceiling" />
        <Story id="office-glass" />
        <Story id="office-panels" />
        <Story id="office-slats" />
        <Story id="office-oak">
          <p className="mt-3">
            <ButtonLink href="/vr-visualisation/?room=office">Try other finishes in VR</ButtonLink>
          </p>
        </Story>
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
            </p>
          </div>
        </section>
        <Story id="office-divider" />
        <section className="chapter low place last" id="office-calm">
          <Still name="office-calm" alt="The same office with felt baffles and lines of light below the ceiling" />
          <div className="copy">
            <h3>Ten people talk, and you still hear your own&nbsp;thoughts.</h3>
            <p className="actions pair">
              <ButtonLink href="/vr-visualisation/?room=office" look="prime" arrow>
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

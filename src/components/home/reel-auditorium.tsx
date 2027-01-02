import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { ReadMore } from '@/components/ui/read-more'
import { Focus, Groups } from '@/components/home/legend'
import { Still } from '@/components/home/still'
import { arrowsHorizontal } from '@/icons/paths'

/** The film that is scrolled: the hall is built, told, shown without its finish, and left through the passage that leads to the mini theatre */
export function ReelAuditorium() {
  return (
    <div className="reel" id="opening" data-tone="dark" tabIndex={-1}>
      <div className="view">
        <section className="chapter hero" id="home">
          <Still name="hall" alt="" />
          <div className="copy">
            <div className="hero-head">
              <p className="eyebrow">Acoustic &amp; Interior Solutions, Ahmedabad</p>
              {/* always three lines, and two on phones, also while the lines slide in */}
              <h1>
                Great spaces <br className="upright:hidden low:hidden" />
                deserve <br className="upright:inline low:inline hidden" />
                great <br className="upright:hidden low:hidden" />
                acoustics.
              </h1>
            </div>
            <div className="hero-base">
              <ReadMore id="hero-text">
                False ceilings, acoustic walls, drywall, insulation and access flooring for cinemas, auditoriums and
                commercial&nbsp;buildings.
              </ReadMore>
              <p className="hint" aria-hidden="true">
                <i className="mouse" />
                <span>Scroll to build the hall</span>
              </p>
              <p className="actions">
                <ButtonLink href="/contact/" look="prime" arrow>
                  Start a New Project
                </ButtonLink>
                <ButtonLink href="/services/" look="line">
                  See our services
                </ButtonLink>
              </p>
            </div>
          </div>
        </section>
        <ol className="steps" aria-label="How the hall is built">
          <li>Foundation</li>
          <li>Walls</li>
          <li>Seating</li>
          <li>Ceiling</li>
          <li>Light</li>
        </ol>
        <section className="chapter low stop" id="hall" aria-label="The finished hall">
          <i id="auditorium" />{' '}
          <Still name="beyond" alt="The finished auditorium with its curved oak ceiling and lit timber walls" />
          <div className="copy">
            <h2 className="say">
              <span className="see">Beautiful to look&nbsp;at.</span>{' '}
              <span className="feel">Better to&nbsp;experience.</span>
            </h2>
            <Groups reel={1} />
          </div>
        </section>
        <Focus reel={1} back="Auditorium" />
        <section className="chapter low" id="untreated">
          <Still
            name="echo"
            alt="The same hall in bare concrete, sound comes back from every wall and does not settle"
          />
          <div className="copy">
            <h2>When a space doesn&rsquo;t feel&nbsp;right</h2>
            <p>Every word comes back, and the next one gets&nbsp;lost.</p>
          </div>
        </section>
        <section className="chapter halves" id="compare" aria-label="The same hall, before and after treatment">
          <Still
            name="compare"
            alt="The same hall twice: bare concrete full of reflections, and finished in timber with a calm sound"
          />
          <div className="copy">
            <div className="half">
              <h3>Before</h3>
              <p>Bare walls send every word&nbsp;back.</p>
            </div>
            <div className="half">
              <h3>After</h3>
              <p>Panels and slats let it&nbsp;settle.</p>
            </div>
          </div>
        </section>
        <div
          className="divider"
          role="slider"
          tabIndex={-1}
          aria-label="Line between the hall before and after treatment"
          aria-orientation="horizontal"
          aria-valuemin={15}
          aria-valuemax={85}
          aria-valuenow={50}
        >
          <i>
            <Icon drawing={arrowsHorizontal} />
          </i>
        </div>
        <section className="chapter low" id="calm">
          <Still name="calm" alt="The hall with its timber walls and slatted ceiling, the sound is low and even" />
          <div className="copy">
            <h2>The same&nbsp;hall, after&nbsp;treatment</h2>
            <p>Every surface does its part, and the room becomes&nbsp;calm.</p>
            <p className="actions pair">
              <ButtonLink href="/vr-visualisation/?room=auditorium" look="prime" arrow>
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

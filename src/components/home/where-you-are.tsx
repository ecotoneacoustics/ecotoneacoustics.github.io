import { Icon } from '@/components/ui/icon'
import { layoutGrid } from '@/icons/paths'

/** The chapters of the film (features/film/chapter-list) */
export function WhereYouAre() {
  return (
    <nav className="where" aria-label="Where you are">
      <a className="where-all" href="#spaces">
        <Icon drawing={layoutGrid} />
        <span>All spaces</span>
      </a>{' '}
      <button type="button" aria-expanded="false" aria-controls="chapters">
        <span className="sr">Chapters. Now: </span>
        <span className="where-name" />
        <i />
      </button>
      <div className="where-list" id="chapters" data-lenis-prevent="">
        <div data-of="auditorium">
          <p>Auditorium</p>
          <ul>
            <li>
              <a href="#auditorium">Building the hall</a>
            </li>
            <li>
              <a href="#hall">The finished hall</a>
            </li>
            <li>
              <a href="#speakers">Speakers</a>
            </li>
            <li>
              <a href="#hall-ceiling">Acoustic ceiling</a>
            </li>
            <li>
              <a href="#hall-walls">Acoustic panels</a>
            </li>
            <li>
              <a href="#hall-seats">Seating and floor</a>
            </li>
          </ul>
        </div>
        <div data-of="auditorium">
          <p>What the finish does</p>
          <ul>
            <li>
              <a href="#untreated">Without treatment</a>
            </li>
            <li>
              <a href="#compare">Before and after</a>
            </li>
          </ul>
        </div>
        <div data-of="auditorium">
          <p>Mini Theatre</p>
          <ul>
            <li>
              <a href="#passage">The way there</a>
            </li>
            <li>
              <a href="#home-theatre">Mini Theatre</a>
            </li>
            <li>
              <a href="#theatre-parts">Part by part</a>
            </li>
          </ul>
        </div>
        <div data-of="office">
          <p>Office</p>
          <ul>
            <li>
              <a href="#office">The bare room</a>
            </li>
            <li>
              <a href="#office-ceiling">The ceiling comes in</a>
            </li>
            <li>
              <a href="#office-parts">Part by part</a>
            </li>
            <li>
              <a href="#partition">The movable wall</a>
            </li>
          </ul>
        </div>
        <div data-of="classroom">
          <p>Classroom</p>
          <ul>
            <li>
              <a href="#classroom">The bare room</a>
            </li>
            <li>
              <a href="#class-ceiling">The ceiling comes in</a>
            </li>
            <li>
              <a href="#class-parts">Part by part</a>
            </li>
            <li>
              <a href="#last-row">The last row</a>
            </li>
          </ul>
        </div>
        <div className="where-other">
          <p>Go straight to</p>
          <ul>
            <li data-not="auditorium">
              <a href="#auditorium">Auditorium &amp; Mini Theatre</a>
            </li>
            <li data-not="office">
              <a href="#office">Office</a>
            </li>
            <li data-not="classroom">
              <a href="#classroom">Classroom</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

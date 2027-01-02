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
              <a href="#untreated">Without treatment</a>
            </li>
            <li>
              <a href="#compare">Before and after</a>
            </li>
            <li>
              <a href="#passage">The way out</a>
            </li>
          </ul>
        </div>
        <div data-of="auditorium">
          <p>Look closer</p>
          <ul>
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
              <a href="#hall-seats">Seating</a>
            </li>
            <li>
              <a href="#hall-floor">Flooring</a>
            </li>
          </ul>
        </div>
        <div data-of="theatre">
          <p>Mini Theatre</p>
          <ul>
            <li>
              <a href="#theatre">The whole room</a>
            </li>
            <li>
              <a href="#theatre-walls">Acoustic wall</a>
            </li>
            <li>
              <a href="#theatre-ceiling">Acoustic ceiling</a>
            </li>
            <li>
              <a href="#theatre-seats">Seating</a>
            </li>
            <li>
              <a href="#theatre-floor">Flooring</a>
            </li>
          </ul>
        </div>
        <div data-of="office">
          <p>Office</p>
          <ul>
            <li>
              <a href="#office">The whole room</a>
            </li>
            <li>
              <a href="#office-ceiling">Suspended ceiling</a>
            </li>
            <li>
              <a href="#office-glass">Glass partition</a>
            </li>
            <li>
              <a href="#office-panels">Soft wall panels</a>
            </li>
            <li>
              <a href="#office-slats">Slatted wall with insulation</a>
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
              <a href="#classroom">The whole room</a>
            </li>
            <li>
              <a href="#class-ceiling">Acoustic ceiling</a>
            </li>
            <li>
              <a href="#class-walls">Wall panels</a>
            </li>
            <li>
              <a href="#class-floor">Flooring</a>
            </li>
            <li>
              <a href="#class-slats">Slatted wall</a>
            </li>
          </ul>
        </div>
        <div className="where-other">
          <p>Go straight to</p>
          <ul>
            <li data-not="auditorium">
              <a href="#auditorium">Auditorium</a>
            </li>
            <li data-not="theatre">
              <a href="#theatre">Mini Theatre</a>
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

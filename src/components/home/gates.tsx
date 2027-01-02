import { Arrow } from '@/components/ui/arrow'
import { publicUrl } from '@/lib/asset-url'

const ROOMS = [
  {
    id: 'auditorium',
    name: 'Auditorium',
    text: <>Watch a hall being built, then follow one sound to the last&nbsp;seat.</>,
  },
  { id: 'theatre', name: 'Mini Theatre', text: <>The film fills the room and stays in&nbsp;it.</> },
  { id: 'office', name: 'Office', text: <>See what keeps ten conversations&nbsp;apart.</> },
  { id: 'classroom', name: 'Classroom', text: <>Sit in the last row and hear every&nbsp;word.</> },
]

/** After the hall: all rooms from outside. Each of the four is a link, the picture of the room as well as its button. Where they are on the screen comes from the picture (features/film/gates) */
export function Gates() {
  return (
    <nav className="gates" id="spaces" aria-labelledby="gates-title">
      <div className="gates-head">
        <h2 id="gates-title">The hall was only the&nbsp;beginning.</h2>
        <p className="gates-cue">
          <i className="mouse" aria-hidden="true" />
          <span>Choose a space, or scroll&nbsp;on</span>
        </p>
      </div>
      <img
        className="gates-still"
        src={publicUrl('assets/images/stills/model.webp')}
        alt="Auditorium, mini theatre, office and classroom, side by side as cut models"
        width={1600}
        height={900}
        decoding="async"
        loading="lazy"
      />{' '}
      <svg aria-hidden="true">
        {ROOMS.map(({ id }) => (
          <polyline key={id} />
        ))}
      </svg>
      {ROOMS.map(({ id, name, text }) => (
        <a key={id} className="gate" href={`#${id}`} data-gate={id}>
          <i className="gate-area" />
          <span className="gate-tag">
            <span className="gate-go">
              <span>
                <span className="gate-verb">Explore </span>
                {name}
              </span>
              <Arrow />
            </span>
            <span className="gate-text">{text}</span>
          </span>
        </a>
      ))}
    </nav>
  )
}

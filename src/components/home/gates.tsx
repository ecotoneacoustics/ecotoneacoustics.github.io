import { Arrow } from '@/components/ui/arrow'
import { publicUrl } from '@/lib/asset-url'

/** Between two rooms: all rooms from outside. Its three parts are links, straight into the rooms. Where they are on the screen comes from the picture (features/film/gates) */
export function Gates() {
  return (
    <nav className="gates" id="spaces" aria-labelledby="gates-title">
      <h2 id="gates-title">
        <span>The hall was only the&nbsp;beginning.</span>
        <span hidden>Every room asks for its own&nbsp;answer.</span>
        <span hidden>Different solutions. One&nbsp;complete environment.</span>
      </h2>
      <p className="gates-cue" aria-hidden="true">
        <i className="mouse" />
        <span>Scroll on to the&nbsp;office</span>
        <span hidden>Scroll on to the&nbsp;classroom</span>
        <span hidden>Scroll on, or go back into a&nbsp;room</span>
      </p>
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
        <polyline />
        <polyline />
        <polyline />
      </svg>{' '}
      <a className="gate" href="#auditorium" data-gate="auditorium">
        <i className="gate-area" />
        <span className="gate-tag">
          <b className="gate-name">Auditorium &amp; Mini&nbsp;Theatre</b>
          <Arrow />
          <i className="gate-rule" />
          <span className="gate-text">Watch a hall being built, then follow one sound to the last&nbsp;seat.</span>
        </span>
      </a>{' '}
      <a className="gate" href="#office" data-gate="office">
        <i className="gate-area" />
        <span className="gate-tag">
          <b className="gate-name">Office</b>
          <Arrow />
          <i className="gate-rule" />
          <span className="gate-text">See what keeps ten conversations&nbsp;apart.</span>
        </span>
      </a>{' '}
      <a className="gate" href="#classroom" data-gate="classroom">
        <i className="gate-area" />
        <span className="gate-tag">
          <b className="gate-name">Classroom</b>
          <Arrow />
          <i className="gate-rule" />
          <span className="gate-text">Sit in the last row and hear every&nbsp;word.</span>
        </span>
      </a>
    </nav>
  )
}

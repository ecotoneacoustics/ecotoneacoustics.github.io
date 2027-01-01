import type { ReactNode } from 'react'
import { Still } from '@/components/home/still'
import { Icon } from '@/components/ui/icon'
import { plus } from '@/icons/paths'
import { getLanding } from '@/services/company'

/** A part of a room that the film stops at: its name, a short text and, behind a button, what is inside. The words come from src/data/landing.json.
    When they are seen and what moves on the picture at the same time is in features/film/texts */
export async function Story({ id, children }: { id: string; children?: ReactNode }) {
  const { label, title, text, still, alt = '', inside } = (await getLanding()).stories[id]
  const box = `in-${id}`
  return (
    <section className="story" aria-label={label}>
      {still && <Still name={still} alt={alt} />}
      <ol>
        <li className="beat" data-beat={id}>
          <i className="rule" />
          <h3>{title}</h3>
          <div className="fold gist">
            <p>{text}</p>
          </div>
          {inside && (
            <>
              <div className="fold inside" id={box}>
                <div>
                  <ol className="inside-list">
                    {inside.parts.map((part) => (
                      <li key={part.name}>
                        <button type="button">
                          <span>{part.name}</span>
                        </button>
                        <div className="fold">
                          <p>{part.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  {inside.pull && (
                    <label className="inside-pull">
                      <span>Pull the layers apart</span>
                      <input type="range" min="0" max="100" defaultValue="100" data-num={inside.pull} />
                    </label>
                  )}
                </div>
              </div>
              <button
                className="inside-open"
                type="button"
                hidden
                aria-expanded="false"
                aria-controls={box}
                data-ask={inside.ask}
              >
                <Icon drawing={plus} />
                <span>{inside.ask}</span>
              </button>
            </>
          )}
          {children}
        </li>
      </ol>
    </section>
  )
}

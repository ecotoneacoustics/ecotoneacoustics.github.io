import type { ReactNode } from 'react'
import { SectionHead } from '@/components/ui/section-head'

export interface LegalPart {
  id: string
  /** in the list at the left */
  name: string
  /** above its text, when it is not the same */
  title?: string
  text: ReactNode
}
interface Props {
  title: string
  note: ReactNode
  parts: LegalPart[]
  /** the points that Khushnuma still has to supply */
  open: string[]
}

/** Privacy Policy and Terms & Conditions: a list of the parts at the left, the text at the right */
export function LegalPage({ title, note, parts, open }: Props) {
  const all = [...parts, { id: 'open', name: 'Still to be supplied', text: <OpenPoints points={open} /> }]
  return (
    <section className="paper pb-room low:pt-23 pt-[clamp(150px,21vh,250px)]" data-tone="light">
      <div className="wrap gap-x-gap phone:grid-cols-[1fr] phone:*:min-w-0 grid grid-cols-[4fr_8fr] gap-y-[clamp(48px,5vw,88px)]">
        <header className="col-span-full grid gap-7">
          <SectionHead level={1} eyebrow="Legal" title={title} />
          <p
            className="max-w-[46rem] border border-dashed border-[color-mix(in_srgb,var(--ink)_55%,transparent)] px-5 pt-4 pb-4.25"
            role="note"
          >
            <b className="font-[600]">Not final.</b> {note}
          </p>
        </header>
        <nav className="phone:static sticky top-25 self-start" aria-label="On this page">
          <ol>
            {all.map(({ id, name }) => (
              <li key={id}>
                <a
                  className="text-ink-soft hover:text-ink phone:min-h-11 touch:min-h-11 inline-flex min-h-9.5 items-center hover:underline"
                  href={`#${id}`}
                >
                  {name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[43rem] text-[1.0625rem] leading-[1.65]">
          {all.map((part) => (
            <Part key={part.id} {...part} />
          ))}
        </div>
      </div>
    </section>
  )
}

const Part = ({ id, name, title = name, text }: LegalPart) => (
  <section
    id={id}
    className="phone:[&_p]:wrap-anywhere scroll-mt-24 not-first:mt-14 [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_p+p]:mt-[1em] [&_p+ul]:mt-[1em]"
  >
    <h2 className="text-name/[1.2] mb-4 tracking-[-0.028em]">{title}</h2>
    {text}
  </section>
)

/** a list with a short line before every point */
export const LegalList = ({ children }: { children: ReactNode[] }) => (
  <ul>
    {children.map((point, i) => (
      <li
        key={i}
        className="relative pl-5.5 not-first:mt-[0.5em] before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-current"
      >
        {point}
      </li>
    ))}
  </ul>
)

const OpenPoints = ({ points }: { points: string[] }) => (
  <>
    <p>Khushnuma or its legal adviser needs to provide the text for these points before this page can be&nbsp;final.</p>
    <ul>
      {points.map((point) => (
        <li key={point} className="relative not-first:mt-[0.5em]">
          <span className="text-soft inline-block border border-dashed border-[color-mix(in_srgb,var(--text)_46%,transparent)] px-3 pt-1.75 pb-2 text-[1rem]">
            {point}
          </span>
        </li>
      ))}
    </ul>
  </>
)

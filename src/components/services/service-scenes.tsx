import type { CSSProperties } from 'react'
import { ServiceCard, ServiceScene } from '@/components/services/service-pictures'
import { ButtonLink } from '@/components/ui/button-link'
import { getServices } from '@/services/services'

/** Every service with its wide picture, its card and its details. features/services/service-stage puts them together into one stage:
    the card stands still, the pictures and the words in it change one by one. Without it they stand below each other */
export async function ServiceScenes() {
  return (await getServices()).map((service) => {
    const { id, name, line, lead, does, ask, facts, focus = '50% 50%' } = service
    const [[usedIn, used]] = facts
    return (
      <article key={id} className="deed" id={id} data-name={name} aria-labelledby={`${id}-title`}>
        <div className="deed-back" style={{ '--focus': focus } as CSSProperties}>
          <ServiceScene service={service} />
        </div>
        <div className="deed-pic">
          <ServiceCard service={service} />
        </div>
        <div className="deed-words">
          <h2 id={`${id}-title`}>{name}</h2>
          <p>{line}</p>
        </div>
        <div className="deed-more" id={`${id}-more`}>
          <div>
            <p className="font-head small:pr-11 text-[clamp(1.1rem,1.36vw,1.4rem)]/[1.42] tracking-[-0.016em] text-pretty">
              {lead}
            </p>
            <ul className="deed-does">
              {does.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className="deed-used">
              <span>{usedIn}</span>
              {used}
            </p>
            <div className="actions">
              <ButtonLink href={`/services/${id}/`} look="prime" arrow>
                View this service
              </ButtonLink>
              <ButtonLink href={`/contact/?for=${id}`} look="line">
                {ask}
              </ButtonLink>
            </div>
          </div>
        </div>
      </article>
    )
  })
}

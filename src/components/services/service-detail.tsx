import type { CSSProperties } from 'react'
import { ModelSection } from '@/components/bench/model-section'
import { GoodsPicture } from '@/components/products/goods-picture'
import { ProjectPair } from '@/components/projects/project-pair'
import { ServiceCard, ServiceScene } from '@/components/services/service-pictures'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageLink } from '@/components/ui/page-link'
import { SectionHead } from '@/components/ui/section-head'
import { withStop } from '@/lib/text'
import { firstFinish, getProductsById } from '@/services/products'
import { getProjectsOf } from '@/services/projects'
import { getServicePlace } from '@/services/services'
import type { Service } from '@/types/content'

const focusOf = ({ focus = '50% 50%' }: Service) => ({ '--focus': focus }) as CSSProperties

async function ServiceOpen({ service }: { service: Service }) {
  const { id, name, line, ask, shelf } = service
  const { index, total } = await getServicePlace(id)
  return (
    <section
      className="paper min-h-least small:min-h-0 small:grid-cols-[1fr] grid grid-cols-[5fr_7fr]"
      data-tone="light"
    >
      <div className="sd-open-text">
        <SectionHead
          level={1}
          eyebrow={
            <>
              <PageLink href={`/services/#${id}`}>Services</PageLink>, {`${index + 1} of ${total}`}
            </>
          }
          title={name}
          lead={line}
        />
        <div className="actions">
          <ButtonLink href={`/contact/?for=${id}`} look="prime" arrow>
            {ask}
          </ButtonLink>
          {shelf ? (
            <ButtonLink href={`/products/#${shelf}`} look="line">
              See the products
            </ButtonLink>
          ) : (
            <ButtonLink href="/projects/" look="line">
              See our projects
            </ButtonLink>
          )}
        </div>
      </div>
      <div className="sd-open-pic" style={focusOf(service)}>
        <ServiceScene service={service} sizes="(max-width: 900px) 100vw, 60vw" first />
      </div>
    </section>
  )
}

const ServiceWork = ({ title, lead, does }: Service) => (
  <section className="paper py-room sd-what" data-tone="light">
    <div className="wrap small:grid-cols-[1fr] grid grid-cols-[5fr_7fr] items-start gap-x-[clamp(28px,5vw,110px)] gap-y-10">
      <SectionHead
        className="small:static sticky top-30"
        eyebrow="What we do"
        title={withStop(title)}
        lead={lead}
        leadIn
      />
      <dl className="sd-does">
        {does.map(([name, text]) => (
          <div key={name} data-in="">
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

const ServiceFacts = ({ service }: { service: Service }) => (
  <section className="paper py-room sd-facts" data-tone="light">
    <div className="wrap small:grid-cols-[1fr] grid grid-cols-[6fr_6fr] items-end gap-x-[clamp(28px,5vw,110px)] gap-y-10">
      <div className="frame" data-frame="" style={{ '--r': '4 / 3' } as CSSProperties}>
        <ServiceCard service={service} />
      </div>
      <div>
        <SectionHead eyebrow="In short" title="Good to&nbsp;know." />
        <dl className="case-facts">
          {service.facts.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
)

/** up to four products that belong to the service */
async function ServiceProducts({ shelf, products: ids = [] }: Service) {
  if (!shelf) return null
  const products = await getProductsById(ids)
  return (
    <section className="paper pb-room" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="Products" title="What we build it&nbsp;with.">
          <ButtonLink href={`/products/#${shelf}`}>See all products</ButtonLink>
        </SectionHead>
        <ul className={`sd-goods-list n${products.length}`}>
          {products.map((product) => (
            <li key={product.id}>
              <PageLink href={`/products/#${product.id}`}>
                <div className="frame">
                  <GoodsPicture product={product} finish={firstFinish(product)} sizes="(max-width: 760px) 60vw, 24vw" />
                </div>
                <h3>{product.name}</h3>
                <p>{product.line}</p>
              </PageLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** two projects in which it can be seen */
async function ServiceProjects({ service }: { service: Service }) {
  const projects = await getProjectsOf(service)
  if (projects.length < 2) return null
  return (
    <section className="paper pb-room" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="Projects" title="Where you can see&nbsp;it.">
          <ButtonLink href="/projects/">See all projects</ButtonLink>
        </SectionHead>
        <ProjectPair projects={projects} />
      </div>
    </section>
  )
}

async function NextService({ id }: { id: string }) {
  const { next } = await getServicePlace(id)
  return (
    <PageLink className="sd-next slate" data-tone="dark" href={`/services/${next.id}/`}>
      <div className="sd-next-pic" style={focusOf(next)}>
        <ServiceScene service={next} alt="" />
      </div>
      <div className="wrap">
        <p className="eyebrow">Next service</p>
        <span>{next.name}</span>
        <Arrow />
      </div>
    </PageLink>
  )
}

/** The page of one service */
export function ServiceDetail({ service }: { service: Service }) {
  return (
    <>
      <ServiceOpen service={service} />
      <ServiceWork {...service} />
      {service.model && <ModelSection className="sd-model" model={service.model} view={{ span: '.3 .62' }} />}
      <ServiceFacts service={service} />
      <ServiceProducts {...service} />
      <ServiceProjects service={service} />
      <NextService id={service.id} />
    </>
  )
}

import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { SectionHead } from '@/components/ui/section-head'
import { brandWhatsapp, mail, phone } from '@/icons/paths'
import { WHATSAPP_HELLO, whatsappLink } from '@/lib/whatsapp'
import { getCompany } from '@/services/company'

/** what one can ask for, and the service that is then already chosen on the Contact page */
const NEEDS = [
  ['Cinema', 'cinemas'],
  ['Auditorium', 'auditoriums'],
  ['False ceiling', 'ceilings'],
  ['Partitions', 'partitions'],
  ['Insulation', 'insulation'],
  ['Access flooring', 'access'],
  ['Something else'],
]

export async function ClosingContact() {
  const company = await getCompany()
  return (
    <section className="contact closing py-room mist" id="contact" data-tone="mist">
      <div className="wrap gap-x-gap tablet:grid-cols-[1fr] grid grid-cols-[7fr_5fr] items-start gap-y-9">
        <SectionHead
          eyebrow="Your project"
          title="Have a space in&nbsp;mind?"
          lead="Tell us about the room and what it is for. What do you&nbsp;need?"
        />
        <div className="tablet:pt-0 grid gap-6.5 pt-8.5">
          <ul className="chips">
            {NEEDS.map(([name, id]) => (
              <li key={name}>
                <PageLink className="chip" href={id ? `/contact/?for=${id}` : '/contact/'}>
                  {name}
                </PageLink>
              </li>
            ))}
          </ul>
          <ul className="direct">
            <li>
              <a href={`tel:${company.phoneLink}`}>
                <Icon drawing={phone} />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`tel:${company.phone2Link}`}>
                <Icon drawing={phone} />
                {company.phone2}
              </a>
            </li>
            <li>
              <a href={whatsappLink(company.whatsapp, WHATSAPP_HELLO)} target="_blank" rel="noopener">
                <Icon drawing={brandWhatsapp} />
                WhatsApp
              </a>
            </li>
            <li>
              <a className="whole" href={`mailto:${company.mail}`}>
                <Icon drawing={mail} />
                {company.mail}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

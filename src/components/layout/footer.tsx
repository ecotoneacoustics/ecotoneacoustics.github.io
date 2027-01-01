import { Seats } from '@/components/layout/seats'
import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { PAGES } from '@/config/site'
import { arrowUp } from '@/icons/paths'
import { publicUrl } from '@/lib/asset-url'
import { whatsappLink } from '@/lib/whatsapp'
import { getCompany } from '@/services/company'

const LINKS = ['about', 'projects', 'services', 'vr', 'products', 'contact'].map((id) =>
  PAGES.find((p) => p.id === id)!,
)

export async function Footer() {
  const company = await getCompany()
  return (
    <footer className="end slate" data-tone="dark">
      <Seats />
      <div className="wrap end-top">
        <PageLink className="end-mark" href="/" aria-label="Khushnuma Enterprise, home">
          <img src={publicUrl('assets/images/khushnuma-mark.svg')} alt="" width={112} height={112} loading="lazy" />
        </PageLink>
        <nav aria-label="Pages">
          <h2>Pages</h2>
          <ul className="two">
            {LINKS.map(({ id, name, href }) => (
              <li key={id}>
                <PageLink href={href}>{name}</PageLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Talk to us</h2>
          <ul>
            <li>
              <a href={`tel:${company.phoneLink}`}>{company.phone}</a>
            </li>
            <li>
              <a href={`tel:${company.phone2Link}`}>{company.phone2}</a>
            </li>
            <li>
              <a href={whatsappLink(company.whatsapp)} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </li>
            <li>
              <a className="whole" href={`mailto:${company.mail}`}>
                {company.mail}
              </a>
            </li>
          </ul>
        </div>
        <address>
          <h2>Office</h2>
          {company.office}
          <a href={company.officeMap}>Open in Maps</a>
        </address>
        <address>
          <h2>Godown</h2>
          {company.godown}
          <a href={company.godownMap}>Open in Maps</a>
        </address>
      </div>
      <div className="wrap end-line">
        <p className="flex flex-wrap gap-x-5.5 gap-y-1">
          <PageLink href="/privacy-policy/">Privacy Policy</PageLink>
          <PageLink href="/terms/">Terms &amp; Conditions</PageLink>
        </p>
        <a className="end-up" href="#start">
          Back to top <Icon drawing={arrowUp} />
        </a>
      </div>
    </footer>
  )
}

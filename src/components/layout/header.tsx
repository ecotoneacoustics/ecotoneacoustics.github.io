'use client'

import { usePathname } from 'next/navigation'
import type { CSSProperties } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { pageOf, PAGES } from '@/config/site'
import { brandWhatsapp, clipboardList, mail as mailIcon, phone as phoneIcon } from '@/icons/paths'
import { publicUrl } from '@/lib/asset-url'
import { WHATSAPP_HELLO, whatsappLink } from '@/lib/whatsapp'
import type { Company } from '@/types/content'

type Contacts = Pick<Company, 'phone' | 'phoneLink' | 'phone2' | 'phone2Link' | 'whatsapp' | 'mail'>

/** The bar at the top with logo, menu, WhatsApp, quotation list and the button to the Contact page. What moves in it is in features/navigation/header */
export function Header({ company, lost }: { company: Contacts; lost?: boolean }) {
  const pathname = usePathname()
  const page = lost ? undefined : pageOf(pathname)
  const chat = whatsappLink(company.whatsapp, WHATSAPP_HELLO)
  return (
    <header className="top" data-tone={page?.tone ?? 'dark'}>
      <PageLink className="logo" href="/" aria-label="Khushnuma Enterprise, home">
        <img src={publicUrl('assets/images/khushnuma-logo.svg')} alt="" width={200} height={53} />
        <img src={publicUrl('assets/images/khushnuma-logo-ink.svg')} alt="" width={200} height={53} />
      </PageLink>
      <nav className="menu" id="menu" aria-label="Main">
        {PAGES.map(({ id, name, href }, i) => (
          <PageLink
            key={id}
            href={href}
            aria-current={id === page?.id ? 'page' : undefined}
            className={id === 'contact' ? 'menu-last' : undefined}
            style={{ '--i': i } as CSSProperties}
          >
            {name}
          </PageLink>
        ))}
        <div className="menu-more">
          <a href={chat} target="_blank" rel="noopener">
            <Icon drawing={brandWhatsapp} />
            WhatsApp
          </a>
          <a href={`tel:${company.phoneLink}`}>
            <Icon drawing={phoneIcon} />
            {company.phone}
          </a>
          <a href={`tel:${company.phone2Link}`}>
            <Icon drawing={phoneIcon} />
            {company.phone2}
          </a>
          <a href={`mailto:${company.mail}`}>
            <Icon drawing={mailIcon} />
            {company.mail}
          </a>
        </div>
      </nav>
      <div className="reach">
        <a className="chat" href={chat} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
          <Icon drawing={brandWhatsapp} />
          <span>WhatsApp</span>
        </a>
        <PageLink className="picked" href="/contact/">
          <Icon drawing={clipboardList} />
          <span>Inquiry</span>
          <b hidden>0</b>
        </PageLink>
        <ButtonLink className="talk" href="/contact/" look="prime" small arrow current={page?.id === 'contact'}>
          Contact Us
        </ButtonLink>
      </div>
      <button className="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open the menu">
        <i />
        <i />
        <i />
      </button>
    </header>
  )
}

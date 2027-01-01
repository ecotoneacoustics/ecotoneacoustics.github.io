import { Icon } from '@/components/ui/icon'
import { SectionHead } from '@/components/ui/section-head'
import { brandWhatsapp, mail, mapPin, phone } from '@/icons/paths'
import { WHATSAPP_HELLO, whatsappLink } from '@/lib/whatsapp'
import { getCompany } from '@/services/company'

/** a phone number or address in large letters, a line runs in below it */
const WAY =
  'inline-flex min-h-11 items-center gap-3.25 font-head text-name/[1.25] tracking-[-0.024em] bg-[linear-gradient(currentColor,currentColor)] bg-size-[0_1px] bg-position-[0_calc(50%+0.8em)] bg-no-repeat transition-[background-size] duration-600 ease-smooth hover:bg-size-[100%_1px]'

/** the email address is long: on phones it takes exactly one line beside its sign */
const ONE_LINE = 'phone:text-[min(var(--t-name),calc((100vw-2*var(--side)-36px)/16.7))]'

const Place = ({ name, address, map }: { name: string; address: string; map: string }) => (
  <address className="phone:max-w-[24rem] grid max-w-[19rem] content-start justify-items-start text-[0.9375rem] leading-[1.55]">
    <h3 className="mb-2 text-[1.25rem]">{name}</h3>
    {address}
    <a className="button small line mt-4" href={map}>
      <Icon drawing={mapPin} />
      Open in Maps
    </a>
  </address>
)

/** Phone numbers and addresses */
export async function ContactPlaces() {
  const company = await getCompany()
  return (
    <section className="mist py-room" data-tone="mist">
      <div className="wrap">
        <SectionHead eyebrow="Call, write or visit" title="Office and godown are both in&nbsp;Sarkhej." />
        <div className="mt-head-gap gap-x-gap border-t-line tablet:grid-cols-[1fr_1fr] phone:grid-cols-[1fr] grid grid-cols-[4.4fr_2.6fr_2.6fr_2.6fr] gap-y-10 border-t pt-6.5">
          <ul className="tablet:col-span-full">
            <li className="flex">
              <a className={WAY} href={`tel:${company.phoneLink}`}>
                <Icon drawing={phone} />
                {company.phone}
              </a>
            </li>
            <li className="flex">
              <a className={WAY} href={`tel:${company.phone2Link}`}>
                <Icon drawing={phone} />
                {company.phone2}
              </a>
            </li>
            <li className="flex">
              <a className={WAY} href={whatsappLink(company.whatsapp, WHATSAPP_HELLO)} target="_blank" rel="noopener">
                <Icon drawing={brandWhatsapp} />
                WhatsApp
              </a>
            </li>
            <li className="flex">
              <a className={`${WAY} ${ONE_LINE}`} href={`mailto:${company.mail}`}>
                <Icon drawing={mail} />
                {company.mail}
              </a>
            </li>
          </ul>
          <Place name="Office" address={company.office} map={company.officeMap} />
          <Place name="Godown" address={company.godown} map={company.godownMap} />
          <Place name="Postal address" address={company.post} map={company.postMap} />
        </div>
      </div>
    </section>
  )
}

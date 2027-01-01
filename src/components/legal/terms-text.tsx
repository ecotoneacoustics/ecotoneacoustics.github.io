import { LegalPage } from '@/components/legal/legal-page'
import { getCompany } from '@/services/company'

export async function TermsText() {
  const company = await getCompany()
  return (
    <LegalPage
      title="Terms &amp;&nbsp;Conditions"
      note={
        <>
          No terms have been supplied yet, so none are published here. This page shows who runs the website and what is
          still&nbsp;missing.
        </>
      }
      parts={[
        {
          id: 'who',
          name: 'Who runs this website',
          text: (
            <>
              <p>
                Khushnuma Enterprise
                <br />
                {company.office}, India
              </p>
              <p>
                Phone <a href={`tel:${company.phoneLink}`}>{company.phone}</a> and{' '}
                <a href={`tel:${company.phone2Link}`}>{company.phone2}</a>
                <br />
                Email <a href={`mailto:${company.mail}`}>{company.mail}</a>
              </p>
            </>
          ),
        },
        {
          id: 'pictures',
          name: 'About pictures and models',
          text: (
            <>
              <p>
                The photographs on the project pages come from the Company Profile of Khushnuma Enterprise. The rooms on
                the home page, in VR and on the pages of the services, the pictures of the products and the material
                models are 3D&nbsp;renderings. The names and logos of other companies belong to those&nbsp;companies.
              </p>
            </>
          ),
        },
      ]}
      open={[
        'Conditions for quotations, orders and payment',
        'Delivery, installation and handover',
        'Warranty and liability',
        'Use of the content and pictures of this website',
        'Governing law and place of jurisdiction',
        'The date from which these terms apply',
      ]}
    />
  )
}

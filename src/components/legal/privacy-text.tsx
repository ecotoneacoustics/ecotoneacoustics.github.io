import { LegalList, LegalPage } from '@/components/legal/legal-page'
import { getCompany } from '@/services/company'

export async function PrivacyText() {
  const company = await getCompany()
  return (
    <LegalPage
      title="Privacy&nbsp;Policy"
      note={
        <>
          The legal text of this page has not been supplied yet. What stands below are facts about this website. Every
          open point is&nbsp;marked.
        </>
      }
      parts={[
        {
          id: 'who',
          name: 'Who is responsible',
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
          id: 'site',
          name: 'What this website does',
          text: (
            <>
              <p>These are the technical facts at the time this page was&nbsp;built.</p>
              <LegalList>
                <>The pages set no cookies.</>
                <>There is no tool that counts or follows visitors.</>
                <>Fonts, pictures and 3D models come from the same server as the pages.</>
                <>
                  If you change the settings of the blueprint drawing on the home page, your browser remembers them on
                  your own device. They are not sent to&nbsp;us. The same goes for the scene settings in&nbsp;VR.
                </>
                <>
                  Your browser also remembers your quotation list, and whether you measure in metres or feet. The list
                  reaches us only when you send an enquiry with&nbsp;it. When the form has been sent, the list is
                  emptied.
                </>
                <>
                  What you try out in VR stays on your device. A link that you copy there holds the room, its size and
                  the materials, and nothing about&nbsp;you.
                </>
              </LegalList>
            </>
          ),
        },
        {
          id: 'form',
          name: 'The enquiry form',
          text: (
            <>
              <p>
                When you press &ldquo;Submit&rdquo;, your name, your phone number or email address, your text, the
                products on your quotation list and the documents you added go to Netlify, the company this website runs
                on. Netlify keeps them for us and tells us that an enquiry has&nbsp;arrived.
              </p>
              <p>
                Please do not add identity papers, bank details or other documents that we do not need to understand
                your&nbsp;room.
              </p>
              <p>
                If you choose WhatsApp or email, the form sends nothing by itself. It puts your words into a message and
                opens WhatsApp or your mail program, and the message goes out only when you send it there. From then on
                the terms of WhatsApp or of your mail provider apply as&nbsp;well.
              </p>
            </>
          ),
        },
        {
          id: 'links',
          name: 'Links to other services',
          text: (
            <>
              <p>
                The pages link to WhatsApp and Google Maps. Nothing is loaded from them until you follow the&nbsp;link.
              </p>
            </>
          ),
        },
      ]}
      open={[
        'For what purposes enquiries are used, and on what legal basis',
        'How long messages, documents and contact details are kept, and who can see them',
        'The rights of visitors, and the person to contact about them',
        'The company that hosts the website, and what its server records',
        'The date from which this policy applies',
      ]}
    />
  )
}

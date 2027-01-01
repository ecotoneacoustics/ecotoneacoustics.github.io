/** facts about the page for search engines, from lib/structured-data.ts */
export const JsonLd = ({ data }: { data: object[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c'),
    }}
  />
)

/* Everything that is different from one server to the next comes from here. The variables are explained in .env.example. */

const clean = (v: string | undefined): string => (v ?? '').trim().replace(/\/+$/, '')

export const env = {
  /** the address of the live website, without a slash at the end. Needed for canonical links, the sitemap and the pictures of shared links */
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL),
  /** the folder of the website on its server, for example /website. Empty: at the top */
  basePath: clean(process.env.NEXT_PUBLIC_BASE_PATH),
  /** where the enquiry form is sent. Empty: Netlify Forms (public/__forms.html) */
  enquiryUrl: clean(process.env.NEXT_PUBLIC_ENQUIRY_URL),
  /** address of a content server. Empty: the JSON files in src/data. Read on the server only, it never reaches the browser */
  apiUrl: clean(process.env.API_URL),
}

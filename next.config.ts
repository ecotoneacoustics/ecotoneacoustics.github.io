import type { NextConfig } from 'next'
import { fingerprint } from './scripts/fingerprint.mjs'
import { readHeaders, readRedirects } from './scripts/hosting.mjs'

/** npm run build:static writes the website as plain files to out/, for a server without Node.js. npm run build makes the version for `next start` */
const plain = process.env.BUILD_TARGET === 'static'

// the address of the live website. Netlify and Vercel know it themselves when they build the website
const { URL: netlify, VERCEL_PROJECT_PRODUCTION_URL: vercel } = process.env
process.env.NEXT_PUBLIC_SITE_URL ||= (process.env.NETLIFY && netlify) || (vercel && `https://${vercel}`) || ''

// one fingerprint of public/assets for the whole build, see src/lib/asset-url.ts
process.env.NEXT_PUBLIC_ASSET_VERSION ??= fingerprint('public/assets')

// named also when it is empty: only then the parts for tests are left out of the files
process.env.NEXT_PUBLIC_DEBUG ??= ''

const config: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // there are two kinds of documents, the pages with header and footer and the VR page. So the page for a wrong address is a document of its own
    globalNotFound: true,
  },
  ...(plain
    ? { output: 'export' }
    : {
        // the same rules that Netlify reads from public/_headers and public/_redirects
        headers: async () => readHeaders('public/_headers'),
        redirects: async () => readRedirects('public/_redirects'),
      }),
}
export default config

/* Sends an enquiry. The form knows nothing about where it goes: today that is Netlify Forms, with NEXT_PUBLIC_ENQUIRY_URL it is any server of our own
   that takes the same fields as multipart/form-data. */

import { env } from '@/config/env'
import { publicUrl } from '@/lib/asset-url'

export interface Enquiry {
  name: string
  /** phone number or email address */
  reply: string
  email?: string
  /** names of the services */
  need: string[]
  /** the quotation list as text */
  products: string
  about: string
  documents: { file: File; name: string }[]
  /** stays empty. Only programs fill it in */
  trap: string
}
export type EnquiryProblem = 'refused' | 'offline' | 'slow'

/** a page that only says to Netlify which fields the form has */
const NETLIFY_FORM = '__forms.html'
const FORM_NAME = 'enquiry'

let answer: Promise<boolean> | null = null
/** Would somebody receive the enquiry? Netlify takes the word data-netlify out of the form once it has understood it. As long as it is there, nobody would.
    (data-netlify-honeypot is another word and may stay) */
export const canDeliver = (): Promise<boolean> =>
  (answer ??= env.enquiryUrl
    ? Promise.resolve(true)
    : fetch(publicUrl(NETLIFY_FORM))
        .then(async (r) => r.ok && !/\sdata-netlify[\s=>]/.test(await r.text()))
        .catch(() => {
          answer = null // no connection right now: asked again next time
          return false
        }))

function fields(e: Enquiry): FormData {
  const d = new FormData()
  d.append('form-name', FORM_NAME)
  d.append('subject', `Project enquiry from ${e.name}`)
  d.append('company-website', e.trap)
  d.append('name', e.name)
  d.append('reply', e.reply)
  if (e.email) d.append('email', e.email)
  d.append('need', e.need.join(', '))
  d.append('products', e.products)
  d.append('about', e.about)
  e.documents.forEach((p, i) => d.append(`document-${i + 1}`, p.file, p.name))
  return d
}

/** rejects with the reason. onProgress: percent of the documents that are sent, which fetch cannot tell */
export const sendEnquiry = (e: Enquiry, onProgress: (percent: number) => void, signal?: AbortSignal): Promise<void> =>
  new Promise((ok, no: (why: EnquiryProblem) => void) => {
    const x = new XMLHttpRequest()
    x.open('POST', env.enquiryUrl || publicUrl(NETLIFY_FORM))
    x.timeout = 45e3
    x.upload.onprogress = (p) => p.lengthComputable && onProgress((p.loaded / p.total) * 100)
    x.onload = () => (x.status >= 200 && x.status < 400 ? ok() : no('refused'))
    x.onerror = () => no('offline')
    x.ontimeout = () => no('slow')
    signal?.addEventListener('abort', () => x.abort())
    x.send(fields(e))
  })

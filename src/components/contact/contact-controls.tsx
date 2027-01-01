'use client'

import { mountEnquiryForm } from '@/features/contact/enquiry-form'
import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of the Contact page. names: of the projects, by their address, for links that say "something like this" */
export function ContactControls({ names }: { names: Record<string, string> }) {
  usePage((scope) => mountInnerPage(scope, { first: [(s) => mountEnquiryForm(s, names)] }))
  return null
}

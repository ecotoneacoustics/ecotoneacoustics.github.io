import Link from 'next/link'
import type { ComponentProps } from 'react'
import { publicUrl } from '@/lib/asset-url'

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string }

/** A link to a page of this website. The next page is fetched when one points at the link (components/layout/page-transitions), not for every link on the screen.
    The VR page is a document of its own, without header and footer, so the browser opens it as a new page. */
export function PageLink({ href, ...rest }: Props) {
  if (href.startsWith('/vr-visualisation')) return <a href={publicUrl(href.slice(1))} {...rest} />
  return <Link href={href} prefetch={false} {...rest} />
}

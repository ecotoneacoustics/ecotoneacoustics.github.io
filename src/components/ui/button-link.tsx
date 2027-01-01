import type { ReactNode } from 'react'
import { Arrow } from '@/components/ui/arrow'
import { PageLink } from '@/components/ui/page-link'

interface Props {
  href: string
  children: ReactNode
  /** prime: the main action. line: the second one beside it */
  look?: 'prime' | 'line'
  small?: boolean
  arrow?: boolean
  className?: string
  /** it leads to the page that is open */
  current?: boolean
}

/** a link that looks like a button */
export function ButtonLink({ href, children, look, small, arrow, className, current }: Props) {
  const classes = ['button', look, small && 'small', className].filter(Boolean).join(' ')
  return (
    <PageLink className={classes} href={href} aria-current={current ? 'page' : undefined}>
      {arrow ? <span>{children}</span> : children}
      {arrow && <Arrow />}
    </PageLink>
  )
}

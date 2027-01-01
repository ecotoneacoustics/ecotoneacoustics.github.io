import type { ReactNode } from 'react'

interface Props {
  /** the small line above the heading */
  eyebrow: ReactNode
  title: ReactNode
  lead?: ReactNode
  level?: 1 | 2
  /** the lines of the heading come in one after the other */
  lines?: boolean
  /** the text below comes in as well */
  leadIn?: boolean
  /** the heading keeps the line break it is written with */
  twoLines?: boolean
  id?: string
  /** heading on the left, everything else beside it */
  side?: boolean
  className?: string
  children?: ReactNode
}

/** Every section begins like this: eyebrow, heading, description */
export function SectionHead(props: Props) {
  const {
    eyebrow,
    title,
    lead,
    level = 2,
    lines = level === 2,
    leadIn,
    twoLines,
    id,
    side,
    className,
    children,
  } = props
  const Box = side ? 'header' : 'div'
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <Box className={['head', side && 'side', className].filter(Boolean).join(' ')}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={id} className={twoLines ? 'two-lines' : undefined} data-lines={lines ? '' : undefined}>
        {title}
      </Heading>
      {lead && (
        <p className="lead" data-in={leadIn ? '' : undefined}>
          {lead}
        </p>
      )}
      {children}
    </Box>
  )
}

import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/icon'
import { chevronDown } from '@/icons/paths'

/** A text that shows two lines on phones, with a button for the rest (features/motion/read-more) */
export function ReadMore({ id, children, fades }: { id: string; children: ReactNode; fades?: boolean }) {
  return (
    <div className={fades ? 'brief fades' : 'brief'}>
      <p className="lead" id={id}>
        {children}
      </p>
      <button type="button" className="fold-knob" aria-expanded="false" aria-controls={id}>
        <span>Read more</span>
        <Icon drawing={chevronDown} />
      </button>
    </div>
  )
}

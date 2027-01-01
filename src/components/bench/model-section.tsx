import type { ReactNode } from 'react'
import { Bench } from '@/components/bench/bench'
import { BenchFaces } from '@/components/bench/bench-faces'
import { BenchParts } from '@/components/bench/bench-parts'
import { SectionHead } from '@/components/ui/section-head'
import { withStop } from '@/lib/text'
import type { ModelStory, ModelView } from '@/types/content'

interface Props {
  model: ModelStory
  view?: ModelView
  className?: string
  /** below the list of parts */
  children?: ReactNode
}

/** How something is built: a model that comes apart, with the list of its parts */
export function ModelSection({ model, view, className, children }: Props) {
  const { name, title, text, alt, face, faces } = model
  return (
    <section className={['mist case-tech', className].filter(Boolean).join(' ')} data-tone="mist">
      <Bench
        model={name}
        id="build-up"
        className="stacked:mx-0 stacked:h-[92vw] h-[min(56vw,90vh)]"
        alt={alt}
        face={face}
        {...view}
      />
      <div className="py-room pr-side stacked:px-side stacked:pt-7.5 grid gap-6.5 pl-[clamp(8px,2vw,40px)]">
        <SectionHead eyebrow="Construction" title={withStop(title)} lead={text} leadIn />
        {faces && <BenchFaces of="build-up" />}
        <BenchParts model={name} of="build-up" face={face} />
        {children}
      </div>
    </section>
  )
}

'use client'

import { mountProjectFilter } from '@/features/projects/project-filter'
import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of the Projects page */
export function ProjectsControls() {
  usePage((scope) => mountInnerPage(scope, { parts: [mountProjectFilter] }))
  return null
}

'use client'

import { mountServiceStage } from '@/features/services/service-stage'
import { mountServiceSwitcher } from '@/features/services/service-switcher'
import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of the Services page */
export function ServicesControls() {
  usePage((scope) => mountInnerPage(scope, { parts: [mountServiceSwitcher, mountServiceStage] }))
  return null
}

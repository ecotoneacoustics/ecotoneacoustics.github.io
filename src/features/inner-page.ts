/* What all pages behind the landing page have in common, in the order in which it has to start. */

import { mountBenches } from '@/features/bench/bench'
import { mountFaceTexts } from '@/features/bench/face-texts'
import { mountPageMotion } from '@/features/motion/page-motion'
import { toggleMenu } from '@/features/navigation/header'
import { keepPlace } from '@/features/navigation/visit'
import { mountOpening } from '@/features/opening/opening'
import { mountScroll } from '@/features/scroll/smooth-scroll'
import type { Scope } from '@/lib/scope'

type Part = (scope: Scope) => void

interface Parts {
  /** before the page can be scrolled */
  first?: Part[]
  /** parts that change the length of the page: they come before the movements, which measure it */
  parts?: Part[]
  /** when everything else is in its place */
  last?: Part[]
}

export function mountInnerPage(scope: Scope, { first = [], parts = [], last = [] }: Parts = {}): void {
  mountOpening(scope)
  first.forEach((mount) => mount(scope))
  mountScroll(scope, () => toggleMenu(false))
  keepPlace(scope, () => ({ y: scrollY }))
  mountBenches(scope)
  mountFaceTexts(scope)
  parts.forEach((mount) => mount(scope))
  mountPageMotion(scope)
  document.documentElement.classList.add('ready')
  scope.end(() => document.documentElement.classList.remove('ready'))
  last.forEach((mount) => mount(scope))
}

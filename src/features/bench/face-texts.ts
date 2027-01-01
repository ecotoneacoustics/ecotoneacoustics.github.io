/* Texts that belong to a model: each face of a wall panel has its own. ?face=felt in the address chooses one. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'

export function mountFaceTexts(scope: Scope): void {
  $$('.face-text').forEach((box) => {
    const b = document.getElementById(box.dataset.for)!
    scope.on(b, 'face', (e) => {
      for (const t of box.children) t.hidden = t.dataset.face !== e.detail
    })
  })
  const face = new URLSearchParams(location.search).get('face'),
    wall = $('.bench[data-model=panel]')
  if (face && wall && $(`[data-face="${face}"]`)) wall.place.choose(face)
}
